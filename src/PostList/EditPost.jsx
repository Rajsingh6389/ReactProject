import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import content from "../appwrite/content";
import AuthService from "../appwrite/auth";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, setValue, formState: { errors }, reset } = useForm();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [user, setUser] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  useEffect(() => {
    async function fetchPost() {
      try {
        const curUser = await AuthService.getCurrentUser();
        setUser(curUser);

        const res = await content.GetPost(id);
        if (!res) return navigate("/");

        if (curUser.$id !== res.userId) {
          alert("You cannot edit this post!");
          return navigate("/");
        }

        setPost(res);
        setValue("title", res.title);
        setValue("content", res.content);
        setValue("featuredimage", res.featuredimage);
        setValue("status", res.status);
        setImagePreview(res.featuredimage);
      } catch (error) {
        console.error("Error fetching post", error);
      } finally {
        setLoading(false);
      }
    }
    fetchPost();
  }, [id, navigate, setValue]);

  const generateSlug = (title) =>
    title.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      const slug = generateSlug(data.title);
      await content.UpdatePost(post.$id, { ...data, slug });
      alert("Post updated successfully!");
      navigate(`/post/${post.$id}`);
    } catch (error) {
      console.error("Failed to update post", error);
      alert("Failed to update post");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader2 className="animate-spin mx-auto mt-20" />;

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
        <h1 className="text-3xl font-bold text-center text-gray-800">Edit Post</h1>

        <input
          type="text"
          placeholder="Title"
          {...register("title", { required: true })}
          className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none"
        />
        {errors.title && <p className="text-red-500 text-sm">Title is required</p>}

        <textarea
          placeholder="Content"
          {...register("content", { required: true, maxLength: { value: 1000, message: "Content cannot exceed 1000 characters" } })}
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
        {imagePreview && <img src={imagePreview} alt="preview" className="mt-3 w-full h-48 object-cover rounded-xl border border-gray-200 shadow-md" />}

        <select {...register("status", { required: true })} className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none">
          <option value="">Select status...</option>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
        {errors.status && <p className="text-red-500 text-sm">Status is required</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full flex items-center justify-center gap-3 bg-purple-600 text-white p-3 rounded-xl hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {submitting ? <Loader2 className="animate-spin" /> : "Update Post"}
        </button>
      </motion.form>
    </div>
  );
}
