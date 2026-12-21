import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || 'Unexpected error' };
  }

  componentDidCatch(error: Error) {
    console.error('ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#f1ede6] px-6 py-16 text-[#292925]">
          <div className="max-w-md w-full border border-[#292925]/15 bg-[#f7f4ee] p-8">
            <h1 className="font-display text-3xl text-[#4c5343] mb-3">Alma &amp; Sal</h1>
            <p className="text-sm text-[#6b6860] mb-6 leading-relaxed">
              Ocorreu um erro inesperado ao apresentar esta página. Recarregue para continuar.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 text-sm font-medium bg-[#4c5343] text-[#f7f4ee] hover:bg-[#343b2d] transition-colors cursor-pointer"
            >
              Recarregar página
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
