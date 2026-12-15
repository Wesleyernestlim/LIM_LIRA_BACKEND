// src/inquiries/inquiries.service.ts
import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Inquiry } from './inquiry.entity';
import { InquiryStatus } from '../lookups/lookup.entities';

@Injectable()
export class InquiriesService {
  constructor(
    @InjectRepository(Inquiry) private inquiriesRepo: Repository<Inquiry>,
    @InjectRepository(InquiryStatus) private statusRepo: Repository<InquiryStatus>,
  ) {}

  async create(dto: { property_id: number; message: string; contact_email?: string }, userId: number) {
    const pendingStatus = await this.statusRepo.findOne({ where: { status_name: 'Pending' } });
    const inquiry = this.inquiriesRepo.create({
      user_id: userId,
      property_id: dto.property_id,
      message: dto.message,
      contact_email: dto.contact_email,
      status_id: pendingStatus?.istat_id || 1,
    });
    return this.inquiriesRepo.save(inquiry);
  }

  async findAllForUser(user: { user_id: number; role: string }) {
    if (user.role === 'admin') {
      return this.inquiriesRepo.find({ relations: { property: true, user: true } });
    }
    if (user.role === 'agent') {
      return this.inquiriesRepo
        .createQueryBuilder('inquiry')
        .leftJoinAndSelect('inquiry.property', 'property')
        .leftJoinAndSelect('inquiry.status', 'status')
        .where('property.agent_id = :agentId', { agentId: user.user_id })
        .getMany();
    }
    return this.inquiriesRepo.find({
      where: { user_id: user.user_id },
      relations: { property: true },
    });
  }

  async updateStatus(id: number, statusId: number, user: { user_id: number; role: string }) {
    const inquiry = await this.inquiriesRepo.findOne({
      where: { inq_id: id },
      relations: { property: true },
    });
    if (!inquiry) throw new NotFoundException('Inquiry not found');

    if (user.role !== 'admin' && inquiry.property.agent_id !== user.user_id) {
      throw new ForbiddenException('You can only update inquiries on your own listings');
    }

    const status = await this.statusRepo.findOne({ where: { istat_id: statusId } });
    if (!status) throw new BadRequestException('Invalid status_id');

    // update() writes the column directly. save() was overwritten by the
    // stale eager "status" relation that findOne() loaded.
    await this.inquiriesRepo.update({ inq_id: id }, { status_id: statusId });

    return this.inquiriesRepo.findOne({
      where: { inq_id: id },
      relations: { property: true },
    });
  }
}