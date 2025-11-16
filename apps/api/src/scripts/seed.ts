import { AppDataSource } from '@config/data-source.js';
import { hashPassword } from '@utils/password.js';
import { User } from '../entities/User.js';
import { ClientAccount } from '../entities/ClientAccount.js';
import { SubscriptionPlan } from '../entities/SubscriptionPlan.js';
import { ClientSubscription } from '../entities/ClientSubscription.js';
import { ServiceRequest } from '../entities/ServiceRequest.js';
import { ReportSnapshot } from '../entities/ReportSnapshot.js';

async function main() {
  await AppDataSource.initialize();

  const userRepo = AppDataSource.getRepository(User);
  const clientRepo = AppDataSource.getRepository(ClientAccount);
  const planRepo = AppDataSource.getRepository(SubscriptionPlan);
  const subscriptionRepo = AppDataSource.getRepository(ClientSubscription);
  const requestRepo = AppDataSource.getRepository(ServiceRequest);
  const reportRepo = AppDataSource.getRepository(ReportSnapshot);

  const owner = userRepo.create({
    email: 'owner@mybrandpackage.com',
    passwordHash: await hashPassword('password123'),
    role: 'owner',
    displayName: 'Owner',
    status: 'active',
  });
  const admin = userRepo.create({
    email: 'admin@mybrandpackage.com',
    passwordHash: await hashPassword('password123'),
    role: 'admin',
    displayName: 'Admin',
    status: 'active',
  });

  const diyPlan = planRepo.create({ name: 'DIY Essential', planType: 'diy', pricePerPeriod: 249, description: 'Self service marketing hub' });
  const premiumPlan = planRepo.create({ name: 'Premium Campaign', planType: 'premium', pricePerPeriod: 4999, description: 'Done for you campaigns' });

  const diyClient = clientRepo.create({ name: 'DIY Rockets', tier: 'diy', industry: 'Ecommerce' });
  const premiumClient = clientRepo.create({ name: 'Premium Labs', tier: 'premium', industry: 'Healthcare' });

  await userRepo.save([owner, admin]);
  await planRepo.save([diyPlan, premiumPlan]);
  await clientRepo.save([diyClient, premiumClient]);

  const diySubscription = subscriptionRepo.create({
    client: diyClient,
    plan: diyPlan,
    startDate: '2024-01-01',
    renewalDate: '2025-01-01',
    pricePerPeriod: 249,
    status: 'active',
  });
  const premiumSubscription = subscriptionRepo.create({
    client: premiumClient,
    plan: premiumPlan,
    startDate: '2024-01-01',
    renewalDate: '2024-04-01',
    pricePerPeriod: 4999,
    status: 'active',
  });

  await subscriptionRepo.save([diySubscription, premiumSubscription]);

  const request = requestRepo.create({
    client: premiumClient,
    title: 'Spring Campaign Refresh',
    description: 'Need refreshed landing page hero assets',
    priority: 'high',
    status: 'in-progress',
  });

  await requestRepo.save(request);

  const report = reportRepo.create({ client: diyClient, period: '2024-03-01', metrics: { leads: 45, conversionRate: 3.4 } });
  await reportRepo.save(report);

  console.log('Seed complete');
  await AppDataSource.destroy();
}

main().catch(async (error) => {
  console.error(error);
  await AppDataSource.destroy();
  process.exit(1);
});
