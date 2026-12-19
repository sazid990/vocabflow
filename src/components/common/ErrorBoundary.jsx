import React from 'react';
import { RotateCcw, Home, AlertOctagon } from 'lucide-react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('VocabFlow ErrorBoundary caught an unhandled render error:', error, errorInfo);
    this.setState({ errorInfo });
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    window.location.href = '/home';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex items-center justify-center p-4 lg:p-8 select-none">
          <div className="w-full max-w-lg p-6 lg:p-8 rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-xl text-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center mx-auto shadow-sm">
              <AlertOctagon className="w-8 h-8" />
            </div>

            <div className="space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#4B617A] dark:text-[#9CB3CC]">
                Anti-Regression Shield • ত্রুটি প্রতিরোধ
              </span>
              <h2 className="text-xl lg:text-2xl font-black text-[var(--text)] tracking-tight">
                Something Went Wrong
              </h2>
              <p className="text-xs lg:text-sm text-[var(--text-muted)] font-bengali leading-relaxed">
                অ্যাপ্লিকেশনটি এই পৃষ্ঠাটি লোড করার সময় একটি অপ্রত্যাশিত সমস্যার সম্মুখীন হয়েছে। আপনার পূর্বের অনুশীলনের তথ্য ও স্ট্রিক সুরক্ষিত রয়েছে।
              </p>
            </div>

            {/* Error Message Box */}
            {this.state.error && (
              <div className="p-3.5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)] text-left overflow-x-auto">
                <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider block mb-1">
                  Error Details:
                </span>
                <p className="text-xs font-mono text-rose-600 dark:text-rose-400 break-words">
                  {this.state.error?.message || String(this.state.error)}
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              <button
                type="button"
                onClick={this.handleReload}
                className="py-3 px-4 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-light)] text-white text-xs lg:text-sm font-bold flex items-center justify-center gap-2 shadow-xs transition-all touch-target cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reload Page</span>
              </button>

              <button
                type="button"
                onClick={this.handleGoHome}
                className="py-3 px-4 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--text)] hover:bg-[var(--surface)] text-xs lg:text-sm font-bold flex items-center justify-center gap-2 transition-all touch-target cursor-pointer"
              >
                <Home className="w-4 h-4" />
                <span>Return to Home</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
