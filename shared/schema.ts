
import { z } from "zod";
import mongoose from "mongoose";

// User schema for authentication (if needed)
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

export const User = mongoose.model('User', userSchema);

// Zod validation schemas
export const insertUserSchema = z.object({
  username: z.string(),
  password: z.string(),
});

export const insertPostSchema = z.object({
  title: z.string(),
  slug: z.string(),
  content: z.string(),
  excerpt: z.string().optional(),
  readTime: z.string().default("5 min read"),
  category: z.string().default("General"),
  tags: z.array(z.string()).default([]),
  status: z.string().default("published"),
});

export const updatePostSchema = insertPostSchema.extend({
  id: z.string(),
});

export const contactSubmissionSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email is required"),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(1, "Message is required"),
});

// TypeScript types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = {
  _id: string;
  username: string;
  password: string;
};

export type Post = {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  category: string;
  tags: string[];
  status: string;
  imageUrl?: string;
  viewCount: number;
  createdAt: Date;
  updatedAt: Date;
};

export type InsertPost = z.infer<typeof insertPostSchema>;
export type UpdatePost = z.infer<typeof updatePostSchema>;

export type ContactSubmission = {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: Date;
  isRead: boolean;
};
