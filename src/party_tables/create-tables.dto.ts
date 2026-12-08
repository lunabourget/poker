import { IsNumber, IsString } from "class-validator";
import { Cards } from "../deck/cards.types";
import { User } from "../users/user";

export class CreateTablesDto {
    @IsNumber()
    id: number

    @IsString({always: true})
    name: string

    @IsNumber()
    nb_players: number = 2

    @IsNumber()
    nb_max_players: number = 10
}