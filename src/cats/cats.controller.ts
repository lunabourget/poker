import { Controller, Get, Param, HttpCode, HttpStatus, Dependencies, Post, Body } from '@nestjs/common';
import { CatsService } from './cats.service';

@Controller('cats')
@Dependencies(CatsService)
export class CatsController {
    catsService:CatsService;

    constructor(catsService : CatsService) {
        this.catsService = catsService;
    }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body('name') cat : string) {
        return this.catsService.create(cat)
    }

    @Get()
    findAll() {
        return this.catsService.cats;
    }

    @Get(':name')
    @HttpCode(HttpStatus.OK)
    findOne(@Param('name') name: string) {
        return this.catsService.getOne(name);
    }


    @Get(':position')
    @HttpCode(HttpStatus.OK)
    findOneByPosition(@Param('id') id: number) {
        return this.catsService.getOneById(id);
    }

}