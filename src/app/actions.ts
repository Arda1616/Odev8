"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getDb } from "@/db";
import { customers } from "@/db/schema";
import { validate, type FieldErrors } from "@/lib/validation";

export type ActionResult = { ok: boolean; message: string; errors?: FieldErrors };

const validId = (id: unknown): id is number =>
  typeof id === "number" && Number.isInteger(id) && id > 0 && id <= 2147483647;

const NOT_FOUND: ActionResult = { ok: false, message: "Müşteri bulunamadı. Silinmiş olabilir." };

function failure(error: unknown): ActionResult {
  console.error(error);
  return { ok: false, message: "Veritabanı işlemi başarısız oldu. Lütfen tekrar deneyin." };
}

// id null ise ekleme, değilse güncelleme
export async function saveCustomer(id: number | null, input: unknown): Promise<ActionResult> {
  const { data, errors, ok } = validate(input);
  if (!ok) return { ok: false, message: "Lütfen formdaki hataları düzeltin.", errors };
  if (id !== null && !validId(id)) return NOT_FOUND;

  try {
    if (id === null) {
      await getDb().insert(customers).values(data);
    } else {
      const rows = await getDb()
        .update(customers)
        .set({ ...data, updatedAt: new Date() })
        .where(eq(customers.id, id))
        .returning({ id: customers.id });
      if (rows.length === 0) {
        revalidatePath("/", "layout");
        return NOT_FOUND;
      }
    }
  } catch (error) {
    return failure(error);
  }
  revalidatePath("/", "layout");
  return { ok: true, message: id === null ? "Müşteri eklendi." : "Müşteri güncellendi." };
}

export async function deleteCustomer(id: number): Promise<ActionResult> {
  if (!validId(id)) return NOT_FOUND;
  try {
    const rows = await getDb().delete(customers).where(eq(customers.id, id)).returning({ id: customers.id });
    revalidatePath("/", "layout");
    return rows.length ? { ok: true, message: "Müşteri silindi." } : NOT_FOUND;
  } catch (error) {
    return failure(error);
  }
}
