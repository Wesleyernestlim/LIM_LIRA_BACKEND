// src/properties/properties.service.ts
import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Property } from './property.entity';
import { PropertyDetails } from './property-details.entity';
import { CreatePropertyDto } from './dto/create-property.dto';

@Injectable()
export class PropertiesService {
  constructor(
    @InjectRepository(Property) private propertiesRepo: Repository<Property>,
    @InjectRepository(PropertyDetails) private detailsRepo: Repository<PropertyDetails>,
  ) {}

  async findAll(query: any) {
    const {
      minPrice, maxPrice, type, status, location, bedrooms, page = 1, limit = 10,
    } = query;

    const qb = this.propertiesRepo
      .createQueryBuilder('property')
      .leftJoinAndSelect('property.property_type', 'property_type')
      .leftJoinAndSelect('property.status', 'status')
      .leftJoinAndSelect('property.details', 'details')
      .leftJoinAndSelect('property.images', 'images');

    if (minPrice) qb.andWhere('property.price >= :minPrice', { minPrice });
    if (maxPrice) qb.andWhere('property.price <= :maxPrice', { maxPrice });
    if (type) qb.andWhere('property.property_type_id = :type', { type });
    if (status) qb.andWhere('property.status_id = :status', { status });
    if (location) qb.andWhere('property.address ILIKE :location', { location: `%${location}%` });
    if (bedrooms) qb.andWhere('details.bedrooms = :bedrooms', { bedrooms });

    qb.skip((page - 1) * limit).take(limit);
    const [items, total] = await qb.getManyAndCount();
    return { status: 'success', total, page: Number(page), data: items };
  }

  async create(dto: CreatePropertyDto, agentId: number) {
    const property = this.propertiesRepo.create({
      title: dto.title,
      description: dto.description,
      price: dto.price,
      address: dto.address,
      property_type_id: dto.property_type_id,
      status_id: dto.status_id,
      agent_id: agentId,
      details: dto.details ? this.detailsRepo.create(dto.details) : undefined,
    });
    const saved = await this.propertiesRepo.save(property);
    return {
      status: 'success',
      data: {
        id: saved.property_id,
        title: saved.title,
        price: saved.price,
        agent_id: saved.agent_id,
      },
    };
  }

  async update(id: number, dto: any, user: { user_id: number; role: string }) {
    const property = await this.propertiesRepo.findOne({ where: { property_id: id } });
    if (!property) throw new NotFoundException('Property not found');

    if (user.role !== 'admin' && property.agent_id !== user.user_id) {
      throw new ForbiddenException('You can only modify your own listings');
    }

    Object.assign(property, dto);
    return this.propertiesRepo.save(property);
  }

  async remove(id: number, user: { user_id: number; role: string }) {
    const property = await this.propertiesRepo.findOne({ where: { property_id: id } });
    if (!property) throw new NotFoundException('Property not found');

    if (user.role !== 'admin' && property.agent_id !== user.user_id) {
      throw new ForbiddenException('You can only delete your own listings');
    }

    await this.propertiesRepo.remove(property);
    return { status: 'success', message: 'Property deleted' };
  }
}