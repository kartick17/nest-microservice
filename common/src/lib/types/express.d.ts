import { JwtPayload } from "../jwt-auth.guard";

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

export {};
