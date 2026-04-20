import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { AllConfigType } from '../config/config.type';

export const getDatabaseConfig = (
  configService: ConfigService<AllConfigType>,
): TypeOrmModuleOptions => {
  const isDev =
    configService.get('NODE_ENV', { infer: true }) === 'development';
  return {
    type: 'postgres',
    host: configService.get('DB_HOST', { infer: true }) || 'localhost',
    port: parseInt(
      (configService.get('DB_PORT', { infer: true }) || '5432').toString(),
      10,
    ),
    username: configService.get('DB_USERNAME', { infer: true }) || 'postgres',
    password: configService.get('DB_PASSWORD', { infer: true }) || '',
    database: configService.get('DB_DATABASE', { infer: true }) || 'postgres',

    autoLoadEntities: true,
    synchronize: isDev,
    logging: isDev,
    ssl: isDev ? false : { rejectUnauthorized: false },
  };
};

