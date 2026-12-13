// src/favorites/favorites.service.ts
import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Favorite } from './favorite.entity';

@Injectable()
export class FavoritesService {
  constructor(
    @InjectRepository(Favorite) private favoritesRepo: Repository<Favorite>,
  ) {}

  async add(propertyId: number, userId: number) {
    const existing = await this.favoritesRepo.findOne({
      where: { user_id: userId, property_id: propertyId },
    });
    if (existing) throw new ConflictException('Property already in favorites');

    const fav = this.favoritesRepo.create({ user_id: userId, property_id: propertyId });
    return this.favoritesRepo.save(fav);
  }

  async findMyFavorites(userId: number) {
    return this.favoritesRepo.find({ where: { user_id: userId } });
  }

  async remove(propertyId: number, userId: number) {
    const fav = await this.favoritesRepo.findOne({
      where: { user_id: userId, property_id: propertyId },
    });
    if (!fav) throw new NotFoundException('Favorite not found');

    await this.favoritesRepo.remove(fav);
    return { status: 'success', message: 'Removed from favorites' };
  }
}