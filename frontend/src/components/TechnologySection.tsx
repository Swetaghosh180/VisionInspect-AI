import { motion } from "framer-motion";

const techs = [
  { name: "YOLOv8", role: "Object Detection", color: "from-blue-500 to-blue-600" },
  { name: "BLIP", role: "Image Captioning", color: "from-violet-500 to-violet-600" },
  { name: "EasyOCR", role: "Text Extraction", color: "from-cyan-500 to-cyan-600" },
  { name: "FastAPI", role: "Backend API", color: "from-emerald-500 to-emerald-600" },
  { name: "React 19", role: "Frontend UI", color: "from-sky-500 to-sky-600" },
  { name: "ReportLab", role: "PDF Generation", color: "from-rose-500 to-rose-600" },
];

export default function TechnologySection() {
  return (
    <section id="technology" className="py-24 bg-white dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-semibold mb-4">
            Tech Stack
          </span>
          <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Powered by state-of-the-art AI
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg max-w-xl mx-auto">
            Industry-leading models and frameworks working in harmony.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {techs.map(({ name, role, color }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -3 }}
              className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-700 hover:border-slate-200 dark:hover:border-slate-600 hover:shadow-sm transition-all"
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-sm`}>
                <span className="text-white text-xs font-bold">{name[0]}</span>
              </div>
              <div className="text-center">
                <p className="font-bold text-slate-800 dark:text-slate-100 text-sm">{name}</p>
                <p className="text-xs text-slate-400 mt-0.5">{role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
