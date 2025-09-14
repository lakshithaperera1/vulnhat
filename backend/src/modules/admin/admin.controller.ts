import { Controller, Get, Post, Body, Request, UseGuards, Param, Patch, Delete, NotFoundException } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { BlogsService, CreateBlogDto, UpdateBlogDto } from '../blogs/blogs.service';

// Initialize global storage with proper structure
declare global {
  var sharedData: {
    ctfEvents: any[];
    workshops: any[];
    categories: any[];
    tags: any[];
  };
}

global.sharedData = global.sharedData || { 
  ctfEvents: [], 
  workshops: [],
  categories: [
    { id: 1, name: 'Web Security', slug: 'web-security', color: '#3B82F6' },
    { id: 2, name: 'Network Security', slug: 'network-security', color: '#10B981' },
    { id: 3, name: 'Malware Analysis', slug: 'malware-analysis', color: '#F59E0B' },
    { id: 4, name: 'Cryptography', slug: 'cryptography', color: '#8B5CF6' },
    { id: 5, name: 'Forensics', slug: 'forensics', color: '#EF4444' }
  ],
  tags: [
    { id: 1, name: 'Beginner', slug: 'beginner', color: '#10B981' },
    { id: 2, name: 'Intermediate', slug: 'intermediate', color: '#F59E0B' },
    { id: 3, name: 'Advanced', slug: 'advanced', color: '#EF4444' },
    { id: 4, name: 'CTF', slug: 'ctf', color: '#8B5CF6' },
    { id: 5, name: 'Hands-on', slug: 'hands-on', color: '#06B6D4' }
  ]
};

@Controller('admin')
@UseGuards(JwtAuthGuard)
export class AdminController {
  constructor(
    private readonly blogsService: BlogsService,
  ) {}

  // Helper methods
  private get ctfEvents() { return global.sharedData.ctfEvents; }
  private get workshops() { return global.sharedData.workshops; }
  private get categories() { return global.sharedData.categories; }
  private get tags() { return global.sharedData.tags; }

  private cleanImageUrl(imageUrl: string): string {
    if (!imageUrl) return 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=600&fit=crop';
    
    if (imageUrl.includes('google.com/imgres')) {
      const urlMatch = imageUrl.match(/imgurl=([^&]+)/);
      if (urlMatch) {
        return decodeURIComponent(urlMatch[1]);
      }
      return 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=600&fit=crop';
    }
    return imageUrl;
  }

  private generateSlug(title: string): string {
    return title.toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  }

  // Dashboard Stats
  @Get('stats')
  async getStats() {
    const blogs = await this.blogsService.findAll();
    const publishedBlogs = await this.blogsService.findAll(true);
    
    return {
      totalUsers: 1,
      totalBlogs: blogs.length,
      totalCTFs: this.ctfEvents.length,
      totalWorkshops: this.workshops.length,
      totalContacts: 0,
      totalViews: blogs.reduce((sum, blog) => sum + (blog.views || 0), 0),
      usersChange: 0,
      blogsChange: 0,
      ctfsChange: 0,
      workshopsChange: 0,
      publishedBlogs: publishedBlogs.length,
      draftBlogs: blogs.length - publishedBlogs.length,
      publishedCTFs: this.ctfEvents.filter(ctf => ctf.isPublished).length,
      draftCTFs: this.ctfEvents.filter(ctf => !ctf.isPublished).length,
      publishedWorkshops: this.workshops.filter(w => w.isPublished).length,
      draftWorkshops: this.workshops.filter(w => !w.isPublished).length,
    };
  }

  // Activity Feed
  @Get('activity')
  async getActivity() {
    const recentBlogs = await this.blogsService.findAll();
    
    const blogActivities = recentBlogs.map(blog => ({
      id: `blog-${blog.id}`,
      type: 'blog',
      action: blog.isPublished ? 'published' : 'created',
      title: blog.title,
      user: blog.author?.username || 'Unknown',
      timestamp: blog.updatedAt || blog.createdAt,
    }));

    const ctfActivities = this.ctfEvents.map(ctf => ({
      id: `ctf-${ctf.id}`,
      type: 'ctf',
      action: ctf.isPublished ? 'published' : 'created',
      title: ctf.title,
      user: ctf.organizer || 'Unknown',
      timestamp: ctf.updatedAt || ctf.createdAt,
    }));

    const workshopActivities = this.workshops.map(workshop => ({
      id: `workshop-${workshop.id}`,
      type: 'workshop',
      action: workshop.isPublished ? 'published' : 'created',
      title: workshop.title,
      user: workshop.instructor || 'Unknown',
      timestamp: workshop.updatedAt || workshop.createdAt,
    }));

    const allActivities = [...blogActivities, ...ctfActivities, ...workshopActivities];
    allActivities.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    
    return allActivities.slice(0, 15);
  }

  // Blog Management
  @Get('blogs')
  async getBlogs() {
    return this.blogsService.findAll();
  }

  @Post('blogs')
  async createBlog(@Body() createBlogDto: CreateBlogDto, @Request() req) {
    try {
      createBlogDto.featuredImage = this.cleanImageUrl(createBlogDto.featuredImage);
      return await this.blogsService.create(createBlogDto, req.user.id);
    } catch (error) {
      console.error('Blog creation error:', error.message);
      throw error;
    }
  }

  @Get('blogs/:id')
  async getBlog(@Param('id') id: string) {
    return this.blogsService.findOne(+id);
  }

  @Patch('blogs/:id')
  async updateBlog(@Param('id') id: string, @Body() updateBlogDto: UpdateBlogDto) {
    if (updateBlogDto.featuredImage) {
      updateBlogDto.featuredImage = this.cleanImageUrl(updateBlogDto.featuredImage);
    }
    return this.blogsService.update(+id, updateBlogDto);
  }

  @Delete('blogs/:id')
  async deleteBlog(@Param('id') id: string) {
    return this.blogsService.remove(+id);
  }

  @Patch('blogs/:id/publish')
  async publishBlog(@Param('id') id: string) {
    return this.blogsService.update(+id, { isPublished: true } as any);
  }

  @Patch('blogs/:id/unpublish')
  async unpublishBlog(@Param('id') id: string) {
    return this.blogsService.update(+id, { isPublished: false } as any);
  }

  // CTF Management
  @Get('ctf')
  async getCTFs() {
    return this.ctfEvents;
  }

  @Post('ctf')
  async createCTF(@Body() createCTFDto: any, @Request() req) {
    try {
      const id = Date.now();
      const slug = this.generateSlug(createCTFDto.title || 'new-ctf-event');
      
      const newCTF = {
        id,
        title: createCTFDto.title || 'New CTF Event',
        slug,
        description: createCTFDto.description || '',
        content: createCTFDto.content || '',
        featuredImage: this.cleanImageUrl(createCTFDto.featuredImage),
        startDate: createCTFDto.startDate ? new Date(createCTFDto.startDate).toISOString() : new Date().toISOString(),
        endDate: createCTFDto.endDate ? new Date(createCTFDto.endDate).toISOString() : new Date().toISOString(),
        difficulty: createCTFDto.difficulty || 'beginner',
        maxParticipants: createCTFDto.maxParticipants || 0,
        currentParticipants: 0,
        prizePool: createCTFDto.prizePool || 0,
        registrationLink: createCTFDto.registrationLink || '',
        platformUrl: createCTFDto.platformUrl || '',
        rules: createCTFDto.rules || [
          'No team collaboration unless specified',
          'No automated tools or scripts',
          'Respect the infrastructure',
          'Flag format: VulnHat{...}',
          'Report any technical issues immediately'
        ],
        categories: createCTFDto.categories || ['Web Security', 'Cryptography', 'Reverse Engineering'],
        prizes: createCTFDto.prizes || [
          { position: '1st Place', reward: '$2000', description: 'Winner takes all' },
          { position: '2nd Place', reward: '$1000', description: 'Runner up prize' },
          { position: '3rd Place', reward: '$500', description: 'Third place recognition' }
        ],
        schedule: createCTFDto.schedule || [
          { time: '09:00', event: 'Registration Opens', description: 'Participants can register and access platform' },
          { time: '10:00', event: 'CTF Begins', description: 'All challenges released' },
          { time: '18:00', event: 'CTF Ends', description: 'Submission deadline' },
          { time: '19:00', event: 'Results', description: 'Winners announced' }
        ],
        status: 'upcoming',
        isPublished: createCTFDto.isPublished || false,
        isFeatured: createCTFDto.isFeatured || false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        organizer: req.user.username,
        organizerId: req.user.id,
        category: createCTFDto.categoryId ? this.categories.find(c => c.id === createCTFDto.categoryId) : null,
        tags: createCTFDto.tagIds ? this.tags.filter(t => createCTFDto.tagIds.includes(t.id)) : []
      };
      
      this.ctfEvents.push(newCTF);
      return newCTF;
    } catch (error) {
      console.error('CTF creation error:', error.message);
      throw error;
    }
  }

  @Get('ctf/:id')
  async getCTF(@Param('id') id: string) {
    const ctf = this.ctfEvents.find(c => c.id === +id);
    if (!ctf) {
      throw new NotFoundException(`CTF with ID ${id} not found`);
    }
    return ctf;
  }

  @Patch('ctf/:id')
  async updateCTF(@Param('id') id: string, @Body() updateCTFDto: any) {
    const index = this.ctfEvents.findIndex(c => c.id === +id);
    if (index === -1) {
      throw new NotFoundException(`CTF with ID ${id} not found`);
    }
    
    if (updateCTFDto.featuredImage) {
      updateCTFDto.featuredImage = this.cleanImageUrl(updateCTFDto.featuredImage);
    }
    
    this.ctfEvents[index] = {
      ...this.ctfEvents[index],
      ...updateCTFDto,
      updatedAt: new Date().toISOString()
    };
    
    return this.ctfEvents[index];
  }

  @Delete('ctf/:id')
  async deleteCTF(@Param('id') id: string) {
    const index = this.ctfEvents.findIndex(c => c.id === +id);
    if (index === -1) {
      throw new NotFoundException(`CTF with ID ${id} not found`);
    }
    
    this.ctfEvents.splice(index, 1);
    return { message: 'CTF deleted successfully' };
  }

  @Patch('ctf/:id/publish')
  async publishCTF(@Param('id') id: string) {
    return this.updateCTF(id, { isPublished: true });
  }

  @Patch('ctf/:id/unpublish')
  async unpublishCTF(@Param('id') id: string) {
    return this.updateCTF(id, { isPublished: false });
  }

  // Workshop Management
  @Get('workshops')
  async getWorkshops() {
    return this.workshops;
  }

  @Post('workshops')
  async createWorkshop(@Body() createWorkshopDto: any, @Request() req) {
    try {
      const id = Date.now();
      const slug = this.generateSlug(createWorkshopDto.title || 'new-workshop');
      
      const newWorkshop = {
        id,
        title: createWorkshopDto.title || 'New Workshop',
        slug,
        description: createWorkshopDto.description || '',
        content: createWorkshopDto.content || '',
        featuredImage: this.cleanImageUrl(createWorkshopDto.featuredImage),
        startDate: createWorkshopDto.startDate ? new Date(createWorkshopDto.startDate).toISOString() : new Date().toISOString(),
        endDate: createWorkshopDto.endDate ? new Date(createWorkshopDto.endDate).toISOString() : new Date().toISOString(),
        duration: createWorkshopDto.duration || 120,
        location: createWorkshopDto.location || 'Online',
        meetingLink: createWorkshopDto.meetingLink || '',
        registrationLink: createWorkshopDto.registrationLink || '',
        maxParticipants: createWorkshopDto.maxParticipants || 0,
        currentParticipants: 0,
        price: createWorkshopDto.price || 0,
        prerequisites: createWorkshopDto.prerequisites || [
          'Basic understanding of web technologies',
          'Familiarity with command line interface',
          'No prior security experience required'
        ],
        topics: createWorkshopDto.topics || [
          'Web Application Security Fundamentals',
          'OWASP Top 10 Vulnerabilities',
          'Secure Coding Practices',
          'Security Testing Tools'
        ],
        whatYouLearn: createWorkshopDto.whatYouLearn || [
          'Identify common web security vulnerabilities',
          'Implement secure coding practices',
          'Use security testing tools effectively',
          'Apply OWASP guidelines in real projects',
          'Conduct basic security assessments',
          'Protect against common attack vectors'
        ],
        agenda: createWorkshopDto.agenda || [
          { time: '14:00-14:30', topic: 'Introduction to Web Security', description: 'Overview and current threat landscape' },
          { time: '14:30-15:30', topic: 'OWASP Top 10 Deep Dive', description: 'Detailed analysis of critical vulnerabilities' },
          { time: '15:30-15:45', topic: 'Break', description: 'Coffee break and networking' },
          { time: '15:45-16:45', topic: 'Hands-on Security Testing', description: 'Practical exercises using security tools' },
          { time: '16:45-17:15', topic: 'Secure Development Lifecycle', description: 'Integrating security into development' },
          { time: '17:15-17:30', topic: 'Q&A and Wrap-up', description: 'Questions and next steps' }
        ],
        materials: createWorkshopDto.materials || [
          'Workshop presentation slides (PDF)',
          'Hands-on lab exercise files',
          'Security testing checklist template',
          'Additional reading resources and links',
          'Certificate of completion'
        ],
        instructor: req.user.username,
        instructorId: req.user.id,
        instructorBio: createWorkshopDto.instructorBio || 'Experienced security professional with expertise in web application security.',
        certificate: createWorkshopDto.certificate !== false,
        type: createWorkshopDto.type || 'online',
        level: createWorkshopDto.level || 'beginner',
        status: 'upcoming',
        isPublished: createWorkshopDto.isPublished || false,
        isFeatured: createWorkshopDto.isFeatured || false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        category: createWorkshopDto.categoryId ? this.categories.find(c => c.id === createWorkshopDto.categoryId) : null,
        tags: createWorkshopDto.tagIds ? this.tags.filter(t => createWorkshopDto.tagIds.includes(t.id)) : []
      };
      
      this.workshops.push(newWorkshop);
      return newWorkshop;
    } catch (error) {
      console.error('Workshop creation error:', error.message);
      throw error;
    }
  }

  @Get('workshops/:id')
  async getWorkshop(@Param('id') id: string) {
    const workshop = this.workshops.find(w => w.id === +id);
    if (!workshop) {
      throw new NotFoundException(`Workshop with ID ${id} not found`);
    }
    return workshop;
  }

  @Patch('workshops/:id')
  async updateWorkshop(@Param('id') id: string, @Body() updateWorkshopDto: any) {
    const index = this.workshops.findIndex(w => w.id === +id);
    if (index === -1) {
      throw new NotFoundException(`Workshop with ID ${id} not found`);
    }
    
    if (updateWorkshopDto.featuredImage) {
      updateWorkshopDto.featuredImage = this.cleanImageUrl(updateWorkshopDto.featuredImage);
    }
    
    this.workshops[index] = {
      ...this.workshops[index],
      ...updateWorkshopDto,
      updatedAt: new Date().toISOString()
    };
    
    return this.workshops[index];
  }

  @Delete('workshops/:id')
  async deleteWorkshop(@Param('id') id: string) {
    const index = this.workshops.findIndex(w => w.id === +id);
    if (index === -1) {
      throw new NotFoundException(`Workshop with ID ${id} not found`);
    }
    
    this.workshops.splice(index, 1);
    return { message: 'Workshop deleted successfully' };
  }

  @Patch('workshops/:id/publish')
  async publishWorkshop(@Param('id') id: string) {
    return this.updateWorkshop(id, { isPublished: true });
  }

  @Patch('workshops/:id/unpublish')
  async unpublishWorkshop(@Param('id') id: string) {
    return this.updateWorkshop(id, { isPublished: false });
  }

  // Categories and Tags
  @Get('categories')
  async getCategories() {
    return this.categories;
  }

  @Get('tags')
  async getTags() {
    return this.tags;
  }

  // Users (placeholder)
  @Get('users')
  async getUsers() {
    return [{
      id: 1,
      username: 'admin',
      email: 'admin@vulnhat.com',
      role: 'superadmin',
      isActive: true,
      createdAt: new Date().toISOString()
    }];
  }

  // Contacts (placeholder)
  @Get('contacts')
  async getContacts() {
    return [];
  }
}