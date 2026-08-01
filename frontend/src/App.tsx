import { useState } from "react";
import Home from "./pages/Home";
import { uploadImage } from "./services/api";

export default function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    try {
      setLoading(true);
      setError("");

      const response = await uploadImage(selectedFile);

      setResult(response);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Home
      selectedFile={selectedFile}
      setSelectedFile={setSelectedFile}
      loading={loading}
      result={result}
      error={error}
      onAnalyze={handleAnalyze}
    />
  );
}