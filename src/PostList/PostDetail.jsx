import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import content from "../appwrite/content";
import AuthService from "../appwrite/auth";
import { motion } from "framer-motion";
import Loader from "../Component/Loader";

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchData() {
      try {
        const curUser = await AuthService.getCurrentUser().catch(() => null);
        setUser(curUser);

        const res = await content.GetPost(id);
        setPost(res);
      } catch (error) {
        console.error("Error fetching post", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [id]);

  if (loading) return <Loader />;
  if (!post) return <p className="text-center text-red-500 mt-20">Post not found.</p>;

  const handleLike = async () => {
    if (!user) return;

    const newLikes = post.likes?.includes(user.$id)
      ? post.likes.filter((uid) => uid !== user.$id)
      : [...(post.likes || []), user.$id];

    await content.UpdatePost(post.$id, { likes: newLikes });
    setPost({ ...post, likes: newLikes });
  };

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this post?")) {
      await content.DeleteDocument(post.$id);
      navigate("/");
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 p-6 flex items-center justify-center">
      {/* Animated Background Shapes */}
      <motion.div
        className="absolute w-[700px] h-[700px] bg-purple-200 opacity-20 rounded-full top-[-250px] left-[-200px]"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
      />
      <motion.div
        className="absolute w-[500px] h-[500px] bg-pink-200 opacity-20 rounded-full bottom-[-150px] right-[-150px]"
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 80, ease: "linear" }}
      />

      <div className="relative z-10 max-w-3xl w-full bg-white p-6 rounded-2xl shadow-2xl space-y-4">
        {post.featuredimage && (
          <img
            src={post.featuredimage}
            alt={post.title}
            className="h-64 w-full object-cover rounded-xl border mb-4"
          />
        )}

        <h1 className="text-3xl font-bold text-gray-800">{post.title}</h1>
        <p className="text-gray-700">{post.content}</p>

        <div className="flex flex-wrap gap-3 mt-4">
          {user && (
            <button
              onClick={handleLike}
              className={`px-4 py-2 rounded-xl transition ${
                post.likes?.includes(user.$id) ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700"
              }`}
            >
              👍 {post.likes?.length || 0}
            </button>
          )}

          {user && post.userId === user.$id && (
            <>
              <button
                onClick={() => navigate(`/post/EditPost/${post.$id}`)}
                className="px-4 py-2 rounded-xl bg-yellow-400 text-white hover:bg-yellow-500 transition"
              >
                Edit
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 rounded-xl bg-red-500 text-white hover:bg-red-600 transition"
              >
                Delete
              </button>
            </>
          )}

          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 rounded-xl bg-gray-200 text-gray-700 hover:bg-gray-300 transition"
          >
            ← Back to All Posts
          </button>
        </div>
      </div>
    </div>
  );
}
