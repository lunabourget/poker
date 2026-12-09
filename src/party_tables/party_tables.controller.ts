import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Patch, Post, UsePipes } from '@nestjs/common';
import { PartyTablesService } from './party_tables.service';
import { DeckService } from '../deck/deck.service';
import { CreateTablesDto } from './create-tables.dto';
import { Cards } from '../deck/cards.types';

@Controller('party-tables')
export class PartyTablesController {
    partyTablesService: PartyTablesService;
    deckService : DeckService;
    createTableDto : CreateTablesDto;

    constructor(partyTablesService : PartyTablesService, deckService : DeckService, createTableDto : CreateTablesDto) {
        this.partyTablesService = partyTablesService;
        this.deckService = deckService;
        this.createTableDto = createTableDto;
    }
    // create party_tables
    // @Body to modify later 
    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() createTableDto: CreateTablesDto) {
        return this.partyTablesService.create(createTableDto)
    }

    // see all party_tables
    @Get()
    findAll() {
        return this.partyTablesService.findAll();
    }

    // join party_tables
    @Get('join')
    @HttpCode(HttpStatus.OK)
    joinPartyTable(@Param('id') id: number) {
        return this.partyTablesService.join(id);
    }

    // leave party_tables
    @Get('leave')
    @HttpCode(HttpStatus.OK)
    leavePartyTable() {
        return this.partyTablesService.leave();
    }

    // party started add deck
    @Get('deck')
    showDeck(deck : DeckService) {
        return this.deckService.showAll();
    }

    // found 1 party_tables by id
    @Get(':id')
    @HttpCode(HttpStatus.OK)
    findOneById(@Param('id', ParseIntPipe) id: number) {
        return this.partyTablesService.getOneById(id);
    }

    // found 1 party_tables by name
    @Get(':name')
    @HttpCode(HttpStatus.OK)
    findOneByName(@Param('name') name: string) {
        return this.partyTablesService.getOneByName(name);
    }

    // update party_tables
    @Patch('/:id')
    @HttpCode(HttpStatus.OK)
    updatePartyTable(
        @Param('id') id:string,
        @Body() party_table : CreateTablesDto) {
            return this.partyTablesService.update(parseInt(id), party_table)
        }

    // delete party_tables
    @Delete('/:id')
    @HttpCode(HttpStatus.OK)
    removePartyTable(@Param('id') id:string) {
        return this.partyTablesService.remove(parseInt(id))
    }

    // shuffle deck
    shuffle(@Param('deck') deck:Cards[]) {
        return this.deckService.shuffleDeck(deck)
    }

    // distribuer 2 cartes à chaque joueur

    // poser 1 carte sur le terrain

    // donner la grosse blinde à un joueur

    // donner la petite blinde à un joueur

    // faire passer une blinde d'un joueur à un autre

    // se coucher

    // check

    // augmenter la mise

    // suivre

    
}
