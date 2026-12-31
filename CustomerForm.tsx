"use client";

import { useState, useTransition } from "react";
import { saveCustomer } from "@/app/actions";
import type { Customer } from "@/db/schema";
import { STATUSES, validate, type CustomerInput, type FieldErrors } from "@/lib/validation";
import { useToast } from "./Toast";

const EMPTY: CustomerInput = { name: "", company: "", email: "", phone: "", status: "Potansiyel", notes: "" };

const FIELDS = [
  { key: "name", label: "Ad Soyad", type: "text" },
  { key: "company", label: "Şirket", type: "text" },
  { key: "email", label: "E-posta", type: "email" },
  { key: "phone", label: "Telefon", type: "tel" },
] as const;

export function CustomerForm({ customer, onDone }: { customer?: Customer; onDone: () => void }) {
  const [values, setValues] = useState<CustomerInput>(customer ?? EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [pending, startTransition] = useTransition();
  const toast = useToast();

  const set = (key: keyof CustomerInput, value: string) => setValues((v) => ({ ...v, [key]: value }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const check = validate(values);
    setErrors(check.errors);
    if (!check.ok) return;
    startTransition(async () => {
      try {
        const result = await saveCustomer(customer?.id ?? null, check.data);
        toast(result.message, result.ok);
        if (result.ok) onDone();
        else setErrors(result.errors ?? {});
      } catch {
        toast("Sunucuya ulaşılamadı.", false);
      }
    });
  }

  const error = (key: keyof CustomerInput) =>
    errors[key] && <span className="mt-1 block text-xs text-rose-600">{errors[key]}</span>;

  return (
    <form onSubmit={submit} noValidate className="space-y-3">
      {FIELDS.map((f) => (
        <label key={f.key} className="block text-sm font-medium">
          {f.label} *
          <input name={f.key} type={f.type} value={values[f.key]} onChange={(e) => set(f.key, e.target.value)}
            aria-invalid={!!errors[f.key]} className="input mt-1 font-normal" />
          {error(f.key)}
        </label>
      ))}
      <label className="block text-sm font-medium">
        Durum
        <select name="status" value={values.status} onChange={(e) => set("status", e.target.value)} className="input mt-1 font-normal">
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium">
        Notlar
        <textarea name="notes" rows={3} value={values.notes} onChange={(e) => set("notes", e.target.value)} className="input mt-1 font-normal" />
        {error("notes")}
      </label>
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" onClick={onDone} className="btn-ghost">Vazgeç</button>
        <button type="submit" disabled={pending} className="btn-primary">
          {pending ? "Kaydediliyor…" : customer ? "Güncelle" : "Kaydet"}
        </button>
      </div>
    </form>
  );
}
