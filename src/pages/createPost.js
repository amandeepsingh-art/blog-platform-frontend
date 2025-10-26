import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function CreatePost() {
    const [formData, setFormData] = useState({ title: "", content: "", author: "" });
    const navigate = useNavigate();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        await API.post("/posts", formData);
        navigate("/");
    };

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Create New Post</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input name="title" value={formData.title} onChange={handleChange} placeholder="Title"
                    className="w-full border p-2 rounded" required />
                <input name="author" value={formData.author} onChange={handleChange} placeholder="Author"
                    className="w-full border p-2 rounded" required />
                <textarea name="content" value={formData.content} onChange={handleChange} placeholder="Content"
                    className="w-full border p-2 rounded h-40" required />
                <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Publish</button>
            </form>
        </div>
    );
}
