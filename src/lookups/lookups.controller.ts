import { Controller, Get } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PropertyType, PropertyStatus, InquiryStatus } from './lookup.entities';
import { Public } from '../common/decorators/public.decorator';

@Public()
@Controller('lookups')
export class LookupsController {
  constructor(
    @InjectRepository(PropertyType) private pTypesRepo: Repository<PropertyType>,
    @InjectRepository(PropertyStatus) private pStatusRepo: Repository<PropertyStatus>,
    @InjectRepository(InquiryStatus) private iStatusRepo: Repository<InquiryStatus>,
  ) {}

  @Get('property-types')
  getPropertyTypes() {
    return this.pTypesRepo.find();
  }

  @Get('property-statuses')
  getPropertyStatuses() {
    return this.pStatusRepo.find();
  }

  @Get('inquiry-statuses')
  getInquiryStatuses() {
    return this.iStatusRepo.find();
  }
}