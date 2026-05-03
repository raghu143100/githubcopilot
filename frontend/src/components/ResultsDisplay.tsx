import { useEffect, useMemo, useState } from 'react';
import type { GenerateEpicsResponse } from '../types/api';

interface ResultsDisplayProps {
  results: GenerateEpicsResponse;
}

export default function ResultsDisplay({ results }: ResultsDisplayProps) {
  const [expandedEpic, setExpandedEpic] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<string>('');

  useEffect(() => {
    if (results.epics.length > 0) {
      setExpandedEpic(results.epics[0].id);
    } else {
      setExpandedEpic(null);
    }
  }, [results]);

  const stats = useMemo(() => {
    const epicCount = results.epics.length;
    const storyCount = results.epics.reduce((sum, epic) => sum + epic.userStories.length, 0);
    const criteriaCount = results.epics.reduce(
      (sum, epic) => sum + epic.userStories.reduce((inner, story) => inner + story.acceptanceCriteria.length, 0),
      0
    );

    return { epicCount, storyCount, criteriaCount };
  }, [results]);

  const jsonText = useMemo(() => JSON.stringify(results, null, 2), [results]);

  const handleToggle = (epicId: string) => {
    setExpandedEpic((current) => (current === epicId ? null : epicId));
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(jsonText);
      setCopyStatus('Copied!');
      window.setTimeout(() => setCopyStatus(''), 2000);
    } catch {
      setCopyStatus('Copy failed');
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([jsonText], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'epics.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  if (results.epics.length === 0) {
    return (
      <div className="empty-state-card">
        <p className="empty-state-title">No EPICs generated yet.</p>
        <p className="empty-state-copy">Upload an image and generate EPICs to view them here.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="summary-grid">
        <div className="summary-card">
          <p className="summary-label">EPICs</p>
          <p className="summary-value">{stats.epicCount}</p>
        </div>
        <div className="summary-card">
          <p className="summary-label">User Stories</p>
          <p className="summary-value">{stats.storyCount}</p>
        </div>
        <div className="summary-card">
          <p className="summary-label">Acceptance Criteria</p>
          <p className="summary-value">{stats.criteriaCount}</p>
        </div>
      </div>

      <div className="actions-row">
        <button onClick={handleCopyJson} className="button button--secondary">
          Copy JSON
        </button>
        <button onClick={handleDownloadJson} className="button button--primary">
          Download JSON
        </button>
        {copyStatus && <span className="copy-status">{copyStatus}</span>}
      </div>

      <div className="epic-list">
        {results.epics.map((epic) => {
          const isOpen = expandedEpic === epic.id;
          return (
            <article key={epic.id} className="epic-card">
              <button type="button" className="epic-toggle" onClick={() => handleToggle(epic.id)}>
                <div>
                  <p className="epic-meta">{epic.id}</p>
                  <h3 className="epic-title">{epic.title}</h3>
                </div>
                <span className="epic-toggle-icon">{isOpen ? '−' : '+'}</span>
              </button>
              {isOpen && (
                <div className="epic-body">
                  <p className="epic-description">{epic.description}</p>
                  {epic.userStories.map((story) => (
                    <div key={story.id} className="story-card">
                      <div className="story-header">
                        <p className="story-meta">{story.id}</p>
                        <h4>{story.title}</h4>
                      </div>
                      <p className="story-description">{story.description}</p>
                      <ul className="criteria-list">
                        {story.acceptanceCriteria.map((criteria) => (
                          <li key={criteria.id} className="criteria-item">
                            <span className="criteria-id">{criteria.id}</span>
                            <span>{criteria.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
