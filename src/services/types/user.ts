export type User = {
  id?: number;
  email: string;
  first_name: string;
  last_name: string;
  full_name: string;
  is_active: boolean;
  is_verified: boolean;
  created_at: Date;
  updated_at: Date;
};
