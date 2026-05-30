import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function JsonViewer({ data }) {
  const [copied, setCopied] = useState(false);
  const text = JSON.stringify(data, null, 2);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* no-op */
    }
  };

  return (
    <div
      data-testid="json-viewer"
      className="border border-white/10 bg-[#141414] anim-in"
    >
      <div className="flex items-center justify-between px-5 py-3 border-b border-white/10">
        <p className="label-tracked text-zinc-400">JSON · Equipo seleccionado</p>
        <button
          data-testid="copy-json-btn"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-zinc-300 hover:text-white transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#34C759]" /> Copiado
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" /> Copiar
            </>
          )}
        </button>
      </div>
      <pre
        data-testid="json-content"
        className="px-5 py-4 text-xs font-mono text-zinc-300 overflow-x-auto max-h-[420px] leading-relaxed"
      >
        {text}
      </pre>
    </div>
  );
}
