// src/inquiries/dto/create-inquiry.dto.ts
import { IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateInquiryDto {
  @IsNumber()
  property_id: number;

  @IsString()
  @IsNotEmpty()
  message: string;

  @IsOptional()
  @IsEmail()
  contact_email?: string;
}

export class UpdateInquiryStatusDto {
  @IsNumber()
  status_id: number;
}