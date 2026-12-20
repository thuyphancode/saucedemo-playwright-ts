import dotenv from 'dotenv';

dotenv.config();

export interface EnvConfig {
  baseUrl: string;
  standardUser: string;
  lockedUser: string;
  password: string;
}

function getRequiredEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export const envConfig: EnvConfig = {
  baseUrl: getRequiredEnv('BASE_URL'),
  standardUser: getRequiredEnv('STANDARD_USER'),
  lockedUser: getRequiredEnv('LOCKED_USER'),
  password: getRequiredEnv('SAUCE_PASSWORD'),
};
