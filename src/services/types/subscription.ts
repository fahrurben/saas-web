export type SubscriptionPlan = {
  id?: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  interval: number;
  features: string;
  is_actrive: boolean;
  created_at: Date;
  updated_at: Date;
};

export type CompanySubscription = {
  id?: number;
  subscription_plan_id: number;
  subscription_plan: SubscriptionPlan;
  subscription_status: string;
  subscription_start_date: Date | null;
  subscription_end_date: Date | null;
  current_period_start: Date | null;
  current_period_end: Date | null;
  trial_end_date: Date | null;
  created_at: Date;
  updated_at: Date;
};
