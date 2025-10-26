import { useEffect, useState } from "react";
import API from "../api";
import PostCard from "../components/postCard";

export default function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const { data } = await API.get("/posts");
    setPosts(data);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this post?")) {
      await API.delete(`/posts/${id}`);
      fetchPosts();
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">All Blog Posts</h1>
      {posts.length === 0 ? (
        <p>No posts yet.</p>
      ) : (
        <div className="grid gap-4">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
