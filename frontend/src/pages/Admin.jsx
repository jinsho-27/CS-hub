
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
const [editingAnnouncement, setEditingAnnouncement] = useState(null);
const [editTitle, setEditTitle] = useState("");
const [editContent, setEditContent] = useState("");
const [editCategory, setEditCategory] = useState("General");
const [savingEdit, setSavingEdit] = useState(false);
const [editingResource, setEditingResource] = useState(null);
const [editResourceTitle, setEditResourceTitle] = useState("");
const [editSubject, setEditSubject] = useState("");
const [editResourceCategory, setEditResourceCategory] = useState("Notes");
const [editDescription, setEditDescription] = useState("");
const [editFile, setEditFile] = useState(null);
const [savingResource, setSavingResource] = useState(false);
const [messages, setMessages] = useState([]);
const [messageLoading, setMessageLoading] = useState(false);
const [messageError, setMessageError] = useState("");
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
const fetchMessages = async () => {
  setMessageLoading(true);
  setMessageError("");

  try {
    const response = await fetch(
      "http://localhost:5000/api/messages",
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to load messages");
    }

    setMessages(data.messages || []);
  } catch (error) {
    setMessageError(error.message);
  } finally {
    setMessageLoading(false);
  }
};
const updateMessageStatus = async (id, status) => {
  try {
    const response = await fetch(
      `http://localhost:5000/api/messages/${id}/status`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ status }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to update status");
    }

    setMessages((previousMessages) =>
      previousMessages.map((item) =>
        item._id === id
          ? { ...item, status: data.updatedMessage.status }
          : item
      )
    );

    setMessageError("");
  } catch (error) {
    setMessageError(error.message);
  }
};

useEffect(() => {
  fetchRecords();
  fetchMessages();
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
const startEditingAnnouncement = (item) => {
  setEditingAnnouncement(item);
  setEditTitle(item.title);
  setEditContent(item.content);
  setEditCategory(item.category || "General");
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
const startEditingResource = (item) => {
  setEditingResource(item);
  setEditResourceTitle(item.title || "");
  setEditSubject(item.subject || "");
  setEditResourceCategory(item.category || "Notes");
  setEditDescription(item.description || "");
  setEditFile(null);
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
        {/* Admin Statistics Dashboard */}
<div className="mb-8">

  <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
    Admin Dashboard
  </h1>

  <p className="text-gray-500 mb-6">
    Manage announcements and study materials from one place.
  </p>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

    {/* Announcements Card */}
    <div className="bg-white rounded-2xl shadow-md p-6 border-l-4 border-blue-500">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-500 font-medium">
            Total Announcements
          </p>

          <h2 className="text-3xl font-bold text-blue-700 mt-2">
            {announcements.length}
          </h2>
        </div>

        <div className="bg-blue-100 text-blue-600 p-4 rounded-xl text-2xl">
          📢
        </div>
      </div>
    </div>

    {/* Study Materials Card */}
    <div className="bg-white rounded-2xl shadow-md p-6 border-l-4 border-green-500">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-500 font-medium">
            Study Materials
          </p>

          <h2 className="text-3xl font-bold text-green-700 mt-2">
            {resources.length}
          </h2>
        </div>

        <div className="bg-green-100 text-green-600 p-4 rounded-xl text-2xl">
          📚
        </div>
      </div>
    </div>

    {/* Resource Files Card */}
    <div className="bg-white rounded-2xl shadow-md p-6 border-l-4 border-purple-500">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-500 font-medium">
            Uploaded Files
          </p>

          <h2 className="text-3xl font-bold text-purple-700 mt-2">
            {resources.filter((item) => item.fileUrl).length}
          </h2>
        </div>

        <div className="bg-purple-100 text-purple-600 p-4 rounded-xl text-2xl">
          📁
        </div>
      </div>
    </div>
    {/* Student Messages Card */}
<div className="bg-white rounded-2xl shadow-md p-6 border-l-4 border-orange-500">
  <div className="flex justify-between items-center">
    <div>
      <p className="text-gray-500 font-medium">
        Student Messages
      </p>

      <h2 className="text-3xl font-bold text-orange-700 mt-2">
        {messages.length}
      </h2>
    </div>

    <div className="bg-orange-100 text-orange-600 p-4 rounded-xl text-2xl">
      💬
    </div>
  </div>
</div>

  </div>
</div>
{/* Quick Management Shortcuts */}
<div className="bg-white rounded-2xl shadow-md p-6 mb-8">

  <h2 className="text-xl font-bold text-gray-800 mb-4">
    Quick Management
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

    <button
      onClick={() =>
        document.getElementById("announcement-form")?.scrollIntoView({
          behavior: "smooth",
        })
      }
      className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-xl font-semibold transition"
    >
      + Create Announcement
    </button>

    <button
      onClick={() =>
        document.getElementById("resource-form")?.scrollIntoView({
          behavior: "smooth",
        })
      }
      className="bg-green-600 hover:bg-green-700 text-white p-4 rounded-xl font-semibold transition"
    >
      + Upload Study Material
    </button>

    <button
      onClick={() =>
        document.getElementById("manage-announcements")?.scrollIntoView({
          behavior: "smooth",
        })
      }
      className="bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-xl font-semibold transition"
    >
      Manage Announcements
    </button>

    <button
      onClick={() =>
        document.getElementById("manage-resources")?.scrollIntoView({
          behavior: "smooth",
        })
      }
      className="bg-orange-500 hover:bg-orange-600 text-white p-4 rounded-xl font-semibold transition"
    >
      Manage Study Materials
    </button>

  </div>
</div>
        <h2 className="text-3xl font-bold mb-2">
          Admin Dashboard
        </h2>

        <p className="text-slate-500 mb-8">
          Publish announcements for students and faculty.
        </p>

        <form id="announcement-form"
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
        
<form id="resource-form"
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
<section id="manage-announcements" className="bg-white p-4 sm:p-8 rounded-xl shadow-sm space-y-4 mt-8">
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
            onClick={() => startEditingAnnouncement(item)}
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
{editingAnnouncement && (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
    <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl p-6">

      <h2 className="text-2xl font-bold text-blue-900 mb-2">
        Edit Announcement
      </h2>

      <p className="text-gray-500 mb-6">
        Update the announcement details below.
      </p>

      <form
        onSubmit={async (e) => {
          e.preventDefault();

          setSavingEdit(true);

          try {
            const response = await fetch(
              `http://localhost:5000/api/announcements/${editingAnnouncement._id}`,
              {
                method: "PUT",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
                body: JSON.stringify({
                  title: editTitle,
                  content: editContent,
                  category: editCategory,
                }),
              }
            );

            const data = await response.json();

            if (!response.ok) {
              throw new Error(data.message || "Update failed");
            }

            setEditingAnnouncement(null);
            setListMessage("Announcement updated successfully!");
            fetchRecords();
          } catch (error) {
            setListMessage(error.message);
          } finally {
            setSavingEdit(false);
          }
        }}
      >
        <label className="block font-semibold mb-2">
          Announcement Title
        </label>

        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          required
          className="w-full border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <label className="block font-semibold mb-2">
          Announcement Content
        </label>

        <textarea
          value={editContent}
          onChange={(e) => setEditContent(e.target.value)}
          required
          rows="5"
          className="w-full border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <label className="block font-semibold mb-2">
          Category
        </label>

        <select
          value={editCategory}
          onChange={(e) => setEditCategory(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-3 mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="General">General</option>
          <option value="Academic">Academic</option>
          <option value="Exam">Exam</option>
          <option value="Event">Event</option>
        </select>

        <div className="flex flex-col sm:flex-row gap-3 justify-end">
          <button
            type="button"
            onClick={() => setEditingAnnouncement(null)}
            disabled={savingEdit}
            className="px-5 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={savingEdit || !editTitle.trim() || !editContent.trim()}
            className="px-5 py-2 rounded-lg bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-50"
          >
            {savingEdit ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  </div>
)}

{/* Manage Study Materials */}
<section id="manage-resources" className="bg-white p-4 sm:p-8 rounded-xl shadow-sm space-y-4 mt-8">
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
            onClick={() => startEditingResource(item)}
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
{editingResource && (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
    <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl p-6">

      <h2 className="text-2xl font-bold text-blue-900 mb-2">
        Edit Study Material
      </h2>

      <p className="text-gray-500 mb-6">
        Update your study material details.
      </p>

      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setSavingResource(true);

          try {
            const formData = new FormData();

            formData.append("title", editResourceTitle);
            formData.append("subject", editSubject);
            formData.append("category", editResourceCategory);
            formData.append("description", editDescription);

            if (editFile) {
              formData.append("file", editFile);
            }

            const response = await fetch(
              `http://localhost:5000/api/resources/${editingResource._id}`,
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
              throw new Error(data.message || "Update failed");
            }

            setEditingResource(null);
            setEditFile(null);
            setListMessage("Study material updated successfully!");
            fetchRecords();

          } catch (error) {
            setListMessage(error.message);
          } finally {
            setSavingResource(false);
          }
        }}
      >
        <label className="block font-semibold mb-2">
          Material Title
        </label>

        <input
          type="text"
          value={editResourceTitle}
          onChange={(e) => setEditResourceTitle(e.target.value)}
          required
          className="w-full border rounded-lg p-3 mb-4 focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <label className="block font-semibold mb-2">
          Subject
        </label>

        <input
          type="text"
          value={editSubject}
          onChange={(e) => setEditSubject(e.target.value)}
          required
          className="w-full border rounded-lg p-3 mb-4 focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <label className="block font-semibold mb-2">
          Category
        </label>

        <select
          value={editResourceCategory}
          onChange={(e) => setEditResourceCategory(e.target.value)}
          className="w-full border rounded-lg p-3 mb-4"
        >
          <option value="Notes">Notes</option>
          <option value="Syllabus">Syllabus</option>
          <option value="Question Paper">Question Paper</option>
          <option value="Reference">Reference</option>
          <option value="Other">Other</option>
        </select>

        <label className="block font-semibold mb-2">
          Description
        </label>

        <textarea
          value={editDescription}
          onChange={(e) => setEditDescription(e.target.value)}
          rows="3"
          className="w-full border rounded-lg p-3 mb-4 focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <label className="block font-semibold mb-2">
          Replace File (Optional)
        </label>

        <input
          type="file"
          accept=".pdf,.doc,.docx,.ppt,.pptx"
          onChange={(e) => setEditFile(e.target.files[0] || null)}
          className="w-full border rounded-lg p-3 mb-2"
        />

        <p className="text-sm text-gray-500 mb-6">
          Leave this empty to keep the existing file.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-end">
          <button
            type="button"
            onClick={() => {
              setEditingResource(null);
              setEditFile(null);
            }}
            disabled={savingResource}
            className="px-5 py-2 rounded-lg border hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={
              savingResource ||
              !editResourceTitle.trim() ||
              !editSubject.trim()
            }
            className="px-5 py-2 rounded-lg bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-50"
          >
            {savingResource ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  </div>
)}

{/* Student Messages Section */}
<section id="student-messages" className="mt-10">

  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-6">
    <div>
      <h2 className="text-2xl font-bold text-gray-800">
        Student Messages & Feedback
      </h2>
      <p className="text-gray-500 mt-1">
        View messages submitted by students.
      </p>
    </div>

    <button
      onClick={fetchMessages}
      disabled={messageLoading}
      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg disabled:opacity-50"
    >
      {messageLoading ? "Loading..." : "Refresh Messages"}
    </button>
  </div>

  {messageError && (
    <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">
      {messageError}
    </p>
  )}

  {messageLoading ? (
    <p className="text-gray-500">Loading student messages...</p>
  ) : messages.length === 0 ? (
    <div className="bg-white p-8 rounded-xl shadow text-center">
      <p className="text-gray-500">
        No student messages received yet.
      </p>
    </div>
  ) : (
    <div className="grid grid-cols-1 gap-5">

      {messages.map((item) => (
        <div
          key={item._id}
          className="bg-white rounded-xl shadow-md border border-gray-100 p-5"
        >
          <div className="flex flex-col sm:flex-row justify-between gap-3">

            <div>
              <h3 className="text-lg font-bold text-gray-800">
                {item.subject}
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                From: {item.name}
              </p>

              <p className="text-sm text-blue-600">
                {item.email}
              </p>
            </div>

            <div className="flex flex-col gap-2">
  <label className="text-sm font-semibold text-gray-600">
    Message Status
  </label>

  <select
    value={item.status || "New"}
    onChange={(e) =>
      updateMessageStatus(item._id, e.target.value)
    }
    className={`border rounded-lg px-3 py-2 text-sm font-semibold outline-none ${
      item.status === "Resolved"
        ? "bg-green-100 text-green-700 border-green-300"
        : item.status === "Reviewed"
        ? "bg-yellow-100 text-yellow-700 border-yellow-300"
        : "bg-blue-100 text-blue-700 border-blue-300"
    }`}
  >
    <option value="New">New</option>
    <option value="Reviewed">Reviewed</option>
    <option value="Resolved">Resolved</option>
  </select>
</div>

          </div>

          <div className="bg-gray-50 rounded-lg p-4 mt-4">
            <p className="text-gray-700 whitespace-pre-wrap">
              {item.message}
            </p>
          </div>

          <p className="text-xs text-gray-400 mt-3">
            Received: {item.createdAt
              ? new Date(item.createdAt).toLocaleString()
              : "Date unavailable"}
          </p>
          <div className="flex justify-end mt-4">
  <button
    onClick={async () => {
      const confirmed = window.confirm(
        "Are you sure you want to delete this student message?"
      );

      if (!confirmed) return;

      try {
        const response = await fetch(
          `http://localhost:5000/api/messages/${item._id}`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to delete message");
        }

        setMessages((previousMessages) =>
          previousMessages.filter((message) => message._id !== item._id)
        );

        setMessageError("");
      } catch (error) {
        setMessageError(error.message);
      }
    }}
    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
  >
    Delete Message
  </button>
</div>

        </div>
      ))}

    </div>
  )}

</section>



      </main>
    </div>
  );
}

export default Admin;
