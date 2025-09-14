import { Controller, Get, Param, NotFoundException, Inject } from '@nestjs/common';

// Global storage declaration to match admin controller
declare global {
  var sharedData: {
    ctfEvents: any[];
    workshops: any[];
    categories: any[];
    tags: any[];
  };
}

// Initialize global storage to share data between controllers
global.sharedData = global.sharedData || { 
  ctfEvents: [], 
  workshops: [],
  categories: [],
  tags: []
};

@Controller('ctf')
export class CTFController {
  private getAdminData() {
    return global.sharedData;
  }

  @Get()
  async findAll() {
    // Return only published CTF events for public view
    const { ctfEvents } = this.getAdminData();
    return ctfEvents.filter(ctf => ctf.isPublished);
  }

  @Get('upcoming')
  async getUpcoming() {
    const { ctfEvents } = this.getAdminData();
    const now = new Date();
    return ctfEvents.filter(ctf => 
      ctf.isPublished && 
      ctf.status === 'upcoming' && 
      new Date(ctf.startDate) > now
    );
  }

  @Get('ongoing')
  async getOngoing() {
    const { ctfEvents } = this.getAdminData();
    const now = new Date();
    return ctfEvents.filter(ctf => 
      ctf.isPublished && 
      ctf.status === 'ongoing' &&
      new Date(ctf.startDate) <= now && 
      new Date(ctf.endDate) >= now
    );
  }

  @Get('completed')
  async getCompleted() {
    const { ctfEvents } = this.getAdminData();
    const now = new Date();
    return ctfEvents.filter(ctf => 
      ctf.isPublished && 
      ctf.status === 'completed' &&
      new Date(ctf.endDate) < now
    );
  }

  @Get(':slug')
  async findBySlug(@Param('slug') slug: string) {
    const { ctfEvents } = this.getAdminData();
    const ctf = ctfEvents.find(c => c.slug === slug && c.isPublished);
    
    if (!ctf) {
      throw new NotFoundException(`CTF event with slug ${slug} not found`);
    }
    
    return ctf;
  }

  @Get('id/:id')
  async findById(@Param('id') id: string) {
    const { ctfEvents } = this.getAdminData();
    const ctf = ctfEvents.find(c => c.id === +id && c.isPublished);
    
    if (!ctf) {
      throw new NotFoundException(`CTF event with ID ${id} not found`);
    }
    
    return ctf;
  }
}