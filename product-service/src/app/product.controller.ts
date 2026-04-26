import { Controller, Get } from "@nestjs/common";
import { ProductService } from "./product.service";

@Controller('')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  getData() {
    return this.productService.getData();
  }
}
