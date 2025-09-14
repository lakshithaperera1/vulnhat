import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { BlogsService, CreateBlogDto, UpdateBlogDto } from './blogs.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('blogs')
export class BlogsController {
  constructor(private readonly blogsService: BlogsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Body() createBlogDto: CreateBlogDto, @Request() req) {
    return this.blogsService.create(createBlogDto, req.user.id);
  }

  @Get()
  findAll(@Query('published') published?: boolean) {
    return this.blogsService.findAll(published);
  }

  @Get('featured')
  getFeatured() {
    return this.blogsService.getFeatured();
  }

  @Get('search')
  search(@Query('q') query: string) {
    return this.blogsService.search(query);
  }

  @Get('category/:slug')
  getByCategory(@Param('slug') categorySlug: string) {
    return this.blogsService.getByCategory(categorySlug);
  }

  @Get('tag/:slug')
  getByTag(@Param('slug') tagSlug: string) {
    return this.blogsService.getByTag(tagSlug);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.blogsService.findOne(+id);
  }

  @Get('slug/:slug')
  findBySlug(@Param('slug') slug: string) {
    return this.blogsService.findBySlug(slug);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  update(@Param('id') id: string, @Body() updateBlogDto: UpdateBlogDto) {
    return this.blogsService.update(+id, updateBlogDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) {
    return this.blogsService.remove(+id);
  }
}