// src/auth/dto/register.dto.ts
import { IsEmail, IsIn, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  first_name: string;

  @IsString()
  @IsNotEmpty()
  last_name: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;

  @IsIn(['agent', 'customer'], {
    message: 'Role must be either agent or customer',
  })
  role: 'agent' | 'customer';
}