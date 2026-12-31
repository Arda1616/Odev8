import Link from "next/link";
import { Badge } from "@/components/Badge";
import { getSummary } from "@/lib/queries";

export const dynamic = "force-dynamic"; // veriler her istekte veritabanından okunur

export default async function DashboardPage() {
  const { total, active, lead, recent } = await getSummary();
  const stats = [
    { label: "Toplam Müşteri", value: total, color: "text-indigo-600" },
    { label: "Aktif Müşteri", value: active, color: "text-emerald-600" },
    { label: "Potansiyel Müşteri", value: lead, color: "text-amber-600" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="card p-4">
            <p className="text-sm text-slate-500">{s.label}</p>
            <p className={`mt-1 text-3xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>
      <section className="card">
        <h2 className="border-b border-slate-100 px-4 py-3 font-semibold">Son Eklenenler</h2>
        {recent.length === 0 && (
          <p className="p-4 text-sm text-slate-500">
            Henüz müşteri yok. <Link href="/customers" className="text-indigo-600 underline">İlk müşteriyi ekleyin.</Link>
          </p>
        )}
        {recent.map((c) => (
          <div key={c.id} className="flex items-center justify-between gap-3 px-4 py-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{c.name}</p>
              <p className="truncate text-xs text-slate-500">{c.company}</p>
            </div>
            <Badge status={c.status} />
          </div>
        ))}
      </section>
    </div>
  );
}
