// src/images/images.controller.ts
import { Controller, Get, Post, Delete, Param, Body, Req, ParseIntPipe } from '@nestjs/common';
import { ImagesService } from './images.service';
import { CreateImageDto } from './dto/create-image.dto';
import { Public } from '../common/decorators/public.decorator';
import { Roles } from '../common/decorators/roles.decorator';

@Controller()
export class ImagesController {
  constructor(private readonly imagesService: ImagesService) {}

  @Public()
  @Get('properties/:id/images')
  findByProperty(@Param('id', ParseIntPipe) propertyId: number) {
    return this.imagesService.findByProperty(propertyId);
  }

  @Roles('agent', 'admin')
  @Post('properties/:id/images')
  addToProperty(
    @Param('id', ParseIntPipe) propertyId: number,
    @Body() dto: CreateImageDto,
    @Req() req: any,
  ) {
    return this.imagesService.addToProperty(propertyId, dto, req.user);
  }

  @Roles('agent', 'admin')
  @Delete('images/:id')
  remove(@Param('id', ParseIntPipe) imageId: number, @Req() req: any) {
    return this.imagesService.remove(imageId, req.user);
  }
}