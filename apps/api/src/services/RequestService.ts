import { AppDataSource } from '@config/data-source.js';
import { ServiceRequest } from '../entities/ServiceRequest.js';
import { Repository } from 'typeorm';

export class RequestService {
  private repo: Repository<ServiceRequest>;

  constructor() {
    this.repo = AppDataSource.getRepository(ServiceRequest);
  }

  listByClient(clientId: string) {
    return this.repo.find({ where: { client: { id: clientId } }, relations: { tasks: true, comments: true } });
  }

  async create(data: Partial<ServiceRequest>) {
    const entity = this.repo.create(data);
    return this.repo.save(entity);
  }

  async update(id: string, data: Partial<ServiceRequest>) {
    await this.repo.update({ id }, data);
    return this.repo.findOne({ where: { id }, relations: { tasks: true, comments: true } });
  }
}
