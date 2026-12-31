import type { Status } from "@/lib/validation";

const COLORS: Record<Status, string> = {
  Potansiyel: "bg-amber-100 text-amber-800",
  Görüşülüyor: "bg-sky-100 text-sky-800",
  Aktif: "bg-emerald-100 text-emerald-800",
  Pasif: "bg-slate-200 text-slate-600",
};

export function Badge({ status }: { status: Status }) {
  return (
    <span className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${COLORS[status]}`}>
      {status}
    </span>
  );
}
