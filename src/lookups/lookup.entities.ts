
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('property_types')
export class PropertyType {
  @PrimaryGeneratedColumn()
  ptype_id: number;

  @Column({ type: 'varchar', length: 50, unique: true })
  name: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  description: string;
}

@Entity('property_statuses')
export class PropertyStatus {
  @PrimaryGeneratedColumn()
  pstat_id: number;

  @Column({ type: 'varchar', length: 50, unique: true })
  name: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  description: string;
}

@Entity('inquiry_statuses')
export class InquiryStatus {
  @PrimaryGeneratedColumn()
  istat_id: number;

  @Column({ type: 'varchar', length: 50, unique: true })
  status_name: string;
}