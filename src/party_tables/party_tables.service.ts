import { Injectable, HttpCode, HttpStatus } from '@nestjs/common';
import { PartyTable } from './party_tables.type';
import { CreateTablesDto } from './create-tables.dto';
import { AuthenticationContext } from '@nestjs/authentication';
import {DeckService} from "../deck/deck.service";

@Injectable()
export class PartyTablesService {
    partyTable: PartyTable;
    partyTables: PartyTable[] = [];
    
    authenticationContext: AuthenticationContext;
    deckService: DeckService;
    constructor(authenticationContext: AuthenticationContext, deckService: DeckService) {
        this.authenticationContext = authenticationContext
        this.deckService = deckService
    }

    create(dto : CreateTablesDto) {
        this.partyTables.push({...dto, players: [], deck : this.deckService.create()});
    }

    findAll() {
        return this.partyTables;
    }

    getOneById(id: number): PartyTable | undefined {
        return this.partyTables.find(partyTable => partyTable.id === id);
    }

    findMine(): PartyTable[] {
        const { id } = this.authenticationContext.requireUser();
        return this.partyTables.filter(players => players.id === id);
    }

    getOneByName(name : string) {
       return this.partyTables.find(partyTable => partyTable.name === name);
    }

   join(id : number) {
        const partyTables = this.getOneById(id)
        if (!partyTables) {
          return HttpStatus.NO_CONTENT;
        }
        return HttpStatus.OK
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
        //this.partyTable.remove(partyTable)
        return(`The party table ${id} has been removed`)
    }
   
    
}
