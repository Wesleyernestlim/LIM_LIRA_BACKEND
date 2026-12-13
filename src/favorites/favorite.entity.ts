// src/favorites/favorite.entity.ts
import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  ManyToOne, JoinColumn, Unique
} from 'typeorm';
import { User } from '../users/user.entity';
import { Property } from '../properties/property.entity';

@Entity('favorites')
@Unique(['user_id', 'property_id'])
export class Favorite {
  @PrimaryGeneratedColumn()
  fav_id: number;

  @Column()
  user_id: number;

  @ManyToOne(() => User, (user) => user.favorites, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column()
  property_id: number;

  @ManyToOne(() => Property, { onDelete: 'CASCADE', eager: true })
  @JoinColumn({ name: 'property_id' })
  property: Property;

  @CreateDateColumn()
  created_at: Date;
}