import { drizzle } from "drizzle-orm/neon-serverless";
import { Pool, neonConfig } from "@neondatabase/serverless";
import ws from "ws";
import { connectLocalNeon } from "./neon-local";
import * as schema from "./schema";

neonConfig.webSocketConstructor = ws;
connectLocalNeon(process.env.DATABASE_URL);

const pool = new Pool({ connectionString: process.env.DATABASE_URL! });

export const db = drizzle(pool, { schema });
