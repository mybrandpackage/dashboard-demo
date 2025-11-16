import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { ClientAccount } from './ClientAccount.js';
import { FileAsset } from './FileAsset.js';

@Entity('media_collections')
export class MediaCollection {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @ManyToOne(() => ClientAccount, (client) => client.collections, { eager: true })
  client!: ClientAccount;

  @OneToMany(() => FileAsset, (file) => file.collection)
  files!: FileAsset[];

  @Column({ type: 'text', nullable: true })
  description?: string;
}
