import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class AppErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Frontend rendering error:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen flex items-center justify-center bg-navy-950 px-4 text-slate-100">
          <section role="alert" className="max-w-lg rounded-2xl border border-rose-500/40 bg-slate-900 p-6 text-center">
            <h1 className="text-xl font-semibold">The page hit an error</h1>
            <p className="mt-2 text-sm text-slate-300">
              Refresh the page to try again. If this keeps happening, open the browser console and share the first red
              error message.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 rounded-xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-navy-950"
            >
              Refresh page
            </button>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}
