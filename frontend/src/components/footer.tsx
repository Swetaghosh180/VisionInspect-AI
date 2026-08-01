import { Eye } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
              <Eye className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-slate-900 dark:text-white">
              VisionInspect <span className="text-blue-600">AI</span>
            </span>
          </div>

          <div className="flex items-center gap-6 text-sm text-slate-500 dark:text-slate-400">
            <a href="#home" className="hover:text-slate-800 dark:hover:text-white transition-colors">Home</a>
            <a href="#features" className="hover:text-slate-800 dark:hover:text-white transition-colors">Features</a>
            <a href="#technology" className="hover:text-slate-800 dark:hover:text-white transition-colors">Technology</a>
            <a href="#upload" className="hover:text-slate-800 dark:hover:text-white transition-colors">Try Now</a>
          </div>

          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} VisionInspect AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
