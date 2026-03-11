import React from "react";

export default class ErrorBoundary extends React.Component<{ children: React.ReactNode }> {
   state = { hasError: false };
   static getDerivedStateFromError() {
      return { hasError: true };
   }
   render() {
      return this.state.hasError ? (
         <p>algo deu errado </p>
      ) : (
         (this.props.children as React.ReactNode)
      );
   }
}
