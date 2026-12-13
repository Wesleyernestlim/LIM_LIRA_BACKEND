// src/properties/properties.controller.ts
import { Controller, Get, Post, Put, Delete, Param, Body, Query, Req, ParseIntPipe } from '@nestjs/common';
import { PropertiesService } from './properties.service';
import { CreatePropertyDto } from './dto/create-property.dto';
import { Public } from '../common/decorators/public.decorator';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('properties')
export class PropertiesController {
  constructor(private readonly propertiesService: PropertiesService) {}

  @Public()
  @Get()
  findAll(@Query() query: any) {
    return this.propertiesService.findAll(query);
  }

  @Roles('agent', 'admin')
  @Post()
  create(@Body() dto: CreatePropertyDto, @Req() req: any) {
    return this.propertiesService.create(dto, req.user.user_id);
  }

  @Roles('agent', 'admin')
  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: any, @Req() req: any) {
    return this.propertiesService.update(id, dto, req.user);
  }

  @Roles('agent', 'admin')
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    return this.propertiesService.remove(id, req.user);
  }
}
