export interface AdminUser {
  user_id: string | null;
  email: string | null;
}

export interface AdminBusinessRow {
  id: string;
  business_name: string | null;
  industry: string | null;
  phone: string | null;
  user_id: string | null;
  updated_at: string | null;
}

export interface AdminOverview {
  totals: {
    businesses: number;
    conversations: number;
    admins: number;
  };
  admins: AdminUser[];
  businesses: AdminBusinessRow[];
}

export type UserAccessStatus = "pending" | "approved" | "rejected";

export interface UserAccessRow {
  id: string;
  email: string;
  user_id: string | null;
  approved: boolean;
  status: UserAccessStatus;
  created_at: string;
  approved_at: string | null;
  approved_by: string | null;
}

export type UserAccessAction = "approve" | "reject";

export interface AdminBusinessUser {
  businessId: string;
  userId: string | null;
  userName: string | null;
  businessName: string | null;
  email: string | null;
  accessId: string | null;
  approved: boolean;
  status: UserAccessStatus | "none";
  createdAt: string | null;
  updatedAt: string | null;
}
