type Props = {
  onChange: (file: File | null) => void;
};

export default function UploadBox({ onChange }: Props) {
  return (
    <div className="upload-box">
      <h2>Upload Image</h2>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          if (e.target.files?.length) {
            onChange(e.target.files[0]);
          } else {
            onChange(null);
          }
        }}
      />
    </div>
  );
}