/// <reference types="vite/client" />

interface ImportMetaEnv {
  /**
   * The base URL endpoint for the containerized Express REST API (scaling-waffle-api).
   * Example: http://localhost:4000
   */
  readonly VITE_API_BASE_URL: string;
  readonly VITE_ADMIN_EMAIL: string;
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_ANON_KEY: string;
  readonly VITE_SUPABASE_PRODUCTS_TABLE: string;

  // Add additional custom environment variables here if required by your DAM521 criteria
  // readonly VITE_APP_STAGE: 'development' | 'production';
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

/**
 * Declare modules for luxury asset files so TypeScript doesn't throw compilation 
 * errors when importing high-res product photos or icons inside your components.
 */
declare module '*.png' {
  const src: string;
  export default src;
}

declare module '*.jpg' {
  const src: string;
  export default src;
}

declare module '*.jpeg' {
  const src: string;
  export default src;
}

declare module '*.svg' {
  import React = require('react');
  export const ReactComponent: React.FC<React.SVGProps<SVGSVGElement>>;
  const src: string;
  export default src;
}