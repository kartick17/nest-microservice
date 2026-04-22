import { DataSource } from "typeorm";
import { createTypeOrmConfig } from "@microverce/common";

process.env.DB_PORT = "5434";
process.env.DB_NAME = "product_db";

export default new DataSource(
  createTypeOrmConfig(
    __dirname + "/migrations/*.ts",
    __dirname + "/entities/*.entity.ts",
  ),
);
