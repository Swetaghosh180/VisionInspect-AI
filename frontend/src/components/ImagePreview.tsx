import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ImageIcon, CheckCircle2, Layers } from "lucide-react";
import type { DetectedObject } from "../types";

interface Props {
  preview: string;
  filename: string;
  objects: DetectedObject[];
  imageWidth?: number;
  imageHeight?: number;
  imageSize?: number;
}

const BOX_COLORS = [
  "#3b82f6", "#06b6d4", "#8b5cf6",
  "#10b981", "#f59e0b", "#ef4444",
];

export default function ImagePreview({
  preview, filename, objects, imageWidth, imageHeight, imageSize,
}: Props) {
  const [tab, setTab] = useState<"original" | "annotated">("original");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  // Draw bounding boxes on canvas whenever tab switches to annotated
  useEffect(() => {
    if (tab !== "annotated") return;
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img) return;

    const draw = () => {
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0);

      // We don't have pixel coords from backend — draw label badges instead
      // showing each object name + confidence as overlay chips on the image
      const boxH = 32;
      const pad = 10;
      objects.forEach((obj, i) => {
        const color = BOX_COLORS[i % BOX_COLORS.length];
        const label = `${obj.name} ${Math.round(obj.confidence * 100)}%`;
        ctx.font = "bold 14px Inter, sans-serif";
        const tw = ctx.measureText(label).width;
        const x = pad + (i % 3) * (tw + pad * 3 + 8);
        const y = pad + Math.floor(i / 3) * (boxH + 6);

        // Badge background
        ctx.fillStyle = color + "cc";
        ctx.beginPath();
        ctx.roundRect(x, y, tw + pad * 2, boxH, 6);
        ctx.fill();

        // Label text
        ctx.fillStyle = "#ffffff";
        ctx.fillText(label, x + pad, y + boxH / 2 + 5);
      });
    };

    if (img.complete) draw();
    else img.onload = draw;
  }, [tab, objects, preview]);

  const fmt = (b?: number) =>
    b == null ? "—" : b >= 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)} MB` : `${(b / 1024).toFixed(0)} KB`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden"
    >
      {/* Header */}
      <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/40 flex items-center justify-center">
          <ImageIcon className="w-4 h-4 text-blue-500" />
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-slate-800 dark:text-slate-100 text-sm">Image Preview</p>
          <p className="text-xs text-slate-400 truncate max-w-[160px]">{filename}</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5 text-emerald-600 text-xs font-medium">
          <CheckCircle2 className="w-4 h-4" />
          Ready
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-100 dark:border-slate-700">
        {(["original", "annotated"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-2.5 text-xs font-semibold transition-colors capitalize
              ${tab === t
                ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50/50 dark:bg-blue-900/20"
                : "text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
              }`}
          >
            {t === "annotated" && <Layers className="w-3 h-3 inline mr-1" />}
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Image area */}
      <div className="p-3 bg-slate-50 dark:bg-slate-900/40">
        {/* Hidden img used as canvas source */}
        <img ref={imgRef} src={preview} alt="" className="hidden" crossOrigin="anonymous" />

        {tab === "original" ? (
          <img
            src={preview}
            alt="Preview"
            className="w-full max-h-72 object-contain rounded-xl"
          />
        ) : (
          <canvas
            ref={canvasRef}
            className="w-full max-h-72 object-contain rounded-xl"
            style={{ display: "block" }}
          />
        )}
      </div>

      {/* Metadata */}
      <div className="px-4 py-3 grid grid-cols-3 gap-2 border-t border-slate-100 dark:border-slate-700">
        {[
          { label: "Width", value: imageWidth ? `${imageWidth}px` : "—" },
          { label: "Height", value: imageHeight ? `${imageHeight}px` : "—" },
          { label: "Size", value: fmt(imageSize) },
        ].map(({ label, value }) => (
          <div key={label} className="text-center">
            <p className="text-xs font-bold text-slate-700 dark:text-slate-200">{value}</p>
            <p className="text-[10px] text-slate-400 mt-0.5">{label}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
