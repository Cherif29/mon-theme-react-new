import React from 'react';
import { logger } from '../utils/logger';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        logger.error('Component Error:', { error, errorInfo });
    }

    render() {
        if (this.state.hasError) {
            return <h2>Une erreur s'est produite.</h2>;
        }

        return this.props.children;
    }
}

export default ErrorBoundary;