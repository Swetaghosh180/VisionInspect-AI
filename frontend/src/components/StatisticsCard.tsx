import { motion } from "framer-motion";
import { BarChart3, Box, AlignLeft, Target, Clock, HardDrive } from "lucide-react";
import type { AnalysisResult } from "../types";

interface Props {
  result: AnalysisResult;
}

export default function StatisticsCard({ result }: Props) {
  const topConf = result.objects.length
    ? Math.round(Math.max(...result.objects.map((o) => o.confidence)) * 100)
    : 0;

  const fmtTime = (ms?: number) => {
    if (ms == null) return "—";
    return ms >= 1000 ? `${(ms / 1000).toFixed(1)}s` : `${ms}ms`;
  };

  const fmtSize = (b?: number) => {
    if (b == null) return "—";
    return b >= 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)} MB` : `${(b / 1024).toFixed(0)} KB`;
  };

  const stats = [
    { icon: Box,       label: "Objects",    value: result.objects.length,          color: "text-blue-600",    bg: "bg-blue-50 dark:bg-blue-900/40" },
    { icon: AlignLeft, label: "Text Lines", value: result.text.length,             color: "text-cyan-600",    bg: "bg-cyan-50 dark:bg-cyan-900/40" },
    { icon: Target,    label: "Top Conf.",  value: `${topConf}%`,                  color: "text-violet-600",  bg: "bg-violet-50 dark:bg-violet-900/40" },
    { icon: Clock,     label: "Time",       value: fmtTime(result.processing_time), color: "text-amber-600",   bg: "bg-amber-50 dark:bg-amber-900/40" },
    { icon: HardDrive, label: "File Size",  value: fmtSize(result.image_size),      color: "text-rose-600",    bg: "bg-rose-50 dark:bg-rose-900/40" },
    { icon: BarChart3, label: "Status",     value: "Done ✓",                       color: "text-emerald-600", bg: "bg-emerald-50 dark:bg-emerald-900/40" },
  ];

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm p-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
          <BarChart3 className="w-5 h-5 text-slate-600 dark:text-slate-300" />
        </div>
        <h3 className="font-bold text-slate-900 dark:text-slate-100">Analysis Stats</h3>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {stats.map(({ icon: Icon, label, value, color, bg }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.07 }}
            className="rounded-xl bg-slate-50 dark:bg-slate-900/50 p-3.5"
          >
            <div className={`w-7 h-7 rounded-lg ${bg} flex items-center justify-center mb-2`}>
              <Icon className={`w-3.5 h-3.5 ${color}`} />
            </div>
            <p className={`text-lg font-bold ${color} tabular-nums`}>{value}</p>
            <p className="text-[11px] text-slate-400 mt-0.5">{label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
