import { DatabaseService } from "@microverce/common";
import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";

@Injectable()
export class ProductService {
  constructor(private readonly db: DatabaseService) {}
  async findAll() {
    let result = await this.db.query(
      "SELECT id, name, description, price, category, created_at, updated_at FROM products ORDER BY created_at DESC",
    );

    return result.rows;
  }

  async findOne(id: string) {
    let result = await this.db.query(
      "SELECT id, name, description, price, category, created_at, updated_at from products WHERE id = $1",
      [id],
    );

    let product = result.rows[0];
    if (!product) throw new NotFoundException(`Product ${id} not found`);

    return product;
  }

  async create(dto: CreateProductDto) {
    const result = await this.db.query(
      `INSERT INTO products (name, description, price, category)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, description, price, category, created_at, updated_at`,
      [dto.name, dto.description, dto.price, dto.category],
    );

    return result.rows[0];
  }

  async update(id: string, dto: UpdateProductDto) {
    const result = await this.db.query(
      `UPDATE products SET 
        name = COALESCE($1, name),
        description = COALESCE($2, description),
        category = COALESCE($3, category),
        price = COALESCE($4, price),
        updated_at = now()
      WHERE id = $5
      RETURNING id, name, description, category, price, created_at, updated_at`,
      [
        dto.name ?? null,
        dto.description ?? null,
        dto.category ?? null,
        dto.price ?? null,
        id,
      ],
    );

    let updatedProduct = result.rows[0];
    if (!updatedProduct) throw new NotFoundException(`Product ${id} not found`);

    return updatedProduct;
  }

  async delete(id: string): Promise<void> {
    const result = await this.db.query(`DELETE FROM products WHERE id = $1`, [
      id,
    ]);

    if (result.rowCount == 0)
      throw new NotFoundException(`Product ${id} not found`);
  }
}
