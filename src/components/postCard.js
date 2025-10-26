import { Link } from "react-router-dom";

export default function PostCard({ post, onDelete }) {
  return (
    <div className="p-4 border rounded shadow-sm bg-white">
      <h2 className="text-2xl font-semibold">{post.title}</h2>
      <p className="text-gray-600">by {post.author}</p>
      <p className="text-gray-700 mt-2">{post.content.slice(0, 100)}...</p>
      <div className="mt-3 space-x-3">
        <Link to={`/post/${post._id}`} className="text-blue-600 hover:underline">View</Link>
        <Link to={`/edit/${post._id}`} className="text-green-600 hover:underline">Edit</Link>
        <button onClick={() => onDelete(post._id)} className="text-red-600 hover:underline">
          Delete
        </button>
      </div>
    </div>
  );
}
