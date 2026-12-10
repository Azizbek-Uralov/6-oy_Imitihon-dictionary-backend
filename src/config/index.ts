import 'dotenv/config';

export const env = {
  PORT: Number(process.env.PORT),
  DB_URL: String(process.env.DATABASE_URL),
  NODE_ENV: String(process.env.NODE_ENV),
  JWT_SECRET: String(process.env.JWT_SECRET),
  JWT_EXPIRES_IN: String(process.env.JWT_EXPIRES_IN),
  JWT_REFRESH_SECRET: String(process.env.JWT_REFRESH_SECRET),
  JWT_REFRESH_EXPIRES_IN: String(process.env.JWT_REFRESH_EXPIRES_IN),
  FRONTEND_URL: String(process.env.FRONTEND_URL),
  ADMIN: {
    SUPERADMIN_USERNAME: String(process.env.SUPERADMIN_USERNAME),
    SUPERADMIN_PASSWORD: String(process.env.SUPERADMIN_PASSWORD)
  }
};
