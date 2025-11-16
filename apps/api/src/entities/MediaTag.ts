import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm';
import { FileAsset } from './FileAsset.js';

@Entity('media_tags')
export class MediaTag {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  name!: string;

  @ManyToMany(() => FileAsset, (file) => file.tags)
  files!: FileAsset[];
}
