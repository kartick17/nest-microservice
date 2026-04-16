import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { Pool, PoolConfig, QueryResult } from 'pg';

@Injectable()
export class DatabaseService implements OnModuleDestroy {
  private pool: Pool;

  constructor() {
    const config: PoolConfig = {
      host:     process.env.DB_HOST     || 'localhost',
      port:     parseInt(process.env.DB_PORT || '5432', 10),
      user:     process.env.DB_USER     || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      database: process.env.DB_NAME     || 'postgres',
      max:      10,
    };

    // TODO: Create the pool using new Pool(config)
    // TODO: Log which database you connected to (helpful for debugging)
  }

  async query(sql: string, params?: any[]): Promise<QueryResult> {
    // TODO: Use this.pool.query(sql, params) to execute the query
  }

  getPool(): Pool {
    // TODO: Return the pool
  }

  async onModuleDestroy() {
    // TODO: Close all pool connections with this.pool.end()
  }
}
