import { Cards } from "../deck/cards.types"
import { User } from "../users/user"

export type PartyTable = {
    id: number,
    name: string,
    nb_players:number,
    nb_max_players:number,
    players: Player[],
    deck: Cards[] ,
    board: Cards[],
    dealerIndex: number | null;


}

export type Player = User & {
    hand: Cards[];
};