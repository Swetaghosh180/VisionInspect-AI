const API_URL = "http://127.0.0.1:8000";

export async function uploadImage(file: File) {
  const formData = new FormData();

  formData.append("file", file);

  const response = await fetch(`${API_URL}/upload`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json();

    throw new Error(
      error.detail || "Image analysis failed."
    );
  }

  return response.json();
}

export function downloadReport(pdfFilename: string) {
  window.open(`${API_URL}/download/${pdfFilename}`, "_blank");
}