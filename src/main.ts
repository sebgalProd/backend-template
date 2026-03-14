import { NestFactory } from '@nestjs/core';
import helmet from 'helmet';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Sécurité des headers HTTP
  app.use(helmet());

  // Préfixe global pour toutes les routes (sauf /health qui est défini sans préfixe)
  app.setGlobalPrefix('api', { exclude: ['health'] });

  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  console.log(`Application running on http://localhost:${port}`);
}

bootstrap();
