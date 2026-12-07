"use client";

import { Component, type ReactNode } from "react";

export class GlobeBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <div className="globe-fallback" />
    ) : (
      this.props.children
    );
  }
}
