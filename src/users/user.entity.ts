// //user.entity.ts
import { Entity, ManyToMany, OneToMany } from 'typeorm';
import { Photo } from '../photos/photo.entity';

@Entity()
export class User {

  @OneToMany(type => Photo, photo => photo.user)
  photos: Photo[];

   @ManyToMany(() => Cat)
   @JoinTable()
   //pets: Cat[]
}