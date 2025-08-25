import { Component, ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.log("ErrorBoundary caught an error:", error);
    console.log("Error info:", errorInfo);

    if (window.Sentry) {
      console.log("Attempting to send error to Sentry using withScope...");

      window.Sentry.withScope((scope) => {
        console.log("Inside withScope callback");
        Object.keys(errorInfo).forEach((key) => {
          scope.setExtra(key, errorInfo[key]);
          console.log(`Set extra: ${key}`, errorInfo[key]);
        });
        console.log("About to call captureException inside withScope");
        window.Sentry.captureException(error);
        console.log("Called captureException inside withScope");
      });

      // Uncomment the following lines to test the workaround mentioned in the issue:
      // console.log('About to call captureException outside withScope')
      // window.Sentry.captureException(new Error('error outside'))
      // console.log('Called captureException outside withScope')
    } else {
      console.log("Sentry not available on window");
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{ padding: "20px", border: "2px solid red", margin: "20px" }}
        >
          <h2>Something went wrong!</h2>
          <p>An error has been caught by the ErrorBoundary.</p>
          <details>
            <summary>Error details</summary>
            <pre>{this.state.error?.message}</pre>
            <pre>{this.state.error?.stack}</pre>
          </details>
          <p>Check the console for Sentry debugging information.</p>
          <button onClick={() => this.setState({ hasError: false })}>
            Reset Error Boundary
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
