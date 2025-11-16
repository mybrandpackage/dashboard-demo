import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { ClientAccount } from './ClientAccount.js';

@Entity('report_snapshots')
export class ReportSnapshot {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => ClientAccount, (client) => client.reports, { eager: true })
  client!: ClientAccount;

  @Column({ type: 'jsonb' })
  metrics!: Record<string, number>;

  @Column({ type: 'date' })
  period!: string;
}
