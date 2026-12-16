import React from 'react';
import { Check, AlertCircle } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export function Toast() {
  const { toast } = useStore();
  if (!toast) return null;

  const isError = toast.type === 'error';

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fade-up">
      <div
        className={`flex items-center gap-3 px-5 py-3.5 shadow-2xl border text-xs tracking-wider uppercase font-medium ${
          isError
            ? 'bg-red-950 text-white border-red-800'
            : 'bg-[#111111] text-[#FAF8F5] border-[#333330]'
        }`}
      >
        {isError ? (
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
        ) : (
          <Check className="w-4 h-4 text-[#E6DEC8] shrink-0" />
        )}
        <span>{toast.message}</span>
      </div>
    </div>
  );
}
