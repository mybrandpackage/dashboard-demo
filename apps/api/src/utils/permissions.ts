import { UserRole } from '../entities/User.js';

type RoleMatrix = Record<UserRole, UserRole[]>;

export const roleHierarchy: RoleMatrix = {
  owner: ['owner', 'admin', 'sub-user', 'diy-account-owner', 'diy-team-member', 'premium-client', 'premium-client-team-member'],
  admin: ['admin', 'sub-user', 'premium-client', 'premium-client-team-member'],
  'sub-user': ['sub-user'],
  'diy-account-owner': ['diy-account-owner', 'diy-team-member'],
  'diy-team-member': ['diy-team-member'],
  'premium-client': ['premium-client', 'premium-client-team-member'],
  'premium-client-team-member': ['premium-client-team-member'],
};

export const canAccessRole = (role: UserRole, target: UserRole) => roleHierarchy[role].includes(target);
