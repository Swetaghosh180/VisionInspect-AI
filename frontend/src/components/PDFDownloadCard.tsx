import { motion } from "framer-motion";
import { FileDown, CheckCircle2, FileText } from "lucide-react";

interface Props {
  onDownload: () => void;
}

export default function PDFDownloadCard({ onDownload }: Props) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm p-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 rounded-xl bg-rose-50 dark:bg-rose-900/40 flex items-center justify-center">
          <FileText className="w-5 h-5 text-rose-500" />
        </div>
        <div>
          <h3 className="font-bold text-slate-900 dark:text-slate-100">PDF Report</h3>
          <p className="text-xs text-slate-400">Full analysis report</p>
        </div>
        <span className="ml-auto flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 text-xs font-semibold">
          <CheckCircle2 className="w-3 h-3" />
          Generated
        </span>
      </div>

      <div className="bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900/50 dark:to-blue-900/20 rounded-xl p-4 mb-4 border border-slate-100 dark:border-slate-700 flex items-center gap-3">
        <div className="w-10 h-12 rounded-lg bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 shadow-sm flex items-center justify-center flex-shrink-0">
          <FileText className="w-5 h-5 text-rose-400" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Analysis Report</p>
          <p className="text-xs text-slate-400 mt-0.5">Objects · OCR · Caption · Summary</p>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        onClick={onDownload}
        className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm
          hover:bg-blue-700 transition-all shadow-md shadow-blue-200 dark:shadow-blue-900/40 flex items-center justify-center gap-2"
      >
        <FileDown className="w-4 h-4" />
        Download PDF Report
      </motion.button>
    </div>
  );
}
