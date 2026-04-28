'use client';

import { useState, useCallback } from 'react';
import { Copy, Check } from 'lucide-react';

interface ShareUrlProps {
  url: string;
}

export function ShareUrl({ url }: ShareUrlProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [url]);

  return (
    <button
      onClick={handleCopy}
      className="w-full flex items-center justify-between gap-3 p-4 bg-[#121214] border border-[#323238] rounded-[4px] text-sm text-[#c4c4cc] hover:border-[#7c7c8a] transition-colors group"
      aria-label="Copiar link de indicação"
    >
      <span className="truncate">{url}</span>
      {copied ? (
        <Check size={20} className="flex-shrink-0 text-green-400" />
      ) : (
        <Copy size={20} className="flex-shrink-0 text-[#7c7c8a] group-hover:text-[#c4c4cc] transition-colors" />
      )}
    </button>
  );
}
