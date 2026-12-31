import "server-only";
import { and, count, desc, eq, or, sql, type SQL } from "drizzle-orm";
import { getDb } from "@/db";
import { customers } from "@/db/schema";
import type { Status } from "./validation";

// Türkçe arama: I, İ, ı, i harflerinin hepsi aynı sayılır
const fold = (s: string) => s.replace(/[Iİı]/g, "i").toLocaleLowerCase("tr");

export async function listCustomers(q: string, status?: Status) {
  const filters: (SQL | undefined)[] = [];
  const term = fold(q.trim());
  if (term) {
    const pattern = `%${term.replace(/[\\%_]/g, "\\$&")}%`;
    filters.push(
      or(
        sql`lower(translate(${customers.name}, 'Iİı', 'iii')) like ${pattern}`,
        sql`lower(translate(${customers.company}, 'Iİı', 'iii')) like ${pattern}`,
      ),
    );
  }
  if (status) filters.push(eq(customers.status, status));
  return getDb().select().from(customers).where(and(...filters)).orderBy(desc(customers.createdAt));
}

export async function getSummary() {
  const db = getDb();
  const [byStatus, recent] = await Promise.all([
    db.select({ status: customers.status, total: count() }).from(customers).groupBy(customers.status),
    db.select().from(customers).orderBy(desc(customers.createdAt)).limit(5),
  ]);
  const of = (s: Status) => byStatus.find((r) => r.status === s)?.total ?? 0;
  return {
    total: byStatus.reduce((sum, r) => sum + r.total, 0),
    active: of("Aktif"),
    lead: of("Potansiyel"),
    recent,
  };
}
