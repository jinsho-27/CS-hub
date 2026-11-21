
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Admin() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("General");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  // Study material upload states
const [resourceTitle, setResourceTitle] = useState("");
const [subject, setSubject] = useState("");
const [resourceCategory, setResourceCategory] = useState("Notes");
const [description, setDescription] = useState("");
const [file, setFile] = useState(null);
const [uploadMessage, setUploadMessage] = useState("");
const [uploading, setUploading] = useState(false);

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

const handleResourceUpload = async (e) => {
  e.preventDefault();
  setUploadMessage("");
  setUploading(true);

  try {
    const token = localStorage.getItem("token");

    if (!file) {
      throw new Error("Please select a file.");
    }

    const formData = new FormData();
    formData.append("title", resourceTitle);
    formData.append("subject", subject);
    formData.append("category", resourceCategory);
    formData.append("description", description);
    formData.append("file", file);

    const response = await fetch(
      "http://localhost:5000/api/resources",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Upload failed");
    }

    setUploadMessage("Study material uploaded successfully!");
    setResourceTitle("");
    setSubject("");
    setResourceCategory("Notes");
    setDescription("");
    setFile(null);
    e.target.reset();

  } catch (error) {
    setUploadMessage(error.message);
  } finally {
    setUploading(false);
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
        
<form
  onSubmit={handleResourceUpload}
  className="bg-white p-8 rounded-xl shadow-sm space-y-5 mt-8"
>
  <h3 className="text-xl font-bold">
    Upload Study Material
  </h3>

  {uploadMessage && (
    <p className="bg-blue-100 text-blue-800 p-3 rounded-lg">
      {uploadMessage}
    </p>
  )}

  <div>
    <label className="block font-medium mb-2">
      Material Title
    </label>
    <input
      required
      value={resourceTitle}
      onChange={(e) => setResourceTitle(e.target.value)}
      className="w-full border rounded-lg p-3"
      placeholder="Enter material title"
    />
  </div>

  <div>
    <label className="block font-medium mb-2">
      Subject
    </label>
    <input
      required
      value={subject}
      onChange={(e) => setSubject(e.target.value)}
      className="w-full border rounded-lg p-3"
      placeholder="Enter subject name"
    />
  </div>

  <div>
    <label className="block font-medium mb-2">
      Category
    </label>
    <select
      value={resourceCategory}
      onChange={(e) => setResourceCategory(e.target.value)}
      className="w-full border rounded-lg p-3"
    >
      <option value="Notes">Notes</option>
      <option value="Syllabus">Syllabus</option>
      <option value="Question Paper">Question Paper</option>
      <option value="Reference">Reference</option>
      <option value="Other">Other</option>
    </select>
  </div>

  <div>
    <label className="block font-medium mb-2">
      Description
    </label>
    <textarea
      value={description}
      onChange={(e) => setDescription(e.target.value)}
      className="w-full border rounded-lg p-3"
      rows="3"
      placeholder="Enter a short description"
    />
  </div>

  <div>
    <label className="block font-medium mb-2">
      Select File (PDF, DOC, DOCX, PPT, PPTX)
    </label>
    <input
      required
      type="file"
      accept=".pdf,.doc,.docx,.ppt,.pptx"
      onChange={(e) => setFile(e.target.files[0])}
      className="w-full border rounded-lg p-3"
    />
  </div>

  <button
    type="submit"
    disabled={uploading}
    className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 disabled:opacity-50"
  >
    {uploading ? "Uploading..." : "Upload Study Material"}
  </button>
</form>

      </main>
    </div>
  );
}

export default Admin;
