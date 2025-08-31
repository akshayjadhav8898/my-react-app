import React from "react";

class ErrorBoundry extends React.Component {
  state = { hasError: false };

  // WHEN ERROR OCCURE IN WRAPPED COMPONE THISN METHOD WILL CALL AND IT WILL UPADTE THE HASERROR STATE AND RERENDER HAPPES
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  // WHEN THE ERROR OCCURES THIS FUN ALSO CALL AND IT IS USED FOR LOGIING PURPOSES
  componentDidCatch(error, info) {
    console.log(error, info);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default ErrorBoundry;
