// src/images/dto/create-image.dto.ts
import { IsBoolean, IsOptional, IsUrl } from 'class-validator';

export class CreateImageDto {
  @IsUrl()
  url: string;

  @IsOptional()
  @IsBoolean()
  is_primary?: boolean;
}