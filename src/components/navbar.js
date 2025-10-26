import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="bg-gray-900 text-white p-4">
            <div className="container mx-auto flex justify-between items-center">
                <Link to="/" className="text-xl font-bold">My Blog</Link>
                <div className="space-x-4">
                    <Link to="/" className="hover:text-gray-300">Home</Link>
                    <Link to="/create" className="bg-blue-500 px-3 py-1 rounded hover:bg-blue-600">+ New Post</Link>
                </div>
            </div>
        </nav>
    );
}
