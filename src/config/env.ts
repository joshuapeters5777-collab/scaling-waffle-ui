/**
 * Explicit contract mapping requirements for the Vite engine environment container.
 */
interface AppEnvironment {
  /** Target backend workspace address hosting endpoint controllers */
  VITE_API_BASE_URL: string;
  
  /** Local admin email used for backend seed tooling */
  VITE_ADMIN_EMAIL: string;
  
  /** Stripe live or test environment public publishable identifier key token */
  VITE_STRIPE_PUBLISHABLE_KEY: string;
  
  /** Deployment state discriminator identifier token */
  MODE: 'development' | 'production' | 'test';
}

/**
 * Read environment variables from Vite's import.meta.env and provide
 * safe development defaults so the app can boot in local environments
 * where .env files may not be present.
 */
const env = import.meta.env as Record<string, string | undefined>;

const VITE_API_BASE_URL = env.VITE_API_BASE_URL && env.VITE_API_BASE_URL.trim() !== ''
  ? env.VITE_API_BASE_URL
  : 'http://localhost:4000';

const VITE_ADMIN_EMAIL = env.VITE_ADMIN_EMAIL ?? 'joshuapeters5777@gmail.com';
const VITE_STRIPE_PUBLISHABLE_KEY = env.VITE_STRIPE_PUBLISHABLE_KEY ?? '';

const MODE = (env.MODE as AppEnvironment['MODE']) ?? 'development';

if (!env.VITE_API_BASE_URL) {
  // Non-fatal warning during local development — we fallback to localhost API
  // so the UI still renders for design and layout purposes.
  // Replace these with secure values for staging/production deployments.
  // eslint-disable-next-line no-console
  console.warn('[ENV WARNING] VITE_API_BASE_URL not set — falling back to http://localhost:4200');
}

export const ENV: AppEnvironment = Object.freeze({
  VITE_API_BASE_URL,
  VITE_ADMIN_EMAIL,
  VITE_STRIPE_PUBLISHABLE_KEY,
  MODE,
});