import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateRefreshTokensTable1776729600000
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE refresh_tokens (
        id         UUID         PRIMARY KEY DEFAULT uuid_generate_v4(),
        user_id    UUID         NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        token_hash VARCHAR(64)  NOT NULL UNIQUE,
        expires_at TIMESTAMP    NOT NULL,
        created_at TIMESTAMP    NOT NULL DEFAULT NOW()
      );

      CREATE INDEX idx_refresh_tokens_user_id ON refresh_tokens(user_id);
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS refresh_tokens;`);
  }
}
