import Form from "next/form";
import Link from "next/link";
import { CustomerManager } from "@/components/CustomerManager";
import { listCustomers } from "@/lib/queries";
import { isStatus, STATUSES } from "@/lib/validation";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ q?: string | string[]; status?: string | string[] }> };

export default async function CustomersPage({ searchParams }: Props) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q : "";
  const status = isStatus(params.status) ? params.status : undefined;
  const customers = await listCustomers(q, status);

  return (
    <div className="space-y-4">
      <Form key={`${q}|${status ?? ""}`} action="/customers" className="flex flex-col gap-2 sm:flex-row">
        <input type="search" name="q" defaultValue={q} placeholder="Ad veya şirket ara…" className="input" />
        <select name="status" defaultValue={status ?? ""} aria-label="Durum filtresi" className="input sm:w-52">
          <option value="">Tüm durumlar</option>
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <button type="submit" className="btn-ghost">Ara</button>
        {(q || status) && <Link href="/customers" className="btn-ghost text-center">Temizle</Link>}
      </Form>
      <CustomerManager customers={customers} />
    </div>
  );
}
