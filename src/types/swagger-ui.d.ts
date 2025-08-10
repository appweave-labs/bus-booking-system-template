declare module 'swagger-ui-dist/swagger-ui-bundle' {
  interface SwaggerUIPreset {
    apis: unknown;
    standalone: unknown;
  }

  interface SwaggerUIPlugin {
    DownloadUrl: unknown;
  }

  interface SwaggerUIOptions {
    url?: string;
    dom_id: string;
    deepLinking?: boolean;
    presets?: unknown[];
    plugins?: unknown[];
    layout?: string;
    validatorUrl?: string | null;
    tryItOutEnabled?: boolean;
  }

  interface SwaggerUIBundle {
    (options: SwaggerUIOptions): void;
    presets: SwaggerUIPreset;
    plugins: SwaggerUIPlugin;
  }

  const SwaggerUIBundle: SwaggerUIBundle & {
    default: SwaggerUIBundle;
  };

  export default SwaggerUIBundle;
}