import { useEffect, useState } from "react";

export const Example = () => {
  const [shouldThrow, setShouldThrow] = useState(false);

  useEffect(() => {
    if (shouldThrow) {
      // This is the error that will be caught by the ErrorBoundary
      throw new Error("this is the error");
    }
  }, [shouldThrow]);

  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", margin: "20px" }}>
      <h3>Example Component</h3>
      <p>
        This component can throw an error that will be caught by the
        ErrorBoundary.
      </p>
      <button
        onClick={() => setShouldThrow(true)}
        style={{
          padding: "10px 20px",
          backgroundColor: "#ff4444",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Throw Error
      </button>
      <p style={{ fontSize: "14px", color: "#666", marginTop: "10px" }}>
        Click the button to trigger an error that will test the Sentry withScope
        issue.
      </p>
    </div>
  );
};
