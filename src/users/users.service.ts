// src/users/users.service.ts
import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './user.entity';
import { UserProfile } from './user-profile.entity';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private usersRepo: Repository<User>,
    @InjectRepository(UserProfile) private profilesRepo: Repository<UserProfile>,
  ) {}

  private verifyAccess(targetId: number, currentUser: { user_id: number; role: string }) {
    if (currentUser.role !== 'admin' && currentUser.user_id !== targetId) {
      throw new ForbiddenException('You can only access or modify your own account');
    }
  }

  async findOne(id: number, currentUser: { user_id: number; role: string }) {
    this.verifyAccess(id, currentUser);
    const user = await this.usersRepo.findOne({
      where: { user_id: id },
      relations: { profile: true },
    });
    if (!user) throw new NotFoundException('User not found');
    return { status: 'success', data: user };
  }

  async update(id: number, dto: UpdateUserDto, currentUser: { user_id: number; role: string }) {
    this.verifyAccess(id, currentUser);
    const user = await this.usersRepo.findOne({
      where: { user_id: id },
      relations: { profile: true },
    });
    if (!user) throw new NotFoundException('User not found');

    if (dto.first_name) user.first_name = dto.first_name;
    if (dto.last_name) user.last_name = dto.last_name;
    if (dto.phone !== undefined) user.phone = dto.phone;
    if (dto.password) user.password = await bcrypt.hash(dto.password, 10);

    if (dto.profile) {
      if (!user.profile) {
        user.profile = this.profilesRepo.create({ user_id: id });
      }
      Object.assign(user.profile, dto.profile);
    }

    const saved = await this.usersRepo.save(user);
    return { status: 'success', data: saved };
  }

  async remove(id: number, currentUser: { user_id: number; role: string }) {
    this.verifyAccess(id, currentUser);
    const user = await this.usersRepo.findOne({ where: { user_id: id } });
    if (!user) throw new NotFoundException('User not found');

    await this.usersRepo.remove(user);
    return { status: 'success', message: 'User account deleted' };
  }
}