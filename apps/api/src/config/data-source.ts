import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { env } from './env.js';
import { User } from '../entities/User.js';
import { ClientAccount } from '../entities/ClientAccount.js';
import { SubscriptionPlan } from '../entities/SubscriptionPlan.js';
import { ClientSubscription } from '../entities/ClientSubscription.js';
import { ServiceRequest } from '../entities/ServiceRequest.js';
import { Task } from '../entities/Task.js';
import { Comment } from '../entities/Comment.js';
import { FileAsset } from '../entities/FileAsset.js';
import { MediaCollection } from '../entities/MediaCollection.js';
import { MediaTag } from '../entities/MediaTag.js';
import { Notification } from '../entities/Notification.js';
import { ReportSnapshot } from '../entities/ReportSnapshot.js';

export const AppDataSource = new DataSource({
  type: 'postgres',
  url: env.databaseUrl,
  entities: [
    User,
    ClientAccount,
    SubscriptionPlan,
    ClientSubscription,
    ServiceRequest,
    Task,
    Comment,
    FileAsset,
    MediaCollection,
    MediaTag,
    Notification,
    ReportSnapshot,
  ],
  synchronize: true,
  logging: env.nodeEnv !== 'production',
});
