
import { useState, useEffect } from "react";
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
// Existing announcements and study materials
const [announcements, setAnnouncements] = useState([]);
const [resources, setResources] = useState([]);
const [listMessage, setListMessage] = useState("");
// Fetch announcements and study materials
const fetchRecords = async () => {
  try {
    const [announcementResponse, resourceResponse] = await Promise.all([
      fetch("http://localhost:5000/api/announcements"),
      fetch("http://localhost:5000/api/resources"),
    ]);

    const announcementData = await announcementResponse.json();
    const resourceData = await resourceResponse.json();

    if (!announcementResponse.ok || !resourceResponse.ok) {
      throw new Error("Failed to load records.");
    }

    setAnnouncements(announcementData.announcements || []);
    setResources(resourceData.resources || []);
    setListMessage("");
  } catch (error) {
    setListMessage(error.message);
  }
};

useEffect(() => {
  fetchRecords();
}, []);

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
// Delete announcement
const deleteAnnouncement = async (id) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this announcement?"
  );

  if (!confirmed) return;

  try {
    const response = await fetch(
      `http://localhost:5000/api/announcements/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete announcement");
    }

    setListMessage("Announcement deleted successfully!");
    fetchRecords();
  } catch (error) {
    setListMessage(error.message);
  }
};
// Update study material
const updateResource = async (id, formData) => {
  try {
    const response = await fetch(
      `http://localhost:5000/api/resources/${id}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: formData,
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update study material");
    }

    setListMessage("Study material updated successfully!");
    fetchRecords();
  } catch (error) {
    setListMessage(error.message);
  }
};

// Delete study material
const deleteResource = async (id) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this study material?"
  );

  if (!confirmed) return;

  try {
    const response = await fetch(
      `http://localhost:5000/api/resources/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete study material");
    }

    setListMessage("Study material deleted successfully!");
    fetchRecords();
  } catch (error) {
    setListMessage(error.message);
  }
};

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-100">
      
<nav className="bg-blue-900 text-white p-4 sm:p-5 flex flex-col sm:flex-row gap-3 sm:gap-0 sm:justify-between sm:items-center">
  <h1 className="text-xl font-bold">Students Hub Admin</h1>

  <div className="flex flex-wrap gap-3">
    <button
      onClick={() => navigate("/dashboard")}
      className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg"
    >
      Student View
    </button>

    <button
      onClick={logout}
      className="bg-red-500 px-4 py-2 rounded-lg"
    >
      Logout
    </button>
  </div>
</nav>


      <main className="w-full max-w-4xl mx-auto p-4 sm:p-6">
        <h2 className="text-3xl font-bold mb-2">
          Admin Dashboard
        </h2>

        <p className="text-slate-500 mb-8">
          Publish announcements for students and faculty.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-4 sm:p-8 rounded-xl shadow-sm space-y-5 min-w-0"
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

{/* Manage Announcements */}
<section className="bg-white p-4 sm:p-8 rounded-xl shadow-sm space-y-4 mt-8">
  <h3 className="text-xl font-bold">Manage Announcements</h3>

  {listMessage && (
    <p className="bg-blue-100 text-blue-800 p-3 rounded-lg">
      {listMessage}
    </p>
  )}

  {announcements.length === 0 ? (
    <p className="text-slate-500">No announcements available.</p>
  ) : (
    announcements.map((item) => (
      <div key={item._id} className="border rounded-lg p-4">
        <h4 className="font-bold">{item.title}</h4>
        <p className="text-slate-600 my-2">{item.content}</p>

        <div className="flex gap-3 flex-wrap">
          <button
            onClick={() => {
              const newTitle = window.prompt("Enter new announcement title:", item.title);
              if (newTitle === null || !newTitle.trim()) return;

              const newContent = window.prompt("Enter new announcement details:", item.content);
              if (newContent === null || !newContent.trim()) return;

              const newCategory = window.prompt("Enter category (General, Academic, Exam, Event):", item.category || "General");
              if (newCategory === null || !newCategory.trim()) return;

              fetch(`http://localhost:5000/api/announcements/${item._id}`, {
                method: "PUT",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
                body: JSON.stringify({
                  title: newTitle,
                  content: newContent,
                  category: newCategory,
                }),
              })
                .then(async (response) => {
                  const data = await response.json();
                  if (!response.ok) throw new Error(data.message || "Update failed");
                  setListMessage("Announcement updated successfully!");
                  fetchRecords();
                })
                .catch((error) => setListMessage(error.message));
            }}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            Edit
          </button>

          <button
            onClick={() => deleteAnnouncement(item._id)}
            className="bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Delete
          </button>
        </div>
      </div>
    ))
  )}
</section>

{/* Manage Study Materials */}
<section className="bg-white p-4 sm:p-8 rounded-xl shadow-sm space-y-4 mt-8">
  <h3 className="text-xl font-bold">Manage Study Materials</h3>

  {resources.length === 0 ? (
    <p className="text-slate-500">No study materials available.</p>
  ) : (
    resources.map((item) => (
      <div key={item._id} className="border rounded-lg p-4">
        <h4 className="font-bold">{item.title}</h4>
        <p className="text-slate-600">Subject: {item.subject}</p>
        <p className="text-slate-600">Category: {item.category}</p>
        <p className="text-slate-500 text-sm mt-1">{item.description}</p>

        <div className="flex gap-3 flex-wrap mt-3">
          <button
            onClick={async () => {
              const newTitle = window.prompt("Enter new material title:", item.title);
              if (newTitle === null || !newTitle.trim()) return;

              const newSubject = window.prompt("Enter new subject:", item.subject);
              if (newSubject === null || !newSubject.trim()) return;

              const newCategory = window.prompt(
                "Enter category (Notes, Syllabus, Question Paper, Reference, Other):",
                item.category
              );
              if (newCategory === null || !newCategory.trim()) return;

              const newDescription = window.prompt(
                "Enter description:",
                item.description || ""
              );
              if (newDescription === null) return;

              const formData = new FormData();
              formData.append("title", newTitle);
              formData.append("subject", newSubject);
              formData.append("category", newCategory);
              formData.append("description", newDescription);

              const replaceFile = window.confirm(
                "Do you also want to replace the uploaded document?"
              );

              if (replaceFile) {
                const picker = document.createElement("input");
                picker.type = "file";
                picker.accept = ".pdf,.doc,.docx,.ppt,.pptx";

                picker.onchange = async () => {
                  if (!picker.files.length) return;

                  formData.append("file", picker.files[0]);

                  await updateResource(item._id, formData);
                };

                picker.click();
              } else {
                await updateResource(item._id, formData);
              }
            }}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            Edit
          </button>

          <button
            onClick={() => deleteResource(item._id)}
            className="bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Delete
          </button>
        </div>
      </div>
    ))
  )}
</section>



      </main>
    </div>
  );
}

export default Admin;
