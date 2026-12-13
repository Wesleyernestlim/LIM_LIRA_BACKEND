// src/auth/auth.service.ts
import { Injectable, ConflictException, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../users/user.entity';
import { Role } from '../roles/role.entity';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private usersRepo: Repository<User>,
    @InjectRepository(Role) private rolesRepo: Repository<Role>,
    private jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const existing = await this.usersRepo.findOne({ where: { email: dto.email } });
    if (existing) throw new ConflictException('Email already registered');

    const roleEntity = await this.rolesRepo.findOne({ where: { role_name: dto.role } });
    if (!roleEntity) throw new BadRequestException('Invalid role configuration');

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const user = this.usersRepo.create({
      first_name: dto.first_name,
      last_name: dto.last_name,
      email: dto.email,
      password: hashedPassword,
      role_id: roleEntity.role_id,
    });

    const saved = await this.usersRepo.save(user);
    return {
      status: 'success',
      data: {
        id: saved.user_id,
        first_name: saved.first_name,
        last_name: saved.last_name,
        email: saved.email,
        role: dto.role,
      },
    };
  }

  async login(email: string, password: string) {
    const user = await this.usersRepo.findOne({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { sub: user.user_id, email: user.email, role: user.role.role_name };
    return {
      status: 'success',
      data: {
        access_token: this.jwtService.sign(payload),
        token_type: 'Bearer',
        expires_in: '1d',
      },
    };
  }
}