// src/favorites/dto/create-favorite.dto.ts
import { IsNumber } from 'class-validator';

export class CreateFavoriteDto {
  @IsNumber()
  property_id: number;
}