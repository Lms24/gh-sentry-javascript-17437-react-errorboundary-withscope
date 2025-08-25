# Sentry withScope Issue Reproduction

This is a minimal reproduction case for the Sentry JavaScript SDK issue where `window.Sentry.captureException` doesn't work inside `window.Sentry.withScope` when called from a React ErrorBoundary.

## Issue Description

When using `ErrorBoundary` in React with Sentry, calling `window.Sentry.captureException(error)` inside `window.Sentry.withScope(scope => {...})` doesn't send the error to Sentry. However, calling `captureException` outside of `withScope` works correctly.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open the app in your browser and open Developer Tools (F12) to see console logs

## Testing the Issue

1. Click the "Throw Error" button in the app
2. The ErrorBoundary will catch the error and attempt to send it to Sentry
3. Check the browser console for Sentry debugging logs
4. Notice that `captureException` inside `withScope` may not work as expected

## Files Structure

- `src/ErrorBoundary.tsx` - React ErrorBoundary component that demonstrates the issue
- `src/Example.tsx` - Component that throws an error when button is clicked
- `src/main.tsx` - Sentry initialization and global setup
- `src/App.tsx` - Main app component with instructions and error boundary usage

## Testing the Workaround

To test the workaround mentioned in the original issue, uncomment the following lines in `src/ErrorBoundary.tsx`:

```typescript
// console.log('About to call captureException outside withScope')
// window.Sentry.captureException(new Error('error outside'))
// console.log('Called captureException outside withScope')
```

This demonstrates that `captureException` works when called outside of `withScope`.

## Expected vs Actual Behavior

**Expected**: `captureException` inside `withScope` should send the error to Sentry with the additional context from `setExtra`.

**Actual**: `captureException` inside `withScope` doesn't send any request to Sentry, but calling it outside `withScope` works correctly.

## SDK Information

- **SDK**: @sentry/browser
- **Version**: Latest installed via npm
- **Framework**: React 19 + Vite

## Notes

- This reproduction uses a dummy Sentry DSN for testing purposes
- Sentry debug mode is enabled to show detailed console logs
- The ErrorBoundary includes comprehensive console logging to help debug the issue
