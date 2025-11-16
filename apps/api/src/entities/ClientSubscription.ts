import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { ClientAccount } from './ClientAccount.js';
import { SubscriptionPlan } from './SubscriptionPlan.js';

@Entity('client_subscriptions')
export class ClientSubscription {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => ClientAccount, (client) => client.subscriptions, { eager: true })
  client!: ClientAccount;

  @ManyToOne(() => SubscriptionPlan, (plan) => plan.clientSubscriptions, { eager: true })
  plan!: SubscriptionPlan;

  @Column({ type: 'date' })
  startDate!: string;

  @Column({ type: 'date', nullable: true })
  renewalDate?: string;

  @Column({ type: 'numeric', default: 0 })
  pricePerPeriod!: number;

  @Column({ default: 'active' })
  status!: 'active' | 'paused' | 'canceled';
}
