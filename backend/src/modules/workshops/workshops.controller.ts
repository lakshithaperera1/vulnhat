import { Controller, Get, Param, NotFoundException } from '@nestjs/common';

// Use the same global storage declaration as admin controller
declare global {
  var sharedData: {
    ctfEvents: any[];
    workshops: any[];
    categories: any[];
    tags: any[];
  };
}

@Controller('workshops')
export class WorkshopsController {
  private getAdminData() {
    return global.sharedData || { 
      ctfEvents: [], 
      workshops: [],
      categories: [],
      tags: []
    };
  }

  @Get()
  async findAll() {
    // Return only published workshops for public view
    const { workshops } = this.getAdminData();
    return workshops.filter(workshop => workshop.isPublished);
  }

  @Get('upcoming')
  async getUpcoming() {
    const { workshops } = this.getAdminData();
    const now = new Date();
    return workshops.filter(workshop => 
      workshop.isPublished && 
      new Date(workshop.startDate) > now
    );
  }

  @Get('featured')
  async getFeatured() {
    const { workshops } = this.getAdminData();
    return workshops.filter(workshop => 
      workshop.isPublished && workshop.isFeatured
    ).slice(0, 6);
  }

  @Get(':slug')
  async findBySlug(@Param('slug') slug: string) {
    const { workshops } = this.getAdminData();
    const workshop = workshops.find(w => w.slug === slug && w.isPublished);
    
    if (!workshop) {
      throw new NotFoundException(`Workshop with slug ${slug} not found`);
    }
    
    return workshop;
  }

  @Get('id/:id')
  async findById(@Param('id') id: string) {
    const { workshops } = this.getAdminData();
    const workshop = workshops.find(w => w.id === +id && w.isPublished);
    
    if (!workshop) {
      throw new NotFoundException(`Workshop with ID ${id} not found`);
    }
    
    return workshop;
  }
}