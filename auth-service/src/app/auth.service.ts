import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from "@nestjs/common";
import { DatabaseService } from "@microverce/common";
import * as bcrypt from "bcrypt";
import * as jwt from "jsonwebtoken";
import * as crypto from "crypto";

const REFRESH_TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000;
// const REFRESH_TOKEN_TTL_MS = 5 * 1000;

@Injectable()
export class AuthService {
  constructor(private readonly db: DatabaseService) {}

  async register(email: string, password: string) {
    const existing = await this.db.query(
      "SELECT id FROM users WHERE email = $1",
      [email],
    );
    if (existing.rowCount && existing.rowCount > 0) {
      throw new ConflictException("Email already exists");
    }

    const hashed = await bcrypt.hash(password, 10);

    const result = await this.db.query(
      `INSERT INTO users (email, password)
       VALUES ($1, $2)
       RETURNING id, email, created_at`,
      [email, hashed],
    );

    return result.rows[0];
  }

  async login(email: string, password: string) {
    const result = await this.db.query(
      "SELECT id, email, password FROM users WHERE email = $1",
      [email],
    );
    const user = result.rows[0];
    if (!user) {
      throw new UnauthorizedException("Invalid credentials");
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      throw new UnauthorizedException("Invalid credentials");
    }

    return this.issueTokensForUser(user.id, user.email);
  }

  async refresh(refreshToken: string) {
    const tokenHash = this.sha256(refreshToken);

    const consumed = await this.db.query(
      `DELETE FROM refresh_tokens
       WHERE token_hash = $1 AND expires_at > NOW()
       RETURNING user_id`,
      [tokenHash],
    );

    if (!consumed.rowCount) {
      throw new UnauthorizedException("Invalid refresh token");
    }

    const userId = consumed.rows[0].user_id;

    const userResult = await this.db.query(
      "SELECT id, email FROM users WHERE id = $1",
      [userId],
    );
    const user = userResult.rows[0];
    if (!user) {
      throw new UnauthorizedException("Invalid refresh token");
    }

    return this.issueTokensForUser(user.id, user.email);
  }

  private async issueTokensForUser(userId: string, email: string) {
    const accessToken = jwt.sign(
      { sub: userId, email },
      process.env.JWT_SECRET || "dev-secret-change-me",
      { expiresIn: "15m" },
    );

    const refreshToken = crypto.randomBytes(32).toString("hex");
    const tokenHash = this.sha256(refreshToken);
    const expiresAt = new Date(Date.now() + REFRESH_TOKEN_TTL_MS);

    await this.db.query(
      `INSERT INTO refresh_tokens (user_id, token_hash, expires_at)
       VALUES ($1, $2, $3)`,
      [userId, tokenHash, expiresAt],
    );

    return { accessToken, refreshToken };
  }

  private sha256(value: string): string {
    return crypto.createHash("sha256").update(value).digest("hex");
  }
}
