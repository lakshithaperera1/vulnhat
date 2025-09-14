import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany, JoinTable, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Category } from './category.entity';
import { Tag } from './tag.entity';
import { User } from './user.entity';

export enum CTFStatus {
  UPCOMING = 'upcoming',
  ONGOING = 'ongoing',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export enum CTFDifficulty {
  BEGINNER = 'beginner',
  INTERMEDIATE = 'intermediate',
  ADVANCED = 'advanced',
  EXPERT = 'expert',
}

@Entity('ctf_events')
export class CTFEvent {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ unique: true })
  slug: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'longtext', nullable: true })
  content: string;

  @Column({ nullable: true })
  featuredImage: string;

  @Column({ type: 'enum', enum: CTFStatus, default: CTFStatus.UPCOMING })
  status: CTFStatus;

  @Column({ type: 'enum', enum: CTFDifficulty, default: CTFDifficulty.BEGINNER })
  difficulty: CTFDifficulty;

  @Column({ type: 'datetime' })
  startDate: Date;

  @Column({ type: 'datetime' })
  endDate: Date;

  @Column({ default: 0 })
  maxParticipants: number;

  @Column({ default: 0 })
  currentParticipants: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  prizePool: number;

  @Column({ nullable: true })
  registrationLink: string;

  @Column({ nullable: true })
  platformUrl: string;

  @Column({ type: 'json', nullable: true })
  rules: string[];

  @Column({ type: 'json', nullable: true })
  categories: string[];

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
  @JoinTable({ name: 'ctf_tags' })
  tags: Tag[];

  @ManyToOne(() => User, { eager: true })
  organizer: User;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}