// src/favorites/favorites.controller.ts
import { Controller, Get, Post, Delete, Param, Body, Req, ParseIntPipe } from '@nestjs/common';
import { FavoritesService } from './favorites.service';
import { CreateFavoriteDto } from './dto/create-favorite.dto';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('favorites')
export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}

  @Roles('customer')
  @Post()
  add(@Body() dto: CreateFavoriteDto, @Req() req: any) {
    return this.favoritesService.add(dto.property_id, req.user.user_id);
  }

  @Roles('customer')
  @Get('me')
  findMyFavorites(@Req() req: any) {
    return this.favoritesService.findMyFavorites(req.user.user_id);
  }

  @Roles('customer')
  @Delete(':propertyId')
  remove(@Param('propertyId', ParseIntPipe) propertyId: number, @Req() req: any) {
    return this.favoritesService.remove(propertyId, req.user.user_id);
  }
}