// src/users/dto/update-user.dto.ts
import { IsOptional, IsString, MinLength, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateProfileDto {
  @IsOptional() @IsString() avatar_url?: string;
  @IsOptional() @IsString() bio?: string;
  @IsOptional() @IsString() company_name?: string;
  @IsOptional() @IsString() license_number?: string;
  @IsOptional() @IsString() website?: string;
  @IsOptional() @IsString() address?: string;
}

export class UpdateUserDto {
  @IsOptional() @IsString() first_name?: string;
  @IsOptional() @IsString() last_name?: string;
  @IsOptional() @IsString() phone?: string;
  @IsOptional() @IsString() @MinLength(8) password?: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => UpdateProfileDto)
  profile?: UpdateProfileDto;
}