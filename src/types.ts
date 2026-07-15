/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = "buyer" | "agent" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  image: string;
  phone?: string;
  createdAt: string;
  savedProperties: string[]; // List of property IDs
  isVerified: boolean;
}

export type PropertyType = "apartment" | "house" | "villa" | "commercial";
export type FurnishedStatus = "fully" | "semi" | "unfurnished";

export interface PropertyLocation {
  lat: number;
  lng: number;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  type: "buy" | "rent";
  city: string;
  address: string;
  images: string[];
  bedrooms: number;
  bathrooms: number;
  area: number; // in sqft
  propertyType: PropertyType;
  furnished: FurnishedStatus;
  ownerId: string;
  ownerName: string;
  ownerPhone: string;
  location: PropertyLocation;
  views: number;
  leads: number;
  createdAt: string;
  virtualTourDesc?: string;
  reviews?: Review[];
}

export interface Booking {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  userEmail: string;
  propertyId: string;
  propertyTitle: string;
  visitDate: string;
  status: "pending" | "approved" | "rejected";
  notes?: string;
  createdAt: string;
}

export interface Payment {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  paymentId: string;
  status: "success" | "pending" | "failed";
  propertyId: string;
  propertyTitle: string;
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  senderName: string;
  content: string;
  createdAt: string;
  isAi?: boolean;
}

export interface Review {
  id: string;
  propertyId: string;
  userId: string;
  userName: string;
  rating: number; // 1-5
  comment: string;
  createdAt: string;
}

export interface CMSConfig {
  heroTitle: string;
  heroSubtitle: string;
  announcement: string;
}
