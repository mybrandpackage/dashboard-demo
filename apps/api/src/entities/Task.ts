import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { ServiceRequest } from './ServiceRequest.js';

@Entity('tasks')
export class Task {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => ServiceRequest, (request) => request.tasks, { eager: true })
  request!: ServiceRequest;

  @Column()
  title!: string;

  @Column({ default: 'todo' })
  status!: 'todo' | 'doing' | 'done';

  @Column({ nullable: true })
  assigneeId?: string;

  @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  createdAt!: Date;
}
