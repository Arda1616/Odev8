import "server-only";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

// Geliştirme modunda her yenilemede yeni havuz açılmasın diye globalde tutulur
const globalForDb = globalThis as unknown as { db?: NodePgDatabase<typeof schema> };

// Bağlantı ilk sorguda kurulur; böylece DATABASE_URL olmadan da build alınır
export function getDb() {
  if (!globalForDb.db) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) throw new Error("DATABASE_URL tanımlı değil.");
    globalForDb.db = drizzle(new Pool({ connectionString, max: 5 }), { schema });
  }
  return globalForDb.db;
}
