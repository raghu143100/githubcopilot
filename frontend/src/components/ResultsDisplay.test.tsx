import { render, screen } from '@testing-library/react';
import ResultsDisplay from './ResultsDisplay';

describe('ResultsDisplay component', () => {
  it('shows a placeholder when no epics are present', () => {
    render(<ResultsDisplay results={{ epics: [] }} />);
    expect(screen.getByText(/no epics generated yet/i)).toBeInTheDocument();
  });

  it('renders epic and user story data correctly', () => {
    const results = {
      epics: [
        {
          id: 'EPIC-001',
          title: 'Example Epic',
          description: 'Epic description',
          userStories: [
            {
              id: 'US-001',
              title: 'Example Story',
              description: 'As a user, I want to test the flow.',
              acceptanceCriteria: [
                { id: 'AC-001.1', text: 'Criteria 1' }
              ]
            }
          ]
        }
      ]
    };

    render(<ResultsDisplay results={results} />);

    expect(screen.getByText('Example Epic')).toBeInTheDocument();
    expect(screen.getByText('Example Story')).toBeInTheDocument();
    expect(screen.getByText('Criteria 1')).toBeInTheDocument();
  });
});
