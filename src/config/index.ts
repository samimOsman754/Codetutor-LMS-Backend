import dotenv from 'dotenv';

dotenv.config();

interface Config {
    port: number;
    nodeEnv: string;
    database_url?: string;
    redis_url?: string;
    cloudinary_cloud_name?: string;
    cloudinary_api_key?: string;
    cloudinary_api_secret?: string;
    smtp_host: string;
    smtp_port: string;
    smtp_user: string;
    smtp_password: string;
    smtp_from: string;
    smtp_secure: boolean | string;
    claude_haiku_enabled?: boolean | string;
    claude_haiku_model?: string;
    jwt_access_token: string;
    jwt_refresh_token: string;
    access_token_expires_in: string;
    refresh_token_expires_in: string;
}

const config: Config = {
    port: Number(process.env.PORT) || 8000,
    nodeEnv: process.env.NODE_ENV || 'development',
    database_url: process.env.MONGODB_URL || "",
    redis_url: process.env.REDIS_URL || "",
    cloudinary_cloud_name: process.env.CLOUDINARY_CLOUD_NAME || "",
    cloudinary_api_key: process.env.CLOUDINARY_API_KEY || "",
    cloudinary_api_secret: process.env.CLOUDINARY_API_SECRET || "",
    smtp_host: process.env.SMTP_HOST || "",
    smtp_port: process.env.SMTP_PORT ||  "587",
    smtp_user: process.env.SMTP_USER || "",
    smtp_password: process.env.SMTP_PASS || "",
    smtp_from: process.env.SMTP_FROM || "",
    smtp_secure: process.env.SMTP_SECURE  || false,
    claude_haiku_enabled: (process.env.CLAUDE_HAIKU_ENABLED ?? "true"),
    claude_haiku_model: process.env.CLAUDE_HAIKU_MODEL || "claude-haiku-4.5",
    access_token_expires_in: process.env.ACCESS_TOKEN_EXPIRES_IN || "15m",
    refresh_token_expires_in: process.env.REFRESH_TOKEN_EXPIRES_IN || "7d",
    jwt_access_token: process.env.JWT_ACCESS_SECRET || "",
    jwt_refresh_token: process.env.JWT_REFRESH_SECRET || "",
};

export default config;
