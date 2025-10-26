import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api";

export default function EditPost() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ title: "", content: "", author: "" });

    useEffect(() => {
        API.get(`/posts/${id}`).then((res) => setFormData(res.data));
    }, [id]);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        await API.put(`/posts/${id}`, formData);
        navigate("/");
    };

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Edit Post</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input name="title" value={formData.title} onChange={handleChange} placeholder="Title"
                    className="w-full border p-2 rounded" required />
                <input name="author" value={formData.author} onChange={handleChange} placeholder="Author"
                    className="w-full border p-2 rounded" required />
                <textarea name="content" value={formData.content} onChange={handleChange} placeholder="Content"
                    className="w-full border p-2 rounded h-40" required />
                <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Update</button>
            </form>
        </div>
    );
}
