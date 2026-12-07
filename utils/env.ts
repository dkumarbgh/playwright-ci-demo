import * as dotenv from 'dotenv';
dotenv.config();

function required(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

// Public demo sites have public credentials, so fallbacks keep the demo runnable.
// For a real project, remove the fallbacks and supply values via .env / CI secrets.
export const env = {
  uiBaseUrl: required('UI_BASE_URL', 'https://www.saucedemo.com'),
  apiBaseUrl: required('API_BASE_URL', 'https://restful-booker.herokuapp.com'),
  uiPassword: required('UI_PASSWORD', 'secret_sauce'),
  apiUsername: required('API_USERNAME', 'admin'),
  apiPassword: required('API_PASSWORD', 'password123'),
};
