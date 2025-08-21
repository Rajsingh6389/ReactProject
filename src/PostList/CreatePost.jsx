import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import content from "../appwrite/content";
import AuthService from "../appwrite/auth";

function generateSlug(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export default function CreatePost() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchUser() {
      const curUser = await AuthService.getCurrentUser();
      if (curUser) setUserId(curUser.$id);
    }
    fetchUser();
  }, []);

  const onSubmit = async (data) => {
    if (!userId) {
      setMessage({ type: "error", text: "You must be logged in to create a post" });
      return;
    }
    setLoading(true);
    try {
      const slug = generateSlug(data.title);
      await content.CreatePost({
        ...data,
        userId,
        likes: [],
      });
      setMessage({ type: "success", text: "Post created successfully!" });
      reset();
      setImagePreview("");
      navigate("/");
    } catch (error) {
      console.error("Post Not Created", error);
      setMessage({ type: "error", text: "Failed to create post" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 overflow-hidden">
      {/* Animated Background Circles */}
      <motion.div 
        className="absolute w-[800px] h-[800px] bg-white opacity-10 rounded-full top-[-200px] left-[-200px]"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
      />
      <motion.div 
        className="absolute w-[600px] h-[600px] bg-white opacity-20 rounded-full bottom-[-150px] right-[-150px]"
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 80, ease: "linear" }}
      />

      <motion.form
        onSubmit={handleSubmit(onSubmit)}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative bg-white shadow-2xl rounded-3xl p-10 w-full max-w-lg space-y-6 z-10"
      >
        <h1 className="text-3xl font-bold text-center text-gray-800">Create New Post</h1>

        {message && (
          <p className={`text-center font-medium ${message.type === "success" ? "text-green-600" : "text-red-600"}`}>
            {message.text}
          </p>
        )}

        <input
          type="text"
          placeholder="Title"
          {...register("title", { required: true })}
          className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none"
        />
        {errors.title && <p className="text-red-500 text-sm">Title is required</p>}

        <textarea
          placeholder="Content"
          {...register("content", { required: true, maxLength: { value: 1000, message: "Max 1000 characters" } })}
          rows={5}
          className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none"
        />
        {errors.content && <p className="text-red-500 text-sm">{errors.content.message || "Content is required"}</p>}

        <input
          type="text"
          placeholder="Image URL"
          {...register("featuredimage", { required: true })}
          onChange={(e) => setImagePreview(e.target.value)}
          className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none"
        />
        {errors.featuredimage && <p className="text-red-500 text-sm">Image URL is required</p>}
        {imagePreview && (
          <img
            src={imagePreview}
            alt="preview"
            className="mt-3 w-full h-52 object-cover rounded-xl border border-gray-200 shadow-md"
          />
        )}

        <select
          {...register("status", { required: true })}
          className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none"
        >
          <option value="">Select status...</option>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
        {errors.status && <p className="text-red-500 text-sm">Status is required</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-3 bg-purple-600 text-white p-3 rounded-xl hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? <Loader2 className="animate-spin" /> : "Create Post"}
        </button>
      </motion.form>
    </div>
  );
}
