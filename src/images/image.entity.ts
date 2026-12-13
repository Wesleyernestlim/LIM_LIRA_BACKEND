// src/images/image.entity.ts
import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn
} from 'typeorm';
import { Property } from '../properties/property.entity';

@Entity('images')
export class Image {
  @PrimaryGeneratedColumn()
  img_id: number;

  @Column({ type: 'varchar', length: 500 })
  url: string;

  @Column({ type: 'boolean', default: false })
  is_primary: boolean;

  @Column()
  property_id: number;

  @ManyToOne(() => Property, (property) => property.images, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'property_id' })
  property: Property;

  @CreateDateColumn()
  created_at: Date;
}