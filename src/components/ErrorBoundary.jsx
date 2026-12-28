import React from "react";
import { Link } from "react-router-dom";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  handleReset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-5 text-center">
          <h1 className="text-3xl font-bold font-roboto text-dark-hard mb-3">
            Something went wrong
          </h1>
          <p className="text-dark-light max-w-md mb-6">
            An unexpected error occurred while rendering this page. You can try
            reloading or return to the homepage.
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-lg bg-primary text-white font-semibold hover:opacity-90 transition-opacity"
            >
              Reload page
            </button>
            <Link
              to="/"
              onClick={this.handleReset}
              className="px-5 py-2.5 rounded-lg border border-dark-soft text-dark-soft font-semibold hover:bg-dark-soft hover:text-white transition-colors"
            >
              Go Home
            </Link>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
