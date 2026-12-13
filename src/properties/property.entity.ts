// src/properties/property.entity.ts
import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  UpdateDateColumn, ManyToOne, JoinColumn, OneToOne, OneToMany
} from 'typeorm';
import { User } from '../users/user.entity';
import { PropertyType, PropertyStatus } from '../lookups/lookup.entities';
import { PropertyDetails } from './property-details.entity';
import { Image } from '../images/image.entity';

@Entity('properties')
export class Property {
  @PrimaryGeneratedColumn()
  property_id: number;

  @Column({ type: 'varchar', length: 150 })
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  price: number;

  @Column({ type: 'varchar', length: 255 })
  address: string;

  @Column()
  property_type_id: number;

  @ManyToOne(() => PropertyType, { eager: true })
  @JoinColumn({ name: 'property_type_id' })
  property_type: PropertyType;

  @Column()
  status_id: number;

  @ManyToOne(() => PropertyStatus, { eager: true })
  @JoinColumn({ name: 'status_id' })
  status: PropertyStatus;

  @Column()
  agent_id: number;

  @ManyToOne(() => User, (user) => user.properties, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'agent_id' })
  agent: User;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToOne(() => PropertyDetails, (details) => details.property, { cascade: true, eager: true })
  details: PropertyDetails;

  @OneToMany(() => Image, (image) => image.property, { eager: true })
  images: Image[];
}