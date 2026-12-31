# Mini CRM
Next.js (App Router, TypeScript, Tailwind) + Drizzle ORM + PostgreSQL (Neon)

## Kurulum
1. neon.com üzerinde proje oluştur, "Connect" penceresinden pooled bağlantı adresini kopyala.
2. `.env.example` dosyasını `.env` adıyla kopyala, `DATABASE_URL` değerini yapıştır.
3. `npm ci`
4. `npm run db:migrate` (tabloları oluşturur)
5. `npm run dev` → http://localhost:3000

Şema değişirse: `npm run db:generate`, ardından `npm run db:migrate`.

## Deploy (Vercel)
1. Projeyi GitHub'a gönder (`.env` gönderilmez).
2. vercel.com → Add New → Project → repoyu içe aktar.
3. Environment Variables: `DATABASE_URL` ekle, Deploy.

Not: Uygulamada kullanıcı girişi yoktur; adresi bilen herkes kayıtları görüp değiştirebilir.
