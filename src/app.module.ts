import { Module, OnModuleInit } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { TypeOrmModule, InjectRepository } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { Repository } from 'typeorm';

import { JwtAuthGuard } from './common/guards/jwt-auth.guard';
import { RolesGuard } from './common/guards/roles.guard';
import { JwtStrategy } from './auth/jwt.strategy';

import { Role } from './roles/role.entity';
import { PropertyType, PropertyStatus, InquiryStatus } from './lookups/lookup.entities';
import { User } from './users/user.entity';
import { UserProfile } from './users/user-profile.entity';
import { Property } from './properties/property.entity';
import { PropertyDetails } from './properties/property-details.entity';
import { Image } from './images/image.entity';
import { Inquiry } from './inquiries/inquiry.entity';
import { Favorite } from './favorites/favorite.entity';

import { AuthController } from './auth/auth.controller';
import { AuthService } from './auth/auth.service';
import { UsersController } from './users/users.controller';
import { UsersService } from './users/users.service';
import { PropertiesController } from './properties/properties.controller';
import { PropertiesService } from './properties/properties.service';
import { ImagesController } from './images/images.controller';
import { ImagesService } from './images/images.service';
import { InquiriesController } from './inquiries/inquiries.controller';
import { InquiriesService } from './inquiries/inquiries.service';
import { FavoritesController } from './favorites/favorites.controller';
import { FavoritesService } from './favorites/favorites.service';
import { LookupsController } from './lookups/lookups.controller';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 30 }]),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
      autoLoadEntities: true,
      synchronize: true,
    }),
    TypeOrmModule.forFeature([
      Role, PropertyType, PropertyStatus, InquiryStatus,
      User, UserProfile, Property, PropertyDetails, Image, Inquiry, Favorite,
    ]),
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [
    AuthController,
    UsersController,
    PropertiesController,
    ImagesController,
    InquiriesController,
    FavoritesController,
    LookupsController,
  ],
  providers: [
    JwtStrategy,
    AuthService,
    UsersService,
    PropertiesService,
    ImagesService,
    InquiriesService,
    FavoritesService,
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
  ],
})
export class AppModule implements OnModuleInit {
  constructor(
    @InjectRepository(Role) private rolesRepo: Repository<Role>,
    @InjectRepository(PropertyType) private pTypesRepo: Repository<PropertyType>,
    @InjectRepository(PropertyStatus) private pStatusRepo: Repository<PropertyStatus>,
    @InjectRepository(InquiryStatus) private iStatusRepo: Repository<InquiryStatus>,
  ) {}

  async onModuleInit() {
    for (const role_name of ['admin', 'agent', 'customer']) {
      if (!(await this.rolesRepo.findOne({ where: { role_name } }))) {
        await this.rolesRepo.save(this.rolesRepo.create({ role_name }));
      }
    }
    for (const name of ['House', 'Condominium', 'Apartment', 'Lot', 'Commercial']) {
      if (!(await this.pTypesRepo.findOne({ where: { name } }))) {
        await this.pTypesRepo.save(this.pTypesRepo.create({ name }));
      }
    }
    for (const name of ['For Sale', 'For Rent', 'Sold', 'Rented']) {
      if (!(await this.pStatusRepo.findOne({ where: { name } }))) {
        await this.pStatusRepo.save(this.pStatusRepo.create({ name }));
      }
    }
    for (const status_name of ['Pending', 'Contacted', 'Closed']) {
      if (!(await this.iStatusRepo.findOne({ where: { status_name } }))) {
        await this.iStatusRepo.save(this.iStatusRepo.create({ status_name }));
      }
    }
  }
}