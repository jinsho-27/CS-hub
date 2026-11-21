
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Admin() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("General");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/announcements",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ title, content, category }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to publish announcement");
      }

      setMessage("Announcement published successfully!");
      setTitle("");
      setContent("");
      setCategory("General");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <nav className="bg-blue-900 text-white p-5 flex justify-between">
        <h1 className="text-xl font-bold">Students Hub Admin</h1>
        <button onClick={logout} className="bg-red-500 px-4 py-2 rounded-lg">
          Logout
        </button>
      </nav>

      <main className="max-w-4xl mx-auto p-6">
        <h2 className="text-3xl font-bold mb-2">
          Admin Dashboard
        </h2>

        <p className="text-slate-500 mb-8">
          Publish announcements for students and faculty.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-xl shadow-sm space-y-5"
        >
          <h3 className="text-xl font-bold">
            Create Announcement
          </h3>

          {message && (
            <p className="bg-blue-100 text-blue-800 p-3 rounded-lg">
              {message}
            </p>
          )}

          <div>
            <label className="block font-medium mb-2">
              Announcement Title
            </label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded-lg p-3"
              placeholder="Enter announcement title"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              Announcement Details
            </label>
            <textarea
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full border rounded-lg p-3"
              rows="5"
              placeholder="Enter announcement details"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border rounded-lg p-3"
            >
              <option value="General">General</option>
              <option value="Academic">Academic</option>
              <option value="Exam">Exam</option>
              <option value="Event">Event</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Publishing..." : "Publish Announcement"}
          </button>
        </form>
      </main>
    </div>
  );
}

export default Admin;
