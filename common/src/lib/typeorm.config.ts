import { DataSourceOptions } from "typeorm";

export function createTypeOrmConfig(migrationsPath: string): DataSourceOptions {
  return {
    type: "postgres",
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT || "5432", 10),
    username: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "postgres",
    database: process.env.DB_NAME || "postgres",
    migrations: [migrationsPath],
    migrationsRun: false, // we run migrations manually, not on app start
  };
}
