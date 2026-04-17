import { Injectable, ConflictException } from '@nestjs/common';
import { DatabaseService } from '@microverce/common';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private readonly db: DatabaseService) {}

  async register(email: string, password: string) {
    const existing = await this.db.query(
      'SELECT id FROM users WHERE email = $1',
      [email],
    );
    if (existing.rowCount && existing.rowCount > 0) {
      throw new ConflictException('Email already exists');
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
}
