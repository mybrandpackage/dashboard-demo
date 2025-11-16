import { AppDataSource } from '@config/data-source.js';
import { ClientAccount } from '../entities/ClientAccount.js';
import { Repository } from 'typeorm';

export class ClientService {
  private repo: Repository<ClientAccount>;

  constructor() {
    this.repo = AppDataSource.getRepository(ClientAccount);
  }

  list() {
    return this.repo.find({ relations: { subscriptions: true, users: true } });
  }

  getById(id: string) {
    return this.repo.findOne({ where: { id }, relations: { subscriptions: true, users: true, requests: true } });
  }

  async create(payload: Partial<ClientAccount>) {
    const client = this.repo.create(payload);
    return this.repo.save(client);
  }
}
