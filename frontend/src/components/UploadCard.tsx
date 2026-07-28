type UploadCardProps = {
  onImageSelect: (file: File | null) => void;
  onError: (message: string) => void;
};

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/jpg",
  "image/webp",
];

function UploadCard({
  onImageSelect,
  onError,
}: UploadCardProps) {
  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) {
      onImageSelect(null);
      return;
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      onError("Only JPG, JPEG, PNG and WEBP images are allowed.");
      onImageSelect(null);
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      onError("Image size must be less than 5 MB.");
      onImageSelect(null);
      return;
    }

    onError("");
    onImageSelect(file);
  };

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
      />
    </div>
  );
}

export default UploadCard;