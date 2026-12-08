import { IsNumber, IsString } from "class-validator";
import { Cards } from "../deck/cards.types";
import { User } from "../users/user";

export class CreateTablesDto {
    @IsNumber()
    id: number

    @IsString({always: true})
    name: string

    nb_players: number

    nb_max_players: number

    players: User[] = []

    deck: Cards[] = []
}