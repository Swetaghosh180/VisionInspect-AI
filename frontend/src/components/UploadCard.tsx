import { useRef, useState } from "react";
import type { DragEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CloudUpload, X, Loader2, ScanSearch,
  FileText, Sparkles, Brain, FileDown, CheckCircle2,
  AlertCircle, Lightbulb, ArrowRight,
} from "lucide-react";

interface Props {
  onFileSelect: (file: File | null) => void;
  onAnalyze: () => void;
  selectedFile: File | null;
  loading: boolean;
  imageDimensions?: { width: number; height: number };
}

const ACCEPTED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const ACCEPTED_EXT   = ["JPG", "PNG", "JPEG", "WEBP"];
const MAX_MB         = 10;
const MAX_BYTES      = MAX_MB * 1024 * 1024;

const AI_STEPS = [
  { icon: ScanSearch, label: "Object Detection",  desc: "YOLOv8 finds every object" },
  { icon: FileText,   label: "Text Extraction",   desc: "EasyOCR reads all text"    },
  { icon: Sparkles,   label: "Image Captioning",  desc: "BLIP describes the scene"  },
  { icon: Brain,      label: "AI Summary",        desc: "Intelligent scene report"  },
  { icon: FileDown,   label: "PDF Export",        desc: "Full report download"      },
];

const TIPS = [
  "Use a clear, well-lit image",
  "Higher resolution gives better results",
  "Avoid heavy blur or motion",
  "Images with text work great for OCR",
  "Max file size is 10 MB",
];

function fmtSize(bytes: number) {
  return bytes >= 1024 * 1024
    ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
    : `${(bytes / 1024).toFixed(0)} KB`;
}

function orientation(w: number, h: number) {
  if (w > h) return "Landscape";
  if (h > w) return "Portrait";
  return "Square";
}

export default function UploadCard({
  onFileSelect, onAnalyze, selectedFile, loading, imageDimensions,
}: Props) {
  const inputRef   = useRef<HTMLInputElement>(null);
  const previewRef = useRef<string>("");
  const [dragging, setDragging] = useState(false);
  const [error, setError]       = useState<{ title: string; detail: string } | null>(null);
  const [preview, setPreview]   = useState("");

  const validate = (file: File): boolean => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError({ title: "Unsupported image format", detail: `Supported formats: ${ACCEPTED_EXT.join(" · ")}` });
      return false;
    }
    if (file.size > MAX_BYTES) {
      setError({ title: `Image exceeds ${MAX_MB} MB`, detail: `Your file is ${fmtSize(file.size)}. Please compress or resize it.` });
      return false;
    }
    setError(null);
    return true;
  };

  const handleFile = (file: File) => {
    if (!validate(file)) return;
    if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    const url = URL.createObjectURL(file);
    previewRef.current = url;
    setPreview(url);
    onFileSelect(file);
  };

  const removeFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (previewRef.current) { URL.revokeObjectURL(previewRef.current); previewRef.current = ""; }
    setPreview("");
    setError(null);
    onFileSelect(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const btn = loading
    ? { text: "Analyzing...",       icon: <Loader2 className="w-5 h-5 animate-spin" /> }
    : !selectedFile
      ? { text: "Select Image First", icon: <CloudUpload className="w-5 h-5" /> }
      : { text: "Analyze Image",      icon: <ArrowRight className="w-5 h-5" /> };

  return (
    <section id="upload" className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-10">
          <span className="inline-block px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/40 border border-blue-100 dark:border-blue-800/60 text-blue-700 dark:text-blue-400 text-xs font-semibold mb-4">
            Upload
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
            Analyze Your Image
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-base max-w-md mx-auto">
            Drop any image and our AI pipeline will detect objects, extract text,
            generate captions, and produce a full PDF report.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* Left: Drop zone + button */}
          <div className="lg:col-span-3 flex flex-col gap-4">

            <motion.div
              animate={dragging ? { scale: 1.02 } : { scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
              onClick={() => !selectedFile && inputRef.current?.click()}
              className={`relative rounded-2xl border-2 border-dashed transition-colors duration-200
                ${dragging
                  ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 cursor-copy"
                  : selectedFile
                    ? "border-emerald-300 dark:border-emerald-700 bg-white dark:bg-slate-800 cursor-default"
                    : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-blue-400 dark:hover:border-blue-600 hover:bg-blue-50/40 dark:hover:bg-blue-900/10 cursor-pointer"
                }`}
            >
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
              />

              <AnimatePresence mode="wait">
                {!selectedFile && (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-10 flex flex-col items-center gap-5 text-center"
                  >
                    <motion.div
                      animate={dragging ? { y: -8, scale: 1.1 } : { y: [0, -5, 0] }}
                      transition={dragging ? { type: "spring" } : { repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                      className={`w-20 h-20 rounded-3xl flex items-center justify-center shadow-sm ${dragging ? "bg-blue-100 dark:bg-blue-800/60" : "bg-blue-50 dark:bg-blue-900/40"}`}
                    >
                      <CloudUpload className={`w-10 h-10 ${dragging ? "text-blue-600" : "text-blue-500"}`} />
                    </motion.div>

                    {dragging ? (
                      <div>
                        <p className="text-xl font-bold text-blue-600 dark:text-blue-400">Release to Upload</p>
                        <p className="text-sm text-blue-500 mt-1">Drop your image here</p>
                      </div>
                    ) : (
                      <div>
                        <p className="text-lg font-bold text-slate-800 dark:text-slate-100">Drag &amp; Drop your Image</p>
                        <p className="text-slate-400 dark:text-slate-500 text-sm mt-1">
                          or <span className="text-blue-600 dark:text-blue-400 font-semibold underline underline-offset-2">Browse Files</span>
                        </p>
                      </div>
                    )}

                    <div className="flex items-center gap-2 flex-wrap justify-center">
                      {ACCEPTED_EXT.map((f) => (
                        <span key={f} className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 text-xs font-semibold">{f}</span>
                      ))}
                      <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">· Max {MAX_MB} MB</span>
                    </div>
                  </motion.div>
                )}

                {selectedFile && (
                  <motion.div
                    key="selected"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-6 flex gap-5 items-start"
                  >
                    <div className="w-20 h-20 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-600 flex-shrink-0 bg-slate-100 dark:bg-slate-700">
                      {preview && <img src={preview} alt="preview" className="w-full h-full object-cover" />}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-bold text-slate-800 dark:text-slate-100 truncate text-sm">{selectedFile.name}</p>
                          <p className="text-xs text-slate-400 mt-0.5 uppercase tracking-wide">{selectedFile.type.split("/")[1]}</p>
                        </div>
                        <button onClick={removeFile} className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors flex-shrink-0" aria-label="Remove file">
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-3 grid grid-cols-2 gap-2">
                        {[
                          { label: "Size",        value: fmtSize(selectedFile.size) },
                          { label: "Resolution",  value: imageDimensions ? `${imageDimensions.width}×${imageDimensions.height}` : "Loading…" },
                          { label: "Orientation", value: imageDimensions ? orientation(imageDimensions.width, imageDimensions.height) : "—" },
                          { label: "Status",      value: "Ready for AI" },
                        ].map(({ label, value }) => (
                          <div key={label} className="bg-slate-50 dark:bg-slate-700/60 rounded-lg px-3 py-2">
                            <p className="text-[10px] text-slate-400 uppercase tracking-wide">{label}</p>
                            <p className="text-xs font-bold text-slate-700 dark:text-slate-200 mt-0.5 truncate">{value}</p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-3 flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Ready for AI Analysis
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="flex items-start gap-3 px-4 py-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800/40"
                >
                  <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-red-700 dark:text-red-400">{error.title}</p>
                    <p className="text-xs text-red-500 mt-0.5">{error.detail}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              whileHover={selectedFile && !loading ? { scale: 1.01 } : {}}
              whileTap={selectedFile && !loading ? { scale: 0.99 } : {}}
              onClick={onAnalyze}
              disabled={!selectedFile || loading}
              className={`w-full py-4 rounded-xl font-semibold text-base transition-all flex items-center justify-center gap-2.5
                ${selectedFile && !loading
                  ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200 dark:shadow-blue-900/40"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed"
                }`}
            >
              {btn.icon}
              {btn.text}
            </motion.button>

            {!selectedFile && !loading && (
              <p className="text-center text-xs text-slate-400 dark:text-slate-500 -mt-1">
                Select an image above to enable analysis
              </p>
            )}
          </div>

          {/* Right: AI pipeline + tips */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm p-5">
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-4">AI Pipeline</p>
              <div className="space-y-3">
                {AI_STEPS.map(({ icon: Icon, label, desc }, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/40 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{label}</p>
                      <p className="text-xs text-slate-400 truncate">{desc}</p>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 ml-auto flex-shrink-0" />
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="bg-amber-50 dark:bg-amber-900/20 rounded-2xl border border-amber-100 dark:border-amber-800/40 p-5">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="w-4 h-4 text-amber-500" />
                <p className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-widest">Tips for best results</p>
              </div>
              <ul className="space-y-2">
                {TIPS.map((tip) => (
                  <li key={tip} className="flex items-start gap-2 text-xs text-amber-800 dark:text-amber-300">
                    <span className="text-amber-400 mt-0.5 flex-shrink-0">✔</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
