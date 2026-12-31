"use client";

import { useState, useTransition } from "react";
import { deleteCustomer } from "@/app/actions";
import type { Customer } from "@/db/schema";
import { Badge } from "./Badge";
import { CustomerForm } from "./CustomerForm";
import { Modal } from "./Modal";
import { useToast } from "./Toast";

type View = { type: "new" } | { type: "detail" | "edit" | "delete"; customer: Customer } | null;

const formatDate = (date: Date) =>
  date.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Istanbul" });

export function CustomerManager({ customers }: { customers: Customer[] }) {
  const [view, setView] = useState<View>(null);
  const [pending, startTransition] = useTransition();
  const toast = useToast();
  const close = () => setView(null);

  function remove(id: number) {
    startTransition(async () => {
      try {
        const result = await deleteCustomer(id);
        toast(result.message, result.ok);
        close();
      } catch {
        toast("Sunucuya ulaşılamadı.", false);
      }
    });
  }

  return (
    <>
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{customers.length} müşteri</p>
        <button onClick={() => setView({ type: "new" })} className="btn-primary">+ Yeni Müşteri</button>
      </div>

      <ul className="card divide-y divide-slate-100">
        {customers.length === 0 && <li className="p-8 text-center text-sm text-slate-500">Kayıt bulunamadı.</li>}
        {customers.map((c) => (
          <li key={c.id} className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center">
            <button onClick={() => setView({ type: "detail", customer: c })} className="min-w-0 flex-1 cursor-pointer text-left">
              <span className="block truncate font-medium">{c.name}</span>
              <span className="block truncate text-sm text-slate-500">{c.company} · {c.email} · {c.phone}</span>
            </button>
            <div className="flex items-center gap-3 text-sm font-medium">
              <Badge status={c.status} />
              <button onClick={() => setView({ type: "edit", customer: c })} className="ml-auto cursor-pointer text-indigo-600">Düzenle</button>
              <button onClick={() => setView({ type: "delete", customer: c })} className="cursor-pointer text-rose-600">Sil</button>
            </div>
          </li>
        ))}
      </ul>

      {view?.type === "new" && (
        <Modal title="Yeni Müşteri" onClose={close}>
          <CustomerForm onDone={close} />
        </Modal>
      )}
      {view?.type === "edit" && (
        <Modal key="edit" title="Müşteriyi Düzenle" onClose={close}>
          <CustomerForm customer={view.customer} onDone={close} />
        </Modal>
      )}
      {view?.type === "detail" && (
        <Modal key="detail" title={view.customer.name} onClose={close}>
          <dl className="grid grid-cols-[6rem_1fr] gap-y-2 text-sm">
            <dt className="text-slate-500">Şirket</dt><dd>{view.customer.company}</dd>
            <dt className="text-slate-500">E-posta</dt><dd className="break-all">{view.customer.email}</dd>
            <dt className="text-slate-500">Telefon</dt><dd>{view.customer.phone}</dd>
            <dt className="text-slate-500">Durum</dt><dd><Badge status={view.customer.status} /></dd>
            <dt className="text-slate-500">Eklenme</dt><dd>{formatDate(view.customer.createdAt)}</dd>
          </dl>
          <p className="mt-4 whitespace-pre-wrap break-words rounded-lg bg-slate-50 p-3 text-sm">
            {view.customer.notes || "Not eklenmemiş."}
          </p>
          <div className="mt-4 flex justify-end">
            <button onClick={() => setView({ type: "edit", customer: view.customer })} className="btn-primary">Düzenle</button>
          </div>
        </Modal>
      )}
      {view?.type === "delete" && (
        <Modal key="delete" title="Müşteriyi sil" onClose={close}>
          <p className="text-sm"><b>{view.customer.name}</b> kalıcı olarak silinecek. Emin misiniz?</p>
          <div className="mt-5 flex justify-end gap-2">
            <button onClick={close} className="btn-ghost">Vazgeç</button>
            <button onClick={() => remove(view.customer.id)} disabled={pending} className="btn-danger">
              {pending ? "Siliniyor…" : "Evet, sil"}
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
