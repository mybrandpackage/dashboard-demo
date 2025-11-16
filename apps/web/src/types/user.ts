export type UserRole =
  | 'owner'
  | 'admin'
  | 'sub-user'
  | 'diy-account-owner'
  | 'diy-team-member'
  | 'premium-client'
  | 'premium-client-team-member';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  displayName?: string;
}
