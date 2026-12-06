import React from "react";

// Keeps a single failing page from taking the whole app down with a blank screen.
class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = {hasError: false};
    }

    static getDerivedStateFromError() {
        return {hasError: true};
    }

    componentDidCatch(error, info) {
        console.error("Unhandled rendering error:", error, info);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="error-fallback">
                    <h1>Something went wrong</h1>
                    <p>Please reload the page.</p>
                </div>
            );
        }
        return this.props.children;
    }
}

export default ErrorBoundary;
