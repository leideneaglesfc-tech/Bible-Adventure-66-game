import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('App ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#0e1117] px-6 text-center text-[#f5f0e6]">
          <div className="max-w-md rounded-xl border border-[#d4a853]/35 bg-[#151a24] p-6">
            <h1 className="font-display text-2xl font-semibold text-[#d4a853]">
              Something went wrong
            </h1>
            <p className="mt-2 text-sm text-[#b5ae9e]">
              Your local progress is safely stored. Reload the page to continue your journey.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 cursor-pointer rounded-md bg-[#d4a853] px-5 py-2 text-xs font-semibold text-[#0e1117] hover:bg-[#e2bc6f]"
            >
              Reload App
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
