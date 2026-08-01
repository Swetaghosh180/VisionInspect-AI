import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import UploadCard from "../components/UploadCard";
import ImagePreview from "../components/ImagePreview";
import ObjectDetectionCard from "../components/ObjectDetectionCard";
import OCRCard from "../components/OCRCard";
import CaptionCard from "../components/CaptionCard";
import SummaryCard from "../components/SummaryCard";
import StatisticsCard from "../components/StatisticsCard";
import PDFDownloadCard from "../components/PDFDownloadCard";
import LoadingOverlay from "../components/LoadingOverlay";
import FeatureSection from "../components/FeatureSection";
import TechnologySection from "../components/TechnologySection";
import Footer from "../components/Footer";
import Toast from "../components/Toast";

import { uploadImage, downloadReport } from "../services/api";
import type { AnalysisResult } from "../types";

function getImageDimensions(
  file: File
): Promise<{ width: number; height: number }> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);

    const img = new Image();

    img.onload = () => {
      resolve({
        width: img.naturalWidth,
        height: img.naturalHeight,
      });

      URL.revokeObjectURL(url);
    };

    img.onerror = () => {
      resolve({
        width: 0,
        height: 0,
      });

      URL.revokeObjectURL(url);
    };

    img.src = url;
  });
}

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [preview, setPreview] = useState("");

  const [loading, setLoading] = useState(false);

  const [result, setResult] = useState<AnalysisResult | null>(null);

  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const handleFileSelect = useCallback((file: File | null) => {
    setSelectedFile(file);

    setPreview(file ? URL.createObjectURL(file) : "");

    setResult(null);
  }, []);

  const handleAnalyze = async () => {
    if (!selectedFile) {
      setToast({
        message: "Please select an image first.",
        type: "error",
      });

      return;
    }

    try {
      setLoading(true);

      const startTime = Date.now();

      const [data, dimensions] = await Promise.all([
        uploadImage(selectedFile) as Promise<AnalysisResult>,
        getImageDimensions(selectedFile),
      ]);

      const processingTime = Date.now() - startTime;

      setResult({
        ...data,

        processingTime,

        imageWidth: dimensions.width,

        imageHeight: dimensions.height,

        imageSize: selectedFile.size,
      });

      setToast({
        message: "Image analyzed successfully!",
        type: "success",
      });

      setTimeout(() => {
        document
          .getElementById("results")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    } catch (error) {
      console.error(error);

      setToast({
        message:
          error instanceof Error
            ? error.message
            : "Unexpected error occurred.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);

    setPreview("");

    setResult(null);

    setTimeout(() => {
      document
        .getElementById("upload")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-900 transition-colors duration-300">
      <Navbar />

      <Hero />

      <FeatureSection />

      <TechnologySection />

      {/* Upload */}

      <UploadCard
        selectedFile={selectedFile}
        onFileSelect={handleFileSelect}
        onAnalyze={handleAnalyze}
        loading={loading}
      />

      {/* Results */}

      <AnimatePresence>
        {result && (
          <motion.section
            id="results"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-7xl mx-auto px-4 sm:px-6 pb-20"
          >
            {/* Success Banner */}

            <div className="mb-8 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700 p-4">
              <h2 className="font-bold text-emerald-700 dark:text-emerald-400">
                Analysis Completed Successfully
              </h2>

              <p className="text-sm text-emerald-600 dark:text-emerald-300 mt-1">
                {result.filename}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left */}

              <div className="space-y-6">
                <ImagePreview
                  preview={preview}
                  filename={result.filename}
                  objects={result.objects}
                  imageWidth={result.imageWidth}
                  imageHeight={result.imageHeight}
                  imageSize={result.imageSize}
                />

                <StatisticsCard result={result} />

                <PDFDownloadCard
                  onDownload={() =>
                    downloadReport(result.report)
                  }
                />
              </div>

              {/* Right */}

              <div className="lg:col-span-2 space-y-6">
                <ObjectDetectionCard
                  objects={result.objects}
                />

                <OCRCard
                  lines={result.text}
                />

                <CaptionCard
                  caption={result.caption}
                />

                <SummaryCard
                  summary={result.summary}
                />
              </div>
            </div>

            <div className="mt-10 flex justify-center">
              <button
                onClick={handleReset}
                className="px-6 py-3 rounded-xl bg-slate-900 text-white hover:bg-slate-700 transition"
              >
                Analyze Another Image
              </button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <Footer />

      <LoadingOverlay visible={loading} />

      <Toast
        visible={!!toast}
        message={toast?.message ?? ""}
        type={toast?.type ?? "success"}
        onClose={() => setToast(null)}
      />
    </div>
  );
}