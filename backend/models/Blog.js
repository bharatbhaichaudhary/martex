import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    summary: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      required: true,
      default: "Martex Team",
    },
    imageUrl: {
      type: String,
      required: true,
      default: "https://martex-tailwindcss.ibthemespro.com/images/blog/post-8-img.jpg",
    },
    date: {
      type: String,
      required: true, // e.g. 'Apr 28, 2026'
    },
  },
  {
    timestamps: true,
  }
);

const Blog = mongoose.model("Blog", blogSchema);

export default Blog;
