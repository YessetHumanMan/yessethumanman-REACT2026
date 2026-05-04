import { Component } from 'react';

type ErrorTesterState = {
  hasError: boolean;
};

export class ErrorTester extends Component<object, ErrorTesterState> {
  state: ErrorTesterState = {
    hasError: false,
  };

  handleClick = () => {
    this.setState({
      hasError: true,
    });
  };

  render() {
    if (this.state.hasError) {
      throw new Error('Test error from the error button');
    }

    return (
      <button className="error-button" type="button" onClick={this.handleClick}>
        Test Error
      </button>
    );
  }
}
