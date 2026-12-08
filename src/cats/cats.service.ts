import { Injectable } from '@nestjs/common';

@Injectable()
export class CatsService {
    cats : string[];
            
    constructor() {
        this.cats = ['Miss', 'Optimus', 'Kinder', 'Opale', ];
    }

    create(cat : string) {
        this.cats.push(cat);
    }

    findAll() {
        return this.cats;
    }

    getOne(name : string) {
        return "This cat is named : " + name;
    }
    
    getOneById(id : number) {
       // return this.cats.name;
    }
}
