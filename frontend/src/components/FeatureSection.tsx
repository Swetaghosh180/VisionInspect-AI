import { motion } from "framer-motion";
import { ScanSearch, FileText, Sparkles, Brain } from "lucide-react";

const features = [
  {
    icon: ScanSearch,
    title: "Object Detection",
    description: "YOLOv8 identifies and localizes objects in your image with high accuracy and confidence scores.",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
  },
  {
    icon: FileText,
    title: "Text Extraction",
    description: "EasyOCR reads and extracts all text from images, supporting multiple languages and fonts.",
    color: "text-cyan-600",
    bg: "bg-cyan-50",
    border: "border-cyan-100",
  },
  {
    icon: Sparkles,
    title: "AI Captioning",
    description: "BLIP generates natural language descriptions of your image content automatically.",
    color: "text-violet-600",
    bg: "bg-violet-50",
    border: "border-violet-100",
  },
  {
    icon: Brain,
    title: "AI Summary",
    description: "Intelligent summarization combines all analysis results into a coherent scene description.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
  },
];

export default function FeatureSection() {
  return (
    <section id="features" className="py-24 bg-[#F8FAFC] dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400 text-xs font-semibold mb-4 border border-blue-100 dark:border-blue-800/60">
            Capabilities
          </span>
          <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Everything you need to understand images
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg max-w-xl mx-auto">
            Four powerful AI models working together to give you complete image intelligence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, title, description, color, bg, border }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className={`bg-white dark:bg-slate-800 rounded-2xl border ${border} dark:border-slate-700 p-6 shadow-sm transition-shadow hover:shadow-md`}
            >
              <div className={`w-11 h-11 rounded-xl ${bg} flex items-center justify-center mb-4`}>
                <Icon className={`w-5 h-5 ${color}`} />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-2">{title}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
