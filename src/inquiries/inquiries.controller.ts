// src/inquiries/inquiries.controller.ts
import { Controller, Get, Post, Patch, Param, Body, Req, ParseIntPipe } from '@nestjs/common';
import { InquiriesService } from './inquiries.service';
import { CreateInquiryDto, UpdateInquiryStatusDto } from './dto/create-inquiry.dto';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('inquiries')
export class InquiriesController {
  constructor(private readonly inquiriesService: InquiriesService) {}

  @Roles('customer', 'admin')
  @Post()
  create(@Body() dto: CreateInquiryDto, @Req() req: any) {
    return this.inquiriesService.create(dto, req.user.user_id);
  }

  @Roles('customer', 'agent', 'admin')
  @Get()
  findAll(@Req() req: any) {
    return this.inquiriesService.findAllForUser(req.user);
  }

  @Roles('agent', 'admin')
  @Patch(':id/status')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateInquiryStatusDto,
    @Req() req: any,
  ) {
    return this.inquiriesService.updateStatus(id, dto.status_id, req.user);
  }
}