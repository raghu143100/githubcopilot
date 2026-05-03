import { useState } from 'react';
import ImageUpload from '../components/ImageUpload';
import ResultsDisplay from '../components/ResultsDisplay';
import { generateEpics } from '../services/apiService';
import type { GenerateEpicsResponse } from '../types/api';

function Home() {
  const [results, setResults] = useState<GenerateEpicsResponse>({ epics: [] });
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleImageSubmit = async (file: File) => {
    setError(null);
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('image', file);
      const response = await generateEpics(formData);
      setResults(response);
    } catch (err) {
      setError((err as Error).message || 'Unable to generate EPICs.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="app-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">Phase 5 | Refinement & Deployment</p>
          <h1>GROQ Image-to-EPICs Converter</h1>
          <p className="page-description">
            Upload a screenshot, wireframe, or user-flow image and generate structured EPICs, user stories, and acceptance criteria with a polished production-ready experience.
          </p>
        </div>
      </header>

      <div className="page-grid">
        <section className="panel panel--primary">
          <div className="panel-header">
            <h2>Upload Image</h2>
            <p className="panel-subtitle">Supported formats: PNG, JPEG, GIF, WEBP. Max size: 8MB.</p>
          </div>
          <ImageUpload onSubmit={handleImageSubmit} isSubmitting={isSubmitting} />
        </section>

        <section className="panel panel--secondary">
          <div className="panel-header">
            <h2>Generated Results</h2>
            <p className="panel-subtitle">Review the generated EPICs, export JSON, and keep the product backlog aligned.</p>
          </div>
          {error && <div className="alert alert--error">{error}</div>}
          <ResultsDisplay results={results} />
        </section>
      </div>
    </main>
  );
}

export default Home;
