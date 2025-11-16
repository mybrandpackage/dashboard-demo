import { AppDataSource } from '@config/data-source.js';
import { User } from '../entities/User.js';
import { hashPassword, verifyPassword } from '@utils/password.js';
import { signAccessToken, signRefreshToken } from '@utils/token.js';
import { Repository } from 'typeorm';

export class AuthService {
  private userRepo: Repository<User>;

  constructor() {
    this.userRepo = AppDataSource.getRepository(User);
  }

  async registerDIYOwner(email: string, password: string, displayName?: string) {
    const existing = await this.userRepo.findOne({ where: { email } });
    if (existing) throw new Error('Email already registered');
    const passwordHash = await hashPassword(password);
    const user = this.userRepo.create({
      email,
      passwordHash,
      role: 'diy-account-owner',
      displayName,
      status: 'active',
    });
    await this.userRepo.save(user);
    return user;
  }

  async login(email: string, password: string) {
    const user = await this.userRepo.findOne({ where: { email }, relations: { clients: true } });
    if (!user) throw new Error('Invalid credentials');
    const valid = await verifyPassword(password, user.passwordHash);
    if (!valid) throw new Error('Invalid credentials');
    const payload = { sub: user.id, role: user.role, email: user.email };
    return {
      accessToken: signAccessToken(payload),
      refreshToken: signRefreshToken(payload),
      user,
    };
  }
}
