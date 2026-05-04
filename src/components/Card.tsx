import { Component } from 'react';
import type { CharacterItem } from '../types';

type CardProps = {
  item: CharacterItem;
};

export class Card extends Component<CardProps> {
  render() {
    return (
      <article className="result-card">
        <h3>{this.props.item.name}</h3>
        <p>{this.props.item.description}</p>
      </article>
    );
  }
}
