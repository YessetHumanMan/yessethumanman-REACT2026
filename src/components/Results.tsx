import { Component } from 'react';
import type { CharacterItem } from '../types';
import { CardList } from './CardList';
import { Spinner } from './Spinner';

type ResultsProps = {
  items: CharacterItem[];
  isLoading: boolean;
  errorMessage: string;
};

export class Results extends Component<ResultsProps> {
  render() {
    if (this.props.isLoading) {
      return (
        <div className="results-message">
          <Spinner />
          <p>Loading characters...</p>
        </div>
      );
    }

    if (this.props.errorMessage) {
      return <div className="error-message">{this.props.errorMessage}</div>;
    }

    if (this.props.items.length === 0) {
      return <div className="results-message">No items yet.</div>;
    }

    return <CardList items={this.props.items} />;
  }
}
