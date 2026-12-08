import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: string;

    @Column()
    email: string;

    @Column()
    emailVerified: boolean;

    @Column()
    candies: number = 1000; // attention à l'indigestion

}