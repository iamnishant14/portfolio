"use client"

import { Component, ReactNode } from 'react'
import { FaExclamationTriangle } from 'react-icons/fa'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  error: Error | null
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, error: null }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  private handleRetry = () => {
    this.setState({ hasError: false, error: null })
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="mx-auto flex min-h-[70vh] max-w-page flex-col items-start justify-center px-5 md:px-8">
          <div className="flex items-center gap-3 rounded-lg border border-alert/30 bg-alert/5 px-4 py-3 text-sm text-alert">
            <FaExclamationTriangle aria-hidden className="h-5 w-5 shrink-0" />
            <span>Something went wrong. Please refresh the page.</span>
          </div>
          <h1 className="mt-6 font-display text-4xl font-semibold md:text-6xl">Something went wrong</h1>
          <p className="mt-4 max-w-xl text-muted">
            {this.state.error?.message || 'An unexpected error occurred.'}
          </p>
          <button onClick={this.handleRetry} className="btn-primary mt-8">
            Reload page
          </button>
        </section>
      )
    }

    return this.props.children
  }
}
