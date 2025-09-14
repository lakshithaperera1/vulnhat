import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Blog } from '../../entities/blog.entity';
import { Category } from '../../entities/category.entity';
import { Tag } from '../../entities/tag.entity';

export interface CreateBlogDto {
  title: string;
  excerpt: string;
  content: string;
  featuredImage?: string;
  categoryId?: number;
  tagIds?: number[];
  isPublished?: boolean;
  isFeatured?: boolean;
  seoMeta?: {
    title?: string;
    description?: string;
    keywords?: string[];
  };
}

export interface UpdateBlogDto extends Partial<CreateBlogDto> {}

@Injectable()
export class BlogsService {
  constructor(
    @InjectRepository(Blog)
    private blogsRepository: Repository<Blog>,
    @InjectRepository(Category)
    private categoriesRepository: Repository<Category>,
    @InjectRepository(Tag)
    private tagsRepository: Repository<Tag>,
  ) {}

  async findAll(published?: boolean) {
    const query = this.blogsRepository.createQueryBuilder('blog')
      .leftJoinAndSelect('blog.category', 'category')
      .leftJoinAndSelect('blog.tags', 'tags')
      .leftJoinAndSelect('blog.author', 'author')
      .select([
        'blog.id',
        'blog.title',
        'blog.slug',
        'blog.excerpt',
        'blog.featuredImage',
        'blog.isPublished',
        'blog.isFeatured',
        'blog.views',
        'blog.createdAt',
        'blog.updatedAt',
        'blog.publishedAt',
        'category.id',
        'category.name',
        'category.slug',
        'category.color',
        'tags.id',
        'tags.name',
        'tags.slug',
        'tags.color',
        'author.id',
        'author.username',
      ])
      .orderBy('blog.createdAt', 'DESC');

    if (published !== undefined) {
      query.where('blog.isPublished = :published', { published });
    }

    return query.getMany();
  }

  async findOne(id: number) {
    const blog = await this.blogsRepository.findOne({
      where: { id },
      relations: ['category', 'tags', 'author'],
    });

    if (!blog) {
      throw new NotFoundException(`Blog with ID ${id} not found`);
    }

    return blog;
  }

  async findBySlug(slug: string) {
    const blog = await this.blogsRepository.findOne({
      where: { slug },
      relations: ['category', 'tags', 'author'],
    });

    if (!blog) {
      throw new NotFoundException(`Blog with slug ${slug} not found`);
    }

    // Increment view count
    await this.blogsRepository.increment({ id: blog.id }, 'views', 1);

    return blog;
  }

  async create(createBlogDto: CreateBlogDto, authorId: number) {
    const { categoryId, tagIds, ...blogData } = createBlogDto;

    // Generate simple slug
    const slug = createBlogDto.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    // Check if slug exists and make it unique
    const existingBlog = await this.blogsRepository.findOne({ where: { slug } });
    const finalSlug = existingBlog ? `${slug}-${Date.now()}` : slug;

    const blog = this.blogsRepository.create({
      ...blogData,
      slug: finalSlug,
      author: { id: authorId },
      publishedAt: blogData.isPublished ? new Date() : null,
    });

    if (categoryId) {
      const category = await this.categoriesRepository.findOne({ where: { id: categoryId } });
      if (category) {
        blog.category = category;
      }
    }

    if (tagIds && tagIds.length > 0) {
      const tags = await this.tagsRepository.findBy({ id: In(tagIds) });
      blog.tags = tags;
    }

    const savedBlog = await this.blogsRepository.save(blog);

    return this.findOne(savedBlog.id);
  }

  async update(id: number, updateBlogDto: UpdateBlogDto) {
    const { categoryId, tagIds, ...blogData } = updateBlogDto;

    const blog = await this.findOne(id);

    // Update slug if title changed
    if (updateBlogDto.title && updateBlogDto.title !== blog.title) {
      const slug = updateBlogDto.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      const existingBlogs = await this.blogsRepository.find({ 
        where: { slug },
      });
      const existingBlog = existingBlogs.find(b => b.id !== id);
      blog.slug = existingBlog ? `${slug}-${Date.now()}` : slug;
    }

    // Handle publishing
    if (updateBlogDto.isPublished && !blog.isPublished) {
      blog.publishedAt = new Date();
    } else if (updateBlogDto.isPublished === false) {
      blog.publishedAt = null;
    }

    Object.assign(blog, blogData);

    if (categoryId !== undefined) {
      if (categoryId) {
        const category = await this.categoriesRepository.findOne({ where: { id: categoryId } });
        blog.category = category;
      } else {
        blog.category = null;
      }
    }

    if (tagIds !== undefined) {
      if (tagIds.length > 0) {
        const tags = await this.tagsRepository.findBy({ id: In(tagIds) });
        blog.tags = tags;
      } else {
        blog.tags = [];
      }
    }

    const savedBlog = await this.blogsRepository.save(blog);

    return this.findOne(savedBlog.id);
  }

  async remove(id: number) {
    const blog = await this.findOne(id);
    await this.blogsRepository.remove(blog);

    return { message: 'Blog deleted successfully' };
  }

  async getFeatured() {
    return this.blogsRepository.find({
      where: { isPublished: true, isFeatured: true },
      relations: ['category', 'tags', 'author'],
      order: { createdAt: 'DESC' },
      take: 6,
    });
  }

  async getByCategory(categorySlug: string) {
    return this.blogsRepository.find({
      where: {
        isPublished: true,
        category: { slug: categorySlug },
      },
      relations: ['category', 'tags', 'author'],
      order: { createdAt: 'DESC' },
    });
  }

  async getByTag(tagSlug: string) {
    return this.blogsRepository.find({
      where: {
        isPublished: true,
        tags: { slug: tagSlug },
      },
      relations: ['category', 'tags', 'author'],
      order: { createdAt: 'DESC' },
    });
  }

  async search(query: string) {
    return this.blogsRepository.createQueryBuilder('blog')
      .leftJoinAndSelect('blog.category', 'category')
      .leftJoinAndSelect('blog.tags', 'tags')
      .leftJoinAndSelect('blog.author', 'author')
      .where('blog.isPublished = :published', { published: true })
      .andWhere(
        '(blog.title LIKE :query OR blog.excerpt LIKE :query OR blog.content LIKE :query)',
        { query: `%${query}%` }
      )
      .orderBy('blog.createdAt', 'DESC')
      .getMany();
  }
}