import { motion } from "framer-motion";
import { ScanSearch, PackageOpen } from "lucide-react";
import type { DetectedObject } from "../types";

interface Props {
  objects: DetectedObject[];
}

function confidenceTier(pct: number) {
  if (pct >= 80) return { bar: "bg-emerald-500", badge: "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400", label: "High" };
  if (pct >= 50) return { bar: "bg-amber-400",   badge: "bg-amber-50 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400",   label: "Med"  };
  return           { bar: "bg-rose-400",    badge: "bg-rose-50 text-rose-700 dark:bg-rose-900/40 dark:text-rose-400",    label: "Low"  };
}

export default function ObjectDetectionCard({ objects }: Props) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm p-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-900/40 flex items-center justify-center">
          <ScanSearch className="w-5 h-5 text-blue-600" />
        </div>
        <div>
          <h3 className="font-bold text-slate-900 dark:text-slate-100">Detected Objects</h3>
          <p className="text-xs text-slate-400">
            {objects.length} object{objects.length !== 1 ? "s" : ""} found
          </p>
        </div>
        <span className="ml-auto px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400 text-xs font-semibold">
          YOLOv8
        </span>
      </div>

      {objects.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-10 text-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
            <PackageOpen className="w-6 h-6 text-slate-400" />
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">No objects detected</p>
          <p className="text-slate-400 dark:text-slate-500 text-xs max-w-[200px]">
            Try an image with clearly visible objects for best results.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {objects.map((obj, i) => {
            const pct = Math.round(obj.confidence * 100);
            const tier = confidenceTier(pct);
            return (
              <div key={i}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 capitalize">
                      {obj.name}
                    </span>
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${tier.badge}`}>
                      {tier.label}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                    {pct}%
                  </span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.8, delay: i * 0.08, ease: "easeOut" }}
                    className={`h-full rounded-full ${tier.bar}`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
