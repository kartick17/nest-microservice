import { DataSourceOptions } from "typeorm";

export function createTypeOrmConfig(
  migrationsPath: string,
  entitiesPath?: string,
): DataSourceOptions {
  return {
    type: "postgres",
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT || "5432", 10),
    username: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "postgres",
    database: process.env.DB_NAME || "postgres",
    entities: entitiesPath ? [entitiesPath] : [],
    migrations: [migrationsPath],
    migrationsRun: false,
  };
}
