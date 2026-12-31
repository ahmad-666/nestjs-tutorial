export const appConfig = () => ({
  env: process.env.NODE_ENV || 'production', //set default value to production to avoid things like database synchronization or auto load entities
  port: process.env.PORT || 3000,
  database: {
    synchronize: process.env.DATABASE_SYNCHRONIZE === 'true' ? true : false,
    autoLoadEntities:
      process.env.DATABASE_AUTO_LOAD_ENTITIES === 'true' ? true : false,
    port: +process.env.DATABASE_PORT! || 5432,
    host: process.env.DATABASE_HOST || 'localhost',
    username: process.env.DATABASE_USERNAME,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME,
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    audience: process.env.JWT_AUDIENCE,
    issuer: process.env.JWT_ISSUER,
    ttl: process.env.JWT_TTL || '30d',
  },
  oauth: {
    googleClientId: process.env.GOOGLE_OAUTH_CLIENT_ID,
    googleClientSecret: process.env.GOOGLE_OAUTH_CLIENT_SECRET,
  },
  mail: {
    host: process.env.MAIL_HOST,
    port: +process.env.MAIL_PORT!,
    username: process.env.MAIL_USERNAME,
    password: process.env.MAIL_PASSWORD,
  },
  mongodb: {
    name: process.env.MONGO_DB_NAME,
    host: process.env.MONGO_DB_HOST || '127.0.0.1',
    port: process.env.MONGO_DB_PORT || 27017,
    username: process.env.MONGO_DB_USERNAME,
    password: process.env.MONGO_DB_PASSWORD,
  },
  redis: {
    host: process.env.REDIS_HOST || '127.0.0.1',
    port: +process.env.REDIS_PORT! || 6379,
    password: process.env.REDIS_PASSWORD,
  },
});
