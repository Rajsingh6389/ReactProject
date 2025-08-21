import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import content from "../appwrite/content";
import AuthService from "../appwrite/auth";
import { motion } from "framer-motion";
import Loader from "../Component/Loader";

export default function GetPosts() {
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchData() {
      try {
        const curUser = await AuthService.getCurrentUser().catch(() => null);
        setUser(curUser);

        const res = await content.GetPosts();
        setPosts(res.documents || res);
      } catch (error) {
        console.error("Error fetching posts", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 p-6">
      {/* Animated background shapes */}
      <motion.div
        className="absolute w-[800px] h-[800px] bg-purple-200 opacity-20 rounded-full top-[-300px] left-[-200px]"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
      />
      <motion.div
        className="absolute w-[600px] h-[600px] bg-pink-200 opacity-20 rounded-full bottom-[-200px] right-[-200px]"
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 80, ease: "linear" }}
      />

      <div className="max-w-3xl mx-auto space-y-6 relative z-10">
        {posts.map((post) => (
          <motion.div
            key={post.$id}
            className="bg-white p-5 rounded-2xl shadow-lg border hover:shadow-2xl transition-transform transform hover:-translate-y-1"
            whileHover={{ scale: 1.02 }}
          >
            {post.featuredimage && (
              <img
                src={post.featuredimage}
                alt={post.title}
                className="h-56 w-full object-cover rounded-xl mb-4 border"
              />
            )}
            <h2 className="text-2xl font-semibold text-gray-800">{post.title}</h2>
            <p className="text-gray-600 mb-4">
              {post.content.length > 200 ? post.content.substring(0, 200) + "..." : post.content}
            </p>

            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => navigate(`/post/${post.$id}`)}
                className="px-4 py-2 rounded-xl bg-indigo-500 text-white hover:bg-indigo-600 transition"
              >
                View
              </button>

              {user && (
                <button
                  onClick={async () => {
                    const newLikes = post.likes?.includes(user.$id)
                      ? post.likes.filter(id => id !== user.$id)
                      : [...(post.likes || []), user.$id];
                    await content.UpdatePost(post.$id, { likes: newLikes });
                    setPosts(prev => prev.map(p => p.$id === post.$id ? { ...p, likes: newLikes } : p));
                  }}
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
                    onClick={async () => {
                      if (confirm("Are you sure you want to delete this post?")) {
                        await content.DeleteDocument(post.$id);
                        setPosts(prev => prev.filter(p => p.$id !== post.$id));
                      }
                    }}
                    className="px-4 py-2 rounded-xl bg-red-500 text-white hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
