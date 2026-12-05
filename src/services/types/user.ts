export type Group = {
  id: number;
  name: string;
};

export type User = {
  id?: number;
  email: string;
  first_name: string;
  last_name: string;
  full_name: string;
  is_active: boolean;
  is_verified: boolean;
  groups: Array<Group>;
  created_at: Date;
  updated_at: Date;
};

export type Profile = {
  id?: number;
  company_id: number;
  user: User;
  birthday: Date;
  gender: string;
};
