// src/inquiries/inquiry.entity.ts
import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  UpdateDateColumn, ManyToOne, JoinColumn
} from 'typeorm';
import { User } from '../users/user.entity';
import { Property } from '../properties/property.entity';
import { InquiryStatus } from '../lookups/lookup.entities';

@Entity('inquiries')
export class Inquiry {
  @PrimaryGeneratedColumn()
  inq_id: number;

  @Column()
  user_id: number;

  @ManyToOne(() => User, (user) => user.inquiries, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column()
  property_id: number;

  @ManyToOne(() => Property, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'property_id' })
  property: Property;

  @Column({ type: 'text' })
  message: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  contact_email: string;

  @Column()
  status_id: number;

  @ManyToOne(() => InquiryStatus, { eager: true })
  @JoinColumn({ name: 'status_id' })
  status: InquiryStatus;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}