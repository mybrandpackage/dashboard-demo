import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany, JoinTable } from 'typeorm';
import { ClientAccount } from './ClientAccount.js';
import { User } from './User.js';
import { MediaCollection } from './MediaCollection.js';
import { MediaTag } from './MediaTag.js';

@Entity('files')
export class FileAsset {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  fileName!: string;

  @Column()
  url!: string;

  @Column({ type: 'int' })
  size!: number;

  @Column()
  mimeType!: string;

  @ManyToOne(() => ClientAccount, (client) => client.files, { eager: true })
  client!: ClientAccount;

  @ManyToOne(() => User, (user) => user.uploads, { eager: true })
  uploadedBy!: User;

  @ManyToOne(() => MediaCollection, (collection) => collection.files, { nullable: true })
  collection?: MediaCollection;

  @ManyToMany(() => MediaTag, (tag) => tag.files, { cascade: true })
  @JoinTable({ name: 'file_tags' })
  tags!: MediaTag[];

  @Column({ type: 'jsonb', nullable: true })
  metadata?: Record<string, unknown>;

  @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  createdAt!: Date;
}
