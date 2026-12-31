import { neonConfig } from "@neondatabase/serverless";

const LOCAL_HOST = "db.localtest.me";

/** Sends Neon's drivers to the Docker proxy when DATABASE_URL is the local one. */
export function connectLocalNeon(url: string | undefined) {
  if (!url || !URL.canParse(url) || new URL(url).hostname !== LOCAL_HOST) return;
  neonConfig.fetchEndpoint = `http://${LOCAL_HOST}:4444/sql`;
  neonConfig.wsProxy = () => `${LOCAL_HOST}:4444/v2`;
  neonConfig.useSecureWebSocket = false;
}
