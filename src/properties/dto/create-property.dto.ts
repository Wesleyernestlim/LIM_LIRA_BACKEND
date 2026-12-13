// src/properties/dto/create-property.dto.ts
import {
  IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString, Min, ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class PropertyDetailsDto {
  @IsOptional() @IsNumber() bedrooms?: number;
  @IsOptional() @IsNumber() bathrooms?: number;
  @IsOptional() @IsNumber() floor_area_sqm?: number;
  @IsOptional() @IsNumber() lot_area_sqm?: number;
  @IsOptional() @IsNumber() floors?: number;
  @IsOptional() @IsNumber() parking_spaces?: number;
  @IsOptional() @IsNumber() year_built?: number;
  @IsOptional() @IsBoolean() is_furnished?: boolean;
  @IsOptional() @IsString() amenities?: string;
}

export class CreatePropertyDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsNumber()
  @Min(0)
  price: number;

  @IsString()
  @IsNotEmpty()
  address: string;

  @IsNumber()
  property_type_id: number;

  @IsNumber()
  status_id: number;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyDetailsDto)
  details?: PropertyDetailsDto;
}