import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Contact } from '../../entities/contact.entity';

export interface CreateContactDto {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

@Injectable()
export class ContactService {
  constructor(
    @InjectRepository(Contact)
    private contactRepository: Repository<Contact>,
  ) {}

  async create(createContactDto: CreateContactDto, ipAddress?: string, userAgent?: string) {
    const contact = this.contactRepository.create({
      name: createContactDto.name,
      email: createContactDto.email,
      subject: createContactDto.subject,
      message: createContactDto.message,
      ipAddress,
      userAgent,
    });

    return this.contactRepository.save(contact);
  }

  async findAll() {
    return this.contactRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number) {
    return this.contactRepository.findOne({ where: { id } });
  }

  async updateStatus(id: number, status: 'new' | 'reviewed' | 'responded') {
    await this.contactRepository.update(id, { status: status as any });
    return this.findOne(id);
  }

  async remove(id: number) {
    const contact = await this.findOne(id);
    if (contact) {
      await this.contactRepository.remove(contact);
    }
    return { message: 'Contact deleted successfully' };
  }
}