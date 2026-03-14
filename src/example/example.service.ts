import { Injectable } from '@nestjs/common';

export interface ExampleItem {
  id: number;
  name: string;
}

@Injectable()
export class ExampleService {
  private readonly items: ExampleItem[] = [
    { id: 1, name: 'Item A' },
    { id: 2, name: 'Item B' },
  ];

  findAll(): ExampleItem[] {
    return this.items;
  }

  findOne(id: number): ExampleItem | undefined {
    return this.items.find((item) => item.id === id);
  }
}
