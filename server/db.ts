
import mongoose from 'mongoose';

if (!process.env.MONGO_URI) {
  throw new Error(
    "MONGO_URI must be set. Did you forget to set the MongoDB connection string?",
  );
}

const MONGO_URI = process.env.MONGO_URI;
const DB_NAME = process.env.DB_NAME || "blogDB";

export async function connectToDatabase() {
  try {
    await mongoose.connect(MONGO_URI, {
      dbName: DB_NAME,
    });
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
}

// Post Schema
const postSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  content: { type: String, required: true },
  excerpt: String,
  category: { type: String, required: true },
  tags: { type: [String], default: [] },
  status: { type: String, required: true, default: "draft" },
  imageUrl: String,
  viewCount: { type: Number, default: 0 },
}, {
  timestamps: true, // This creates createdAt and updatedAt automatically
});

// Contact Submission Schema
const contactSubmissionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  isRead: { type: Boolean, default: false },
}, {
  timestamps: true,
});

export const Post = mongoose.model('Post', postSchema);
export const ContactSubmission = mongoose.model('ContactSubmission', contactSubmissionSchema);
