import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, JoinTable, OneToMany } from 'typeorm';
import { ClientAccount } from './ClientAccount.js';
import { Comment } from './Comment.js';
import { FileAsset } from './FileAsset.js';

export type UserRole =
  | 'owner'
  | 'admin'
  | 'sub-user'
  | 'diy-account-owner'
  | 'diy-team-member'
  | 'premium-client'
  | 'premium-client-team-member';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  passwordHash!: string;

  @Column({ default: 'inactive' })
  status!: 'active' | 'inactive';

  @Column({ type: 'varchar' })
  role!: UserRole;

  @Column({ nullable: true })
  displayName?: string;

  @ManyToMany(() => ClientAccount, (client) => client.users, { cascade: true })
  @JoinTable({ name: 'user_clients' })
  clients!: ClientAccount[];

  @OneToMany(() => Comment, (comment) => comment.author)
  comments!: Comment[];

  @OneToMany(() => FileAsset, (file) => file.uploadedBy)
  uploads!: FileAsset[];

  @Column({ type: 'jsonb', nullable: true })
  metadata?: Record<string, unknown>;

  @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  createdAt!: Date;

  @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  updatedAt!: Date;
}
