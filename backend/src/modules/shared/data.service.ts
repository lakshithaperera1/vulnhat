import { Injectable } from '@nestjs/common';

@Injectable()
export class DataService {
  private ctfEvents: any[] = [];
  private workshops: any[] = [];

  // CTF Events
  addCTFEvent(ctfEvent: any) {
    this.ctfEvents.push(ctfEvent);
    return ctfEvent;
  }

  getCTFEvents() {
    return [...this.ctfEvents]; // Return copy to prevent direct modification
  }

  updateCTFEvent(id: number, updateData: any) {
    const index = this.ctfEvents.findIndex(c => c.id === id);
    if (index !== -1) {
      this.ctfEvents[index] = { ...this.ctfEvents[index], ...updateData };
      return this.ctfEvents[index];
    }
    return null;
  }

  deleteCTFEvent(id: number) {
    const index = this.ctfEvents.findIndex(c => c.id === id);
    if (index !== -1) {
      this.ctfEvents.splice(index, 1);
      return true;
    }
    return false;
  }

  findCTFEvent(id: number) {
    return this.ctfEvents.find(c => c.id === id);
  }

  // Workshops
  addWorkshop(workshop: any) {
    this.workshops.push(workshop);
    return workshop;
  }

  getWorkshops() {
    return [...this.workshops]; // Return copy to prevent direct modification
  }

  updateWorkshop(id: number, updateData: any) {
    const index = this.workshops.findIndex(w => w.id === id);
    if (index !== -1) {
      this.workshops[index] = { ...this.workshops[index], ...updateData };
      return this.workshops[index];
    }
    return null;
  }

  deleteWorkshop(id: number) {
    const index = this.workshops.findIndex(w => w.id === id);
    if (index !== -1) {
      this.workshops.splice(index, 1);
      return true;
    }
    return false;
  }

  findWorkshop(id: number) {
    return this.workshops.find(w => w.id === id);
  }
}