import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ClientSubscription } from './ClientSubscription.js';

@Entity('subscription_plans')
export class SubscriptionPlan {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column({ nullable: true })
  description?: string;

  @Column({ type: 'numeric', default: 0 })
  pricePerPeriod!: number;

  @Column({ default: true })
  active!: boolean;

  @Column({ type: 'varchar', default: 'diy' })
  planType!: 'diy' | 'premium';

  @Column({ type: 'jsonb', nullable: true })
  metadata?: Record<string, unknown>;

  @OneToMany(() => ClientSubscription, (subscription) => subscription.plan)
  clientSubscriptions!: ClientSubscription[];
}
