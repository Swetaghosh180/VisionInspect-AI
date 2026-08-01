import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Copy, Check, ScanLine } from "lucide-react";

interface Props {
  lines: string[];
}

export default function OCRCard({ lines }: Props) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(lines.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm p-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 rounded-xl bg-cyan-50 dark:bg-cyan-900/40 flex items-center justify-center">
          <FileText className="w-5 h-5 text-cyan-600" />
        </div>
        <div>
          <h3 className="font-bold text-slate-900 dark:text-slate-100">Extracted Text</h3>
          <p className="text-xs text-slate-400">
            {lines.length} line{lines.length !== 1 ? "s" : ""} detected
          </p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          {lines.length > 0 && (
            <button
              onClick={copy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 text-xs font-medium transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? "Copied!" : "Copy"}
            </button>
          )}
          <span className="px-2.5 py-1 rounded-full bg-cyan-50 dark:bg-cyan-900/40 text-cyan-700 dark:text-cyan-400 text-xs font-semibold">
            EasyOCR
          </span>
        </div>
      </div>

      {lines.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-10 text-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
            <ScanLine className="w-6 h-6 text-slate-400" />
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">No text detected</p>
          <p className="text-slate-400 dark:text-slate-500 text-xs max-w-[200px]">
            Images with visible text, signs, or documents work best.
          </p>
        </div>
      ) : (
        <div className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-4 space-y-2 max-h-52 overflow-y-auto">
          {lines.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className="text-sm text-slate-700 dark:text-slate-300 font-mono leading-relaxed"
            >
              {line}
            </motion.p>
          ))}
        </div>
      )}
    </div>
  );
}
