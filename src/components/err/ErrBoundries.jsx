import React from 'react';
import { Button, Result } from 'antd';
import { ErrorBoundary } from 'react-error-boundary';

function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div style={{ padding: 24 }}>
      <Result
        status="error"
        title="Something went wrong"
        subTitle={error?.message || 'An unexpected error occurred while loading the component.'}
        extra={[
          <Button key="retry" type="primary" onClick={resetErrorBoundary}>
            Retry
          </Button>,
          <Button key="reload" onClick={() => window.location.reload()}>
            Reload
          </Button>,
        ]}
      />
    </div>
  );
}

const ErrBoundaries = ({ children }) => {
  return (
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onReset={() => {
        // Reset logic: For example, reset any state or cache if needed
      }}
    >
      {children}
    </ErrorBoundary>
  );
};

export default ErrBoundaries;
