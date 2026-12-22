import { Component, type ReactNode } from 'react';
import { ErrorMessage } from './Feedback';

export class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return <ErrorMessage message="Something went wrong." onRetry={() => window.location.reload()} />;
  }
}
