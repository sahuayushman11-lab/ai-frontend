import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AccessibilityBar } from './components/AccessibilityBar';
import { ExecutionTimeline } from './components/ExecutionTimeline';
import { AccessibilityProvider } from './context/AccessibilityContext';
import { AuthProvider } from './context/AuthContext';
import App from './App';

function renderWithProviders(ui: React.ReactElement) {
  const client = new QueryClient();
  return render(
    <QueryClientProvider client={client}>
      <AuthProvider>
        <AccessibilityProvider>{ui}</AccessibilityProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

describe('JANSAHAYAK AI Frontend UI & Accessibility Tests', () => {
  it('renders cinematic LandingPage hero and all six assistance modules', () => {
    renderWithProviders(<App />);
    expect(screen.getByText(/Intelligence That Makes/i)).toBeInTheDocument();
    expect(screen.getByText(/Education Assistant/i)).toBeInTheDocument();
    expect(screen.getByText(/Civic Services Assistant/i)).toBeInTheDocument();
    expect(screen.getByText(/Farming Assistant/i)).toBeInTheDocument();
    expect(screen.getByText(/Healthcare Access Assistant/i)).toBeInTheDocument();
    expect(screen.getByText(/Accessibility Assistant/i)).toBeInTheDocument();
    expect(screen.getByText(/Disaster Response Assistant/i)).toBeInTheDocument();
  });

  it('toggles accessibility modes and multilingual selector in AccessibilityBar', () => {
    renderWithProviders(<AccessibilityBar />);
    const largeFontBtn = screen.getByRole('button', { name: /Large Font/i });
    const highContrastBtn = screen.getByRole('button', { name: /High Contrast/i });

    fireEvent.click(largeFontBtn);
    expect(largeFontBtn).toHaveAttribute('aria-pressed', 'true');
    expect(document.documentElement.classList.contains('a11y-large-font')).toBe(true);

    fireEvent.click(highContrastBtn);
    expect(highContrastBtn).toHaveAttribute('aria-pressed', 'true');
    expect(document.documentElement.classList.contains('a11y-high-contrast')).toBe(true);
  });

  it('renders real-time execution timeline statuses cleanly', () => {
    render(
      <ExecutionTimeline
        title="Real-Time Agent Execution Trace (SSE)"
        isStreaming={true}
        events={[
          {
            id: '1',
            session_id: 's1',
            step_number: 1,
            task_name: 'UNDERSTANDING REQUEST',
            tool_name: null,
            status: 'completed',
            observation: 'Classified as education',
            created_at: new Date().toISOString(),
          },
          {
            id: '2',
            session_id: 's1',
            step_number: 2,
            task_name: 'CALLING OFFICIAL SEARCH TOOL',
            tool_name: 'official_information_search',
            status: 'running',
            observation: 'Querying MP Scholarship Portal...',
            created_at: new Date().toISOString(),
          },
        ]}
      />
    );
    expect(screen.getByText('UNDERSTANDING REQUEST')).toBeInTheDocument();
    expect(screen.getByText('Completed')).toBeInTheDocument();
    expect(screen.getByText('Running')).toBeInTheDocument();
    expect(screen.getByText(/Live SSE/i)).toBeInTheDocument();
  });
});
