import { Test, TestingModule } from '@nestjs/testing';
import { ExampleService } from './example.service';

describe('ExampleService', () => {
  let service: ExampleService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ExampleService],
    }).compile();

    service = module.get<ExampleService>(ExampleService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of items', () => {
      const result = service.findAll();

      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThan(0);
    });
  });

  describe('findOne', () => {
    it('should return an item by id', () => {
      const item = service.findOne(1);

      expect(item).toBeDefined();
      expect(item?.id).toBe(1);
    });

    it('should return undefined for unknown id', () => {
      const item = service.findOne(999);

      expect(item).toBeUndefined();
    });
  });
});
