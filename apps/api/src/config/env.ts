import 'dotenv/config';

type NodeEnv = 'development' | 'test' | 'production';

export const env = {
  nodeEnv: (process.env.NODE_ENV as NodeEnv) || 'development',
  port: parseInt(process.env.PORT || '4000', 10),
  databaseUrl: process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/mybrandpackage',
  jwtAccessSecret: process.env.JWT_ACCESS_SECRET || 'dev-access-secret',
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET || 'dev-refresh-secret',
  storageDir: process.env.STORAGE_DIR || 'storage',
};
