import { AppDataSource } from '@config/data-source.js';
import { FileAsset } from '../entities/FileAsset.js';
import { MediaCollection } from '../entities/MediaCollection.js';
import { Repository } from 'typeorm';

export class MediaService {
  private fileRepo: Repository<FileAsset>;
  private collectionRepo: Repository<MediaCollection>;

  constructor() {
    this.fileRepo = AppDataSource.getRepository(FileAsset);
    this.collectionRepo = AppDataSource.getRepository(MediaCollection);
  }

  listFiles(clientId: string) {
    return this.fileRepo.find({ where: { client: { id: clientId } }, relations: { tags: true, collection: true } });
  }

  async createCollection(clientId: string, name: string) {
    const collection = this.collectionRepo.create({ name, client: { id: clientId } as any });
    return this.collectionRepo.save(collection);
  }
}
