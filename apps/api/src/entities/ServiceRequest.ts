import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { ClientAccount } from './ClientAccount.js';
import { Task } from './Task.js';
import { Comment } from './Comment.js';

@Entity('service_requests')
export class ServiceRequest {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => ClientAccount, (client) => client.requests, { eager: true })
  client!: ClientAccount;

  @Column()
  title!: string;

  @Column({ type: 'text' })
  description!: string;

  @Column({ default: 'brief' })
  serviceType!: string;

  @Column({ default: 'new' })
  status!: 'new' | 'in-progress' | 'review' | 'complete';

  @Column({ default: 'medium' })
  priority!: 'low' | 'medium' | 'high';

  @Column({ type: 'date', nullable: true })
  dueDate?: string;

  @Column({ nullable: true })
  assignedToUserId?: string;

  @OneToMany(() => Task, (task) => task.request)
  tasks!: Task[];

  @OneToMany(() => Comment, (comment) => comment.request)
  comments!: Comment[];

  @Column({ type: 'jsonb', nullable: true })
  activityLog?: Array<{ action: string; userId: string; timestamp: string }>;
}
