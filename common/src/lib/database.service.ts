import { Injectable, OnModuleDestroy } from "@nestjs/common";
import { Pool, PoolConfig, QueryResult } from "pg";

@Injectable()
export class DatabaseService implements OnModuleDestroy {
  private pool: Pool;

  constructor() {
    const config: PoolConfig = {
      host: process.env.DB_HOST || "localhost",
      port: parseInt(process.env.DB_PORT || "5432", 10),
      user: process.env.DB_USER || "postgres",
      password: process.env.DB_PASSWORD || "postgres",
      database: process.env.DB_NAME || "postgres",
      max: 10,
    };

    this.pool = new Pool(config);
    console.log(
      `📦 DatabaseService connected to "${config.database}" at ${config.host}:${config.port}`,
    );
  }

  async query(sql: string, params?: any[]): Promise<QueryResult> {
    return this.pool.query(sql, params);
  }

  getPool(): Pool {
    return this.pool;
  }

  async onModuleDestroy() {
    await this.pool.end();
  }
}
