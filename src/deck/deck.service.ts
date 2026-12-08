import { Injectable } from '@nestjs/common';
import { Cards } from './cards.types';

@Injectable()
export class DeckService {
    deck: Cards[] = [];
    id : number = 0
    colors : string[] = ['HEARTS', 'SPADES', 'DIAMONDS', 'CLUBS']
    symbols : string[] = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'Jack', 'Queen', 'King', 'Ace']
    powers : number[] = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]

    create(): Cards[] {
    //not sure about the power loop
    for (const color of this.colors) {
      for (const symbol of this.symbols) {
        for (const power of this.powers) {
            const id = this.id + 1;
            this.deck.push({id, color, symbol, power});
        }
      }
    }
    return this.deck;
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
}