import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { ServiceRequest } from './ServiceRequest.js';
import { Task } from './Task.js';
import { User } from './User.js';

@Entity('comments')
export class Comment {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => User, (user) => user.comments, { eager: true })
  author!: User;

  @ManyToOne(() => ServiceRequest, (request) => request.comments, { nullable: true })
  request?: ServiceRequest;

  @ManyToOne(() => Task, { nullable: true })
  task?: Task;

  @Column({ type: 'text' })
  body!: string;

  @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  createdAt!: Date;
}
