import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany, JoinTable, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Category } from './category.entity';
import { Tag } from './tag.entity';
import { User } from './user.entity';

export enum WorkshopLevel {
  BEGINNER = 'beginner',
  INTERMEDIATE = 'intermediate',
  ADVANCED = 'advanced',
}

export enum WorkshopType {
  ONLINE = 'online',
  OFFLINE = 'offline',
  HYBRID = 'hybrid',
}

@Entity('workshops')
export class Workshop {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ unique: true })
  slug: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'longtext' })
  content: string;

  @Column({ nullable: true })
  featuredImage: string;

  @Column({ type: 'enum', enum: WorkshopLevel, default: WorkshopLevel.BEGINNER })
  level: WorkshopLevel;

  @Column({ type: 'enum', enum: WorkshopType, default: WorkshopType.ONLINE })
  type: WorkshopType;

  @Column({ type: 'datetime' })
  startDate: Date;

  @Column({ type: 'datetime' })
  endDate: Date;

  @Column({ default: 0 })
  duration: number; // in hours

  @Column({ nullable: true })
  location: string;

  @Column({ nullable: true })
  meetingLink: string;

  @Column({ nullable: true })
  registrationLink: string;

  @Column({ default: 0 })
  maxParticipants: number;

  @Column({ default: 0 })
  currentParticipants: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  price: number;

  @Column({ type: 'json', nullable: true })
  prerequisites: string[];

  @Column({ type: 'json', nullable: true })
  topics: string[];

  @Column({ default: false })
  isPublished: boolean;

  @Column({ default: false })
  isFeatured: boolean;

  @Column({ type: 'json', nullable: true })
  seoMeta: {
    title?: string;
    description?: string;
    keywords?: string[];
  };

  @ManyToOne(() => Category, category => category.workshops, { eager: true })
  category: Category;

  @ManyToMany(() => Tag, tag => tag.workshops, { eager: true })
  @JoinTable({ name: 'workshop_tags' })
  tags: Tag[];

  @ManyToOne(() => User, { eager: true })
  instructor: User;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}