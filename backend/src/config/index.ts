import dotenv from 'dotenv';

dotenv.config();

const config = {
  port: process.env.PORT || 3000,
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    user: process.env.DB_USER || 'user',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || 'mydatabase',
  },
  jwtSecret: process.env.JWT_SECRET || 'your_jwt_secret',
  mailer: {
    service: process.env.MAIL_SERVICE || 'gmail',
    user: process.env.MAIL_USER || 'your_email@example.com',
    pass: process.env.MAIL_PASS || 'your_email_password',
  },
};

export default config;