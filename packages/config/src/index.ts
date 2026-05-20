export type RuntimeEnvironment = "development" | "test" | "production";

export interface AppConfig {
  siteUrl: string;
  adminUrl: string;
  apiPort: number;
  databaseUrl: string;
  redisUrl: string;
}

export function readAppConfig(env: NodeJS.ProcessEnv): AppConfig {
  return {
    siteUrl: env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    adminUrl: env.NEXT_PUBLIC_ADMIN_URL ?? "http://localhost:3001",
    apiPort: Number(env.API_PORT ?? 4000),
    databaseUrl: env.DATABASE_URL ?? "",
    redisUrl: env.REDIS_URL ?? "",
  };
}

