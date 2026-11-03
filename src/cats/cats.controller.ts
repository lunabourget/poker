import { Controller, Get, Param, HttpCode, HttpStatus } from '@nestjs/common';

@Controller('cats')
export class CatsController {
    @Get()
    findAll() {
        return "This action returns all cats";
    }
    @Get(':name')
    @HttpCode(HttpStatus.OK)
    findOne(@Param('name') name: string) {
        return 'This cat is named ' + name;
    }
}