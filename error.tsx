"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="card space-y-3 p-6 text-center">
      <h2 className="font-semibold">Veriler yüklenemedi</h2>
      <p className="text-sm text-slate-500">DATABASE_URL değerini ve tabloların migrate edildiğini kontrol edin.</p>
      <button onClick={reset} className="btn-primary">Tekrar dene</button>
    </div>
  );
}
