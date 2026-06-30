/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PRODUCT_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
