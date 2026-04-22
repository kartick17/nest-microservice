import { DataSource } from "typeorm";
import { createTypeOrmConfig } from "@microverce/common";

process.env.DB_PORT = "5433";
process.env.DB_NAME = "auth_db";

export default new DataSource(
  createTypeOrmConfig(
    __dirname + "/migrations/*.ts",
    __dirname + "/entities/*.entity.ts",
  ),
);
