import { Injectable } from '@nestjs/common';
import { Cards } from './cards.types';

@Injectable()
export class DeckService {
    deck: Cards[] = [];
    colors : string[] = ['HEARTS', 'SPADES', 'DIAMONDS', 'CLUBS']
    symbols : string[] = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'Jack', 'Queen', 'King', 'Ace']

    create(): Cards[] {
    const deck: Cards[] = [];
    let id : number = 0
    for (const color of this.colors) {
      let power : number = 1
      for (const symbol of this.symbols) {
        power = power + 1
        id = id + 1;
        deck.push({id, color, symbol, power});
      }
    }
    this.deck = deck;
    return deck;
    }

    showAll() {
        return this.deck;
    }

    getOneCardById(id : number) {
        return this.deck[id];
    }

    shuffleDeck(deck: Cards[]): Cards[] {
      const copy = [...deck];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    burn(): void {
        this.deck.shift();; 
    }
}