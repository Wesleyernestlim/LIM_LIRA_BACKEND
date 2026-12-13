// src/images/images.service.ts
import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Image } from './image.entity';
import { Property } from '../properties/property.entity';
import { CreateImageDto } from './dto/create-image.dto';

@Injectable()
export class ImagesService {
  constructor(
    @InjectRepository(Image) private imagesRepo: Repository<Image>,
    @InjectRepository(Property) private propertiesRepo: Repository<Property>,
  ) {}

  async findByProperty(propertyId: number) {
    const images = await this.imagesRepo.find({ where: { property_id: propertyId } });
    return { status: 'success', data: images };
  }

  async addToProperty(
    propertyId: number,
    dto: CreateImageDto,
    user: { user_id: number; role: string },
  ) {
    const property = await this.propertiesRepo.findOne({ where: { property_id: propertyId } });
    if (!property) throw new NotFoundException('Property not found');

    if (user.role !== 'admin' && property.agent_id !== user.user_id) {
      throw new ForbiddenException('You can only add images to your own listings');
    }

    if (dto.is_primary) {
      await this.imagesRepo.update({ property_id: propertyId }, { is_primary: false });
    }

    const image = this.imagesRepo.create({
      url: dto.url,
      is_primary: dto.is_primary ?? false,
      property_id: propertyId,
    });
    const saved = await this.imagesRepo.save(image);
    return { status: 'success', data: saved };
  }

  async remove(imageId: number, user: { user_id: number; role: string }) {
    const image = await this.imagesRepo.findOne({
      where: { img_id: imageId },
      relations: { property: true },
    });
    if (!image) throw new NotFoundException('Image not found');

    if (user.role !== 'admin' && image.property.agent_id !== user.user_id) {
      throw new ForbiddenException('You can only delete images on your own listings');
    }

    await this.imagesRepo.remove(image);
    return { status: 'success', message: 'Image deleted' };
  }
}