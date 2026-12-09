import { Injectable, HttpCode, HttpStatus, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { PartyTable, Player } from './party_tables.type';
import { CreateTablesDto } from './create-tables.dto';
import { AuthenticationContext } from '@nestjs/authentication';
import {DeckService} from "../deck/deck.service";
import { Cards } from '../deck/cards.types';
import type { User } from '../users/user.js';

@Injectable()
export class PartyTablesService {
    partyTable: PartyTable;
    partyTables: PartyTable[] = [];
    
    authenticationContext: AuthenticationContext<User>;
    deckService: DeckService;
    constructor(authenticationContext: AuthenticationContext<User>, deckService: DeckService) {
        this.authenticationContext = authenticationContext
        this.deckService = deckService
    }

    create(dto : CreateTablesDto) {
        this.partyTables.push(
            {...dto, players: [], 
            deck : this.deckService.create(), 
            board: [],
            dealerIndex: null}
        );
    }

    findAll() {
        return this.partyTables;
    }

    getOneById(id: number): PartyTable | undefined {
        return this.partyTables.find(partyTable => partyTable.id === id);
    }

    findMine(): PartyTable[] {
        const { id } = this.authenticationContext.requireUser();
        return this.partyTables.filter((table) =>
            table.players.some((player) => player.id === id),
        );
    }

    getOneByName(name : string) {
       return this.partyTables.find(partyTable => partyTable.name === name);
    }

   join(id: number): Player {
    const table = this.getOneById(id);

    if (!table) {
        throw new NotFoundException(`Table ${id} introuvable.`);
    }

    const user = this.authenticationContext.requireUser();

    if (table.players.some((player) => player.id === user.id)) {
        throw new ConflictException('Vous avez déjà rejoint cette table.');
    }

    if (table.players.length >= table.nb_max_players) {
        throw new ConflictException('Cette table est complète.');
    }

    const player: Player = { ...user, hand: [] };
    table.players.push(player);
    table.nb_players = table.players.length;

    return player;
    }

    leave() {
        return HttpStatus.OK
    }

    update(id: number, attr:Partial<PartyTable>) {
        const partyTables = this.getOneById(id)
        if (!partyTables) {
          return HttpStatus.NO_CONTENT;
        }
        Object.assign(partyTables, attr)
    }

    remove(id: number) {
        const partyTables = this.getOneById(id)
        if (!partyTables) {
            return HttpStatus.NO_CONTENT;
        }
        this.partyTables = this.partyTables.filter((partyTable) => partyTable.id !== id);
        return(`The party table ${id} has been removed`)
    }
   
    // distribuer 2 cartes à chaque joueur
    dealCards(deck: Cards[], players: Player[], cardsPerPlayer = 2): void {
        if (!Number.isInteger(cardsPerPlayer) || cardsPerPlayer < 0) {
            throw new RangeError('Le nombre de cartes par joueur doit être un entier positif ou nul.');
        }

        const totalNeeded = players.length * cardsPerPlayer;
        if (deck.length < totalNeeded) {
            throw new Error('Pas assez de cartes dans le paquet pour distribuer.');
        }

        for (let round = 0; round < cardsPerPlayer; round++) {
            for (const player of players) {
                const card = deck.pop();
                if (card === undefined) {
                    throw new Error('Pas assez de cartes dans le paquet pour distribuer.');
                }
                player.hand.push(card);
            }
        }
    }

    showBoard(id: number): Cards[] {
        const table = this.getOneById(id);
        if (!table) {
            throw new NotFoundException(`Table ${id} introuvable.`);
        }
        return table.board;
    }
     
    // Ajouter le turn ou la river au board
    addCardBoard(id: number): Cards[] {
        const table = this.getOneById(id);
        if (!table) {
            throw new NotFoundException(`Table ${id} introuvable.`);
        }

        if (table.board.length < 3 || table.board.length >= 5) {
            throw new BadRequestException('Le board doit contenir 3 ou 4 cartes pour ajouter une carte.');
        }

        const card = table.deck.pop();
        if (card === undefined) {
            throw new BadRequestException('La pioche est vide.');
        }
        table.board.push(card);
        return table.board;
    }

    // Ajouter le flop (les trois premières cartes communes)
    addFlopBoard(id: number): Cards[] {
        const table = this.getOneById(id);
        if (!table) {
            throw new NotFoundException(`Table ${id} introuvable.`);
        }

        if (table.board.length !== 0) {
            throw new BadRequestException('Le flop ne peut être distribué que sur un board vide.');
        }

        if (table.deck.length < 3) {
            throw new BadRequestException('Il faut au moins trois cartes dans la pioche pour distribuer le flop.');
        }

        for (let i = 0; i < 3; i++) {
            const card = table.deck.pop();
            if (card === undefined) {
                throw new BadRequestException('La pioche ne contient pas assez de cartes.');
            }
            table.board.push(card);
        }

        return table.board;
    }

    // ordre big small blind & dealer
    startNextHand(id: number): {
    dealer: Player;
    smallBlind: Player;
    bigBlind: Player;
    } {
    const table = this.getOneById(id);

    if (!table) {
        throw new NotFoundException(`Table ${id} introuvable.`);
    }

    const count = table.players.length;

    if (count < 2) {
        throw new BadRequestException('Il faut au moins deux joueurs.');
    }

    const dealerIndex =
        table.dealerIndex === null ? 0 : (table.dealerIndex + 1) % count;

    table.dealerIndex = dealerIndex;

    const smallBlindIndex =
        count === 2 ? dealerIndex : (dealerIndex + 1) % count;
    const bigBlindIndex =
        (dealerIndex + (count === 2 ? 1 : 2)) % count;

    return {
        dealer: table.players[dealerIndex],
        smallBlind: table.players[smallBlindIndex],
        bigBlind: table.players[bigBlindIndex],
    };
    }

    startGame(id: number): {
        dealer: Player;
        smallBlind: Player;
        bigBlind: Player;
        players: Player[];
    } {
        const table = this.getOneById(id);

        if (!table) {
            throw new NotFoundException(`Table ${id} introuvable.`);
        }

        if (table.players.length < 2) {
            throw new BadRequestException('Il faut au moins deux joueurs.');
        }

        table.deck = this.deckService.shuffleDeck(this.deckService.create());
        table.board = [];
        for (const player of table.players) {
            player.hand = [];
        }
        this.dealCards(table.deck, table.players, 2);

        const positions = this.startNextHand(id);
        return { ...positions, players: table.players };
    }

    // associer automatiquement le coût des blindes en fonction du nb de joueur encore en jeu (10,20 par défaut x2 après chaque joueur éliminé)

 

    // se coucher
    

    // check

    // augmenter la mise

    // suivre

    
    
}
