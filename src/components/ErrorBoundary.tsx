import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  {children: React.ReactNode},
  ErrorBoundaryState
> {
  constructor(props: {children: React.ReactNode}) {
    super(props);
    this.state = {hasError: false, message: ''};
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {hasError: true, message: error.message};
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#151614] p-6 text-center text-[#F5F0E6]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46B]">
            LAYALI Hospitality
          </p>
          <h1 className="font-display mt-3 text-3xl font-medium">
            An Unexpected Interruption Occurred
          </h1>
          <p className="mt-3 max-w-md text-sm text-[#D8C8A9]">
            Please reload the experience to continue exploring LAYALI.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 min-h-[44px] bg-[#C6A46B] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#151614]"
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
