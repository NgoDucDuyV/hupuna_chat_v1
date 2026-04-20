export type AllConfigType = {
  DB_HOST: string;
  DB_PORT: number;
  DB_USERNAME: string;
  DB_PASSWORD?: string;
  DB_DATABASE: string;

  NODE_ENV: 'development' | 'production';

  FRONTEND_URL: string;

  JWT_ACCESS_SECRET: string;
  JWT_REFRESH_SECRET: string;
  JWT_ACCESS_EXPIRES_IN: string;
  JWT_REFRESH_EXPIRES_IN: string;

  JWT_VERIFY_EMAIL_SECRET: string;
  JWT_VERIFY_EMAIL_EXPIRES_IN: string;

  JWT_RESET_PASSWORD_SECRET: string;
  JWT_RESET_PASSWORD_EXPIRES_IN: string;
};
