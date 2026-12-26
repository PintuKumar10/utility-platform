import { Component, ReactNode } from 'react';

export class ToolErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) return (
      <div className="p-6 rounded-lg bg-red-50 dark:bg-red-950/30" role="alert">
        <h3 className="font-semibold">Something went wrong</h3>
        <p className="text-sm mt-1 break-words">{this.state.error.message}</p>
        <button onClick={() => this.setState({ error: null })} className="mt-3 px-3 py-1 bg-red-600 text-white rounded text-sm focus-visible:ring-2 ring-red-400">Try again</button>
      </div>
    );
    return this.props.children;
  }
}
