import { Component } from 'react';
import type { CharacterItem } from '../types';
import { Card } from './Card';

type CardListProps = {
  items: CharacterItem[];
};

export class CardList extends Component<CardListProps> {
  render() {
    return (
      <div className="card-list">
        {this.props.items.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </div>
    );
  }
}
