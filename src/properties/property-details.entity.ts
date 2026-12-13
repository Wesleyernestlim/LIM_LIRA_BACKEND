// src/properties/property-details.entity.ts
import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  UpdateDateColumn, OneToOne, JoinColumn
} from 'typeorm';
import { Property } from './property.entity';

@Entity('property_details')
export class PropertyDetails {
  @PrimaryGeneratedColumn()
  pdet_id: number;

  @Column({ unique: true })
  property_id: number;

  @OneToOne(() => Property, (property) => property.details, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'property_id' })
  property: Property;

  @Column({ type: 'smallint', nullable: true })
  bedrooms: number;

  @Column({ type: 'decimal', precision: 3, scale: 1, nullable: true })
  bathrooms: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  floor_area_sqm: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  lot_area_sqm: number;

  @Column({ type: 'smallint', nullable: true })
  floors: number;

  @Column({ type: 'smallint', nullable: true })
  parking_spaces: number;

  @Column({ type: 'smallint', nullable: true })
  year_built: number;

  @Column({ type: 'boolean', default: false })
  is_furnished: boolean;

  @Column({ type: 'text', nullable: true })
  amenities: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}