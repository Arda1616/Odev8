"use client";

import { useEffect, useRef } from "react";

type Props = { title: string; onClose: () => void; children: React.ReactNode };

// <dialog>: Esc ile kapanma ve odak yönetimi tarayıcıdan gelir
export function Modal({ title, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-lg rounded-2xl p-5 text-slate-800 shadow-xl backdrop:bg-slate-900/40"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">{title}</h2>
        <button type="button" onClick={onClose} aria-label="Kapat" className="cursor-pointer px-2 text-2xl text-slate-400">×</button>
      </div>
      {children}
    </dialog>
  );
}
