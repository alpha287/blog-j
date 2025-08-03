import type { Express } from "express";
import { createServer, type Server } from "http";
import { Post, ContactSubmission } from "./db";
import {
  contactSubmissionSchema,
  insertPostSchema,
  updatePostSchema,
} from "@shared/schema";
import fs from "fs";
import path from "path";
import { z } from "zod";

export function registerRoutes(app: Express): Server {
  // Get all posts
  app.get("/api/posts", async (req, res) => {
    try {
      const posts = await Post.find({ status: "published" }).sort({
        createdAt: -1,
      });
      res.json(posts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch posts" });
    }
  });

  // Get single post by slug
  app.get("/api/posts/:slug", async (req, res) => {
    try {
      const post = await Post.findOne({ slug: req.params.slug });
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }

      // Increment view count
      await Post.findByIdAndUpdate(post._id, { $inc: { viewCount: 1 } });

      res.json(post);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch post" });
    }
  });

  // Create new post
  app.post("/api/posts", async (req, res) => {
    try {
      const validatedData = insertPostSchema.parse(req.body);
      const post = new Post(validatedData);
      await post.save();
      res.status(201).json(post);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: error.message });
      } else {
        res.status(500).json({ message: "Failed to create post" });
      }
    }
  });

  // Update post
  app.put("/api/posts/:id", async (req, res) => {
    try {
      const validatedData = updatePostSchema.parse({
        ...req.body,
        id: req.params.id,
      });
      const post = await Post.findByIdAndUpdate(req.params.id, validatedData, {
        new: true,
        runValidators: true,
      });

      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }

      res.json(post);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: error.message });
      } else {
        res.status(500).json({ message: "Failed to update post" });
      }
    }
  });

  // Delete post
  app.delete("/api/posts/:id", async (req, res) => {
    try {
      const post = await Post.findByIdAndDelete(req.params.id);
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      res.json({ message: "Post deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete post" });
    }
  });

  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = contactSubmissionSchema.parse(req.body);
      const submission = new ContactSubmission(validatedData);
      await submission.save();
      res.status(201).json({ message: "Message sent successfully" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: error.message });
      } else {
        res.status(500).json({ message: "Failed to send message" });
      }
    }
  });

  // Get contact submissions (admin)
  app.get("/api/contact", async (req, res) => {
    try {
      const submissions = await ContactSubmission.find().sort({
        createdAt: -1,
      });
      res.json(submissions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch submissions" });
    }
  });

  // Mark contact submission as read
  app.patch("/api/contact/:id", async (req, res) => {
    try {
      const submission = await ContactSubmission.findByIdAndUpdate(
        req.params.id,
        { isRead: true },
        { new: true },
      );

      if (!submission) {
        return res.status(404).json({ message: "Submission not found" });
      }

      res.json(submission);
    } catch (error) {
      res.status(500).json({ message: "Failed to update submission" });
    }
  });

  // Admin login
  app.post("/api/admin/login", (req, res) => {
    const { password } = req.body;
    const adminPassword = process.env.ADMIN_PASSWORD || "admin123";
    
    if (password === adminPassword) {
      res.json({ success: true, message: "Login successful" });
    } else {
      res.status(401).json({ message: "Invalid password" });
    }
  });

  // Admin routes - Get all posts (including drafts)
  app.get("/api/admin/posts", async (req, res) => {
    try {
      const posts = await Post.find().sort({ createdAt: -1 });
      res.json(posts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch posts" });
    }
  });

  // Admin - Delete post
  app.delete("/api/admin/posts/:id", async (req, res) => {
    try {
      const post = await Post.findByIdAndDelete(req.params.id);
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      res.json({ message: "Post deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete post" });
    }
  });

  // Admin - Get contact submissions
  app.get("/api/admin/contact-submissions", async (req, res) => {
    try {
      const submissions = await ContactSubmission.find().sort({ createdAt: -1 });
      res.json(submissions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch submissions" });
    }
  });

  // Admin - Get unread contact submissions count
  app.get("/api/admin/contact-submissions/unread-count", async (req, res) => {
    try {
      const count = await ContactSubmission.countDocuments({ isRead: false });
      res.json({ count });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch unread count" });
    }
  });

  // Admin - Mark contact submission as read
  app.patch("/api/admin/contact-submissions/:id/read", async (req, res) => {
    try {
      const submission = await ContactSubmission.findByIdAndUpdate(
        req.params.id,
        { isRead: true },
        { new: true }
      );

      if (!submission) {
        return res.status(404).json({ message: "Submission not found" });
      }

      res.json(submission);
    } catch (error) {
      res.status(500).json({ message: "Failed to update submission" });
    }
  });

  // Admin - Delete contact submission
  app.delete("/api/admin/contact-submissions/:id", async (req, res) => {
    try {
      const submission = await ContactSubmission.findByIdAndDelete(req.params.id);
      if (!submission) {
        return res.status(404).json({ message: "Submission not found" });
      }
      res.json({ message: "Submission deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete submission" });
    }
  });

  // Admin - Get basic stats
  app.get("/api/admin/stats", async (req, res) => {
    try {
      const totalPosts = await Post.countDocuments();
      const publishedPosts = await Post.countDocuments({ status: "published" });
      const totalSubmissions = await ContactSubmission.countDocuments();
      const unreadSubmissions = await ContactSubmission.countDocuments({ isRead: false });

      res.json({
        totalPosts,
        publishedPosts,
        totalSubmissions,
        unreadSubmissions
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  // Load markdown posts
  app.get("/api/markdown-posts", (req, res) => {
    try {
      const postsDir = path.join(process.cwd(), "posts");
      const files = fs
        .readdirSync(postsDir)
        .filter((file) => file.endsWith(".md"));

      const posts = files.map((file) => {
        const content = fs.readFileSync(path.join(postsDir, file), "utf-8");
        const slug = file.replace(".md", "");
        return { slug, content };
      });

      res.json(posts);
    } catch (error) {
      res.status(500).json({ message: "Failed to load markdown posts" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
