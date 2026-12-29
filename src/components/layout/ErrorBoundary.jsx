import React from 'react';
import { RotateCcw } from 'lucide-react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected error',
    };
  }

  componentDidCatch() {
    // Error captured for graceful recovery UI
  }

  handleRecover = () => {
    this.setState({ hasError: false, errorMessage: '' });
    if (typeof window !== 'undefined') {
      window.location.hash = '#tasks';
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#0B1120] p-6">
          <div className="max-w-sm w-full rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 text-center space-y-4 shadow-lg">
            <div className="text-4xl">⚠️</div>
            <h1 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Thora sa masla aa gaya!
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Aap ki progress mehfooz hai. Neeche button daba kar app dobara khol lein.
            </p>
            <button
              type="button"
              onClick={this.handleRecover}
              className="w-full min-h-11 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              App Reload Karen
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
