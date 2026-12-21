export type Role = "admin" | "donor" | "volunteer";
export type UserStatus = "active" | "blocked";
export type RequestStatus = "pending" | "inprogress" | "done" | "canceled";

export interface User {
  _id: string;
  name: string;
  email: string;
  avatar?: string;
  bloodGroup: string;
  district: string;
  upazila: string;
  role: Role;
  status: UserStatus;
}

export interface DonationRequest {
  _id: string;
  requester: string;
  requesterName: string;
  requesterEmail: string;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  hospitalName: string;
  fullAddress: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
  requestMessage: string;
  status: RequestStatus;
  donor?: { name: string; email: string };
  createdAt: string;
}

export interface Paged<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface Funding {
  _id: string;
  userName: string;
  userEmail: string;
  amount: number;
  currency: string;
  createdAt: string;
}
