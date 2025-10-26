import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api";

export default function ViewPost() {
    const { id } = useParams();
    const [post, setPost] = useState(null);

    useEffect(() => {
        API.get(`/posts/${id}`).then((res) => setPost(res.data));
    }, [id]);

    if (!post) return <p>Loading...</p>;

    return (
        <div className="max-w-3xl mx-auto bg-white shadow p-6 rounded">
            <h1 className="text-4xl font-bold mb-2">{post.title}</h1>
            <p className="text-gray-600 mb-4">by {post.author}</p>
            <p className="text-lg text-gray-800 whitespace-pre-line">{post.content}</p>
            <Link to="/" className="inline-block mt-6 text-blue-600 hover:underline">← Back to Home</Link>
        </div>
    );
}
