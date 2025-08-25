import ErrorBoundary from "./ErrorBoundary";
import { Example } from "./Example";
import "./App.css";

function App() {
  return (
    <>
      <div style={{ padding: "20px" }}>
        <h1>Sentry withScope Issue Reproduction</h1>
        <p>
          This app reproduces the issue where{" "}
          <code>window.Sentry.captureException</code>
          doesn't work inside <code>window.Sentry.withScope</code> in an
          ErrorBoundary.
        </p>

        <div
          style={{
            // backgroundColor: "#f5f5f5",
            padding: "15px",
            borderRadius: "5px",
            marginBottom: "20px",
          }}
        >
          <h3>Instructions:</h3>
          <ol>
            <li>Open browser developer tools (F12) to see console logs</li>
            <li>Click "Throw Error" button below</li>
            <li>Check the console - you should see Sentry debugging logs</li>
            <li>
              Notice that captureException inside withScope may not send the
              error to Sentry
            </li>
          </ol>
        </div>

        <ErrorBoundary>
          <Example />
        </ErrorBoundary>

        <div style={{ marginTop: "40px", fontSize: "14px", color: "#666" }}>
          <h4>Issue Details:</h4>
          <p>
            The ErrorBoundary calls{" "}
            <code>window.Sentry.captureException(error)</code> inside
            <code>window.Sentry.withScope()</code> but this doesn't work as
            expected. However, if you call <code>captureException</code> outside
            of <code>withScope</code>, it works properly.
          </p>
          <p>
            To test the workaround, uncomment the lines at the bottom of the
            <code>componentDidCatch</code> method in{" "}
            <code>ErrorBoundary.tsx</code>.
          </p>
        </div>
      </div>
    </>
  );
}

export default App;
