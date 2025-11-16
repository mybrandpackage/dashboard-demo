import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToMany } from 'typeorm';
import { ServiceRequest } from './ServiceRequest.js';
import { FileAsset } from './FileAsset.js';
import { MediaCollection } from './MediaCollection.js';
import { ReportSnapshot } from './ReportSnapshot.js';
import { User } from './User.js';
import { ClientSubscription } from './ClientSubscription.js';

@Entity('client_accounts')
export class ClientAccount {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column({ type: 'varchar', default: 'diy' })
  tier!: 'diy' | 'premium';

  @Column({ nullable: true })
  website?: string;

  @Column({ nullable: true })
  industry?: string;

  @Column({ type: 'jsonb', nullable: true })
  settings?: Record<string, unknown>;

  @OneToMany(() => ServiceRequest, (request) => request.client)
  requests!: ServiceRequest[];

  @OneToMany(() => FileAsset, (file) => file.client)
  files!: FileAsset[];

  @OneToMany(() => MediaCollection, (collection) => collection.client)
  collections!: MediaCollection[];

  @OneToMany(() => ReportSnapshot, (report) => report.client)
  reports!: ReportSnapshot[];

  @OneToMany(() => ClientSubscription, (subscription) => subscription.client)
  subscriptions!: ClientSubscription[];

  @ManyToMany(() => User, (user) => user.clients)
  users!: User[];

  @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  createdAt!: Date;
}
