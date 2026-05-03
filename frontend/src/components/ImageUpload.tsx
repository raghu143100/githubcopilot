import { useState, ChangeEvent, FormEvent, DragEvent } from 'react';

interface ImageUploadProps {
  onSubmit: (file: File) => void;
  isSubmitting: boolean;
}

export default function ImageUpload({ onSubmit, isSubmitting }: ImageUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [dragActive, setDragActive] = useState(false);

  const handleFile = (selectedFile: File | null) => {
    setFile(selectedFile);

    if (selectedFile) {
      setPreviewUrl(URL.createObjectURL(selectedFile));
    } else {
      setPreviewUrl('');
    }
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0] ?? null;
    handleFile(selectedFile);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (file) {
      onSubmit(file);
    }
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragActive(false);
    const selectedFile = event.dataTransfer.files?.[0] ?? null;
    handleFile(selectedFile);
  };

  return (
    <form onSubmit={handleSubmit} className="upload-form">
      <div
        className={`dropzone ${dragActive ? 'dropzone--active' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <label htmlFor="image-upload" className="dropzone-label">
          <p>Drag and drop an image here</p>
          <p className="dropzone-hint">Or click to browse</p>
        </label>
        <input
          id="image-upload"
          name="image"
          type="file"
          accept="image/png,image/jpeg,image/jpg,image/gif,image/webp"
          onChange={handleFileChange}
          disabled={isSubmitting}
          className="sr-only"
        />
      </div>

      {previewUrl && (
        <div className="preview-card">
          <p className="preview-label">Image preview</p>
          <img src={previewUrl} alt="Selected preview" className="preview-image" />
        </div>
      )}

      <button type="submit" disabled={!file || isSubmitting} className="button button--primary">
        {isSubmitting ? 'Generating EPICs...' : 'Generate EPICs'}
      </button>
    </form>
  );
}
