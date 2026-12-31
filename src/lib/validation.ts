export const STATUSES = ["Potansiyel", "Görüşülüyor", "Aktif", "Pasif"] as const;
export type Status = (typeof STATUSES)[number];

export type CustomerInput = {
  name: string;
  company: string;
  email: string;
  phone: string;
  status: Status;
  notes: string;
};

export type FieldErrors = Partial<Record<keyof CustomerInput, string>>;

export const isStatus = (v: unknown): v is Status => STATUSES.includes(v as Status);

// Hem tarayıcıda hem sunucuda aynı kurallar çalışır
export function validate(raw: unknown) {
  const source = (raw ?? {}) as Record<string, unknown>;
  const str = (k: string) => (typeof source[k] === "string" ? (source[k] as string).trim() : "");
  const data: CustomerInput = {
    name: str("name"),
    company: str("company"),
    email: str("email"),
    phone: str("phone"),
    status: isStatus(source.status) ? source.status : "Potansiyel",
    notes: str("notes"),
  };
  const errors: FieldErrors = {};

  if (!data.name) errors.name = "Ad Soyad zorunludur.";
  else if (data.name.length > 120) errors.name = "En fazla 120 karakter olabilir.";
  if (!data.company) errors.company = "Şirket zorunludur.";
  else if (data.company.length > 120) errors.company = "En fazla 120 karakter olabilir.";
  if (!data.email) errors.email = "E-posta zorunludur.";
  else if (data.email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email))
    errors.email = "Geçerli bir e-posta girin (ör. ad@firma.com).";
  const digits = data.phone.replace(/\D/g, "").length;
  if (!data.phone) errors.phone = "Telefon zorunludur.";
  else if (data.phone.length > 30 || !/^[\d\s()+-]+$/.test(data.phone) || digits < 10 || digits > 15)
    errors.phone = "Geçerli bir telefon girin (10-15 rakam).";
  if (data.notes.length > 2000) errors.notes = "En fazla 2000 karakter olabilir.";

  return { data, errors, ok: Object.keys(errors).length === 0 };
}
