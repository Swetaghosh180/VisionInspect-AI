import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Props = {
  visible: boolean;
};

const STEPS = [
  "Uploading Image",
  "Running YOLO Object Detection",
  "Extracting Text (OCR)",
  "Generating AI Caption",
  "Creating AI Summary",
  "Generating PDF Report",
];

function StepCounter({ onDone }: { onDone?: () => void }) {
  const [current, setCurrent] = useState(0);
  const doneRef = useRef(false);

  useEffect(() => {
    doneRef.current = false;
    const interval = setInterval(() => {
      setCurrent((prev) => {
        const next = prev < STEPS.length - 1 ? prev + 1 : prev;
        if (next === STEPS.length - 1 && !doneRef.current) {
          doneRef.current = true;
          onDone?.();
        }
        return next;
      });
    }, 1200);
    return () => clearInterval(interval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const progress = ((current + 1) / STEPS.length) * 100;

  return (
    <motion.div
      initial={{ scale: 0.95 }}
      animate={{ scale: 1 }}
      className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl p-8 w-full max-w-md mx-4"
    >
      <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">
        🤖 VisionInspect AI
      </h2>

      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
        <motion.div
          className="bg-blue-600 h-3 rounded-full"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.6 }}
        />
      </div>
      <p className="text-center mt-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
        {Math.round(progress)}%
      </p>

      <div className="mt-6 space-y-3">
        {STEPS.map((step, index) => (
          <div
            key={step}
            className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-2"
          >
            <span className={`text-sm ${index <= current ? "text-slate-800 dark:text-slate-100 font-medium" : "text-slate-400"}`}>
              {step}
            </span>
            {index < current ? (
              <span className="text-emerald-500 text-sm">✔</span>
            ) : index === current ? (
              <span className="text-blue-500 text-xs font-semibold animate-pulse">Processing…</span>
            ) : (
              <span className="text-slate-300 dark:text-slate-600 text-xs">Waiting</span>
            )}
          </div>
        ))}
      </div>

      <p className="text-center mt-6 text-xs text-slate-400">
        AI models are analyzing your image…
      </p>
    </motion.div>
  );
}

export default function LoadingOverlay({ visible }: Props) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="overlay"
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* key=visible forces StepCounter to remount (reset) each time overlay opens */}
          <StepCounter key={String(visible)} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
