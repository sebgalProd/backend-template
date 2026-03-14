import { Controller, Get, Param, ParseIntPipe, NotFoundException } from '@nestjs/common';
import { ExampleService } from './example.service';

@Controller('example')
export class ExampleController {
  constructor(private readonly exampleService: ExampleService) {}

  @Get()
  findAll() {
    return this.exampleService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    const item = this.exampleService.findOne(id);

    if (!item) {
      throw new NotFoundException(`Item #${id} not found`);
    }

    return item;
  }
}
