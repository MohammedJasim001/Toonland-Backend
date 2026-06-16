import dotenv from "dotenv";
dotenv.config();

const config = {
  PORT: process.env.PORT,
  MONGO_URI: process.env.MONGO_URI,
  NODE_ENV: process.env.NODE_ENV,
  JWT_SECRET_KEY: process.env.JWT_SECRET_KEY,
  FRONTEND_URL: process.env.FRONTEND_URL!,
  BACKEND_URL: process.env.BACKEND_URL,
  EMAIL_USER: process.env.EMAIL_USER,
  EMAIL_PASS: process.env.EMAIL_PASS,
  CCAVENUE_ACCESS_CODE: process.env.CCAVENUE_ACCESS_CODE!,
  RESEND_API_KEY: process.env.RESEND_API_KEY!,
  SENDGRID_API_KEY: process.env.SENDGRID_API_KEY!,
};

export default config;
