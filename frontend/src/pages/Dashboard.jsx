
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [resources, setResources] = useState([]);
const [loadingResources, setLoadingResources] = useState(true);
const [searchTerm, setSearchTerm] = useState("");
const [selectedCategory, setSelectedCategory] = useState("All");


useEffect(() => {
  const fetchResources = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/resources"
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error("Failed to load study materials");
      }

      setResources(data.resources || []);
    } catch (error) {
      console.error("Resource error:", error);
    } finally {
      setLoadingResources(false);
    }
  };

  fetchResources();
}, []);

const filteredResources = resources.filter((resource) => {
  const matchesSearch =
    resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resource.subject.toLowerCase().includes(searchTerm.toLowerCase());

  const matchesCategory =
    selectedCategory === "All" ||
    resource.category === selectedCategory;

  return matchesSearch && matchesCategory;
});


  const navigate = useNavigate();
  const [announcements, setAnnouncements] = useState([]);
const [loadingAnnouncements, setLoadingAnnouncements] = useState(true);

useEffect(() => {
  const fetchAnnouncements = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/announcements"
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error("Failed to load announcements");
      }

      setAnnouncements(data.announcements);
    } catch (error) {
      console.error("Announcement error:", error);
    } finally {
      setLoadingAnnouncements(false);
    }
  };

  fetchAnnouncements();
}, []);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">

      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-blue-900 text-white p-4 md:p-6 md:min-h-screen md:flex-shrink-0">
        <h1 className="text-2xl font-bold mb-10">
          Students Hub
        </h1>

        <nav className="flex flex-wrap gap-2 md:flex-col md:space-y-4 md:gap-0">
          <a href="#overview" className="block bg-blue-700 p-3 rounded-lg">
            Dashboard
          </a>
          <a href="#announcements" className="block p-3 hover:bg-blue-800 rounded-lg">
            Announcements
          </a>
          <a href="#materials" className="block p-3 hover:bg-blue-800 rounded-lg">
            Study Materials
          </a>
          <a href="#events" className="block p-3 hover:bg-blue-800 rounded-lg">
            Upcoming Events
          </a>
          <a
  href="/contact"
  className="block p-3 hover:bg-blue-800 rounded-lg"
>
  Contact & Feedback
</a>

{JSON.parse(localStorage.getItem("user") || "null")?.role === "admin" && (
  <a
    href="/admin"
    className="block bg-green-600 hover:bg-green-700 p-3 rounded-lg font-semibold"
  >
    Return to Admin
  </a>
)}

        </nav>

        <button
          onClick={logout}
          className="mt-16 w-full bg-red-500 hover:bg-red-600 p-3 rounded-lg"
        >
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="w-full min-w-0 flex-1 p-4 sm:p-6 md:p-10">

        {/* Welcome */}
        <section id="overview" className="bg-white p-5 sm:p-8 rounded-2xl shadow-sm">
          <p className="text-blue-600 font-semibold">
            STUDENT DASHBOARD
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold mt-3 break-words">
            Welcome, {user.name || "Student"}!
          </h2>

          <p className="text-slate-500 mt-2">
            Stay updated with your academic activities.
          </p>

          <p className="mt-4 text-sm text-slate-600">
            Email: {user.email || "Not available"}
          </p>
        </section>

        {/* Quick Statistics */}
        <section className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mt-8">
          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm min-w-0">
            <h3 className="text-slate-500">Announcements</h3>
            <p className="text-3xl font-bold text-blue-700 mt-2">
  {announcements.length}
</p>
          </div>

          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm min-w-0">
            <h3 className="text-slate-500">Study Materials</h3>
            <p className="text-3xl font-bold text-green-600 mt-2">
  {resources.length}
</p>
          </div>

          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm min-w-0">
            <h3 className="text-slate-500">Upcoming Events</h3>
            <p className="text-3xl font-bold text-orange-500 mt-2">0</p>
          </div>
        </section>

        {/* Announcements */}
        
<section id="announcements" className="mt-8 sm:mt-10 min-w-0">
  <h2 className="text-2xl font-bold mb-4">
    Latest Announcements
  </h2>

  {loadingAnnouncements ? (
    <p className="text-slate-500">Loading announcements...</p>
  ) : announcements.length === 0 ? (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <p className="text-slate-500">
        No announcements available yet.
      </p>
    </div>
  ) : (
    <div className="space-y-4">
      {announcements.map((announcement) => (
        <div
          key={announcement._id}
          className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-600"
        >
          <div className="flex justify-between flex-wrap gap-2">
            <h3 className="text-xl font-bold">
              {announcement.title}
            </h3>

            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
              {announcement.category}
            </span>
          </div>

          <p className="text-slate-600 mt-3">
            {announcement.content}
          </p>

          <p className="text-slate-400 text-sm mt-4">
            Posted by: {announcement.createdBy?.name || "Admin"}
          </p>
        </div>
      ))}
    </div>
  )}
</section>


        
{/* Study Materials */}
<section id="materials" className="mt-8 sm:mt-10 min-w-0">
  <h2 className="text-2xl font-bold mb-4">
    Study Materials
  </h2>

<div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6">
  <input
    type="text"
    placeholder="Search by title or subject..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    className="flex-1 border rounded-lg p-3 bg-white"
  />

  <select
    value={selectedCategory}
    onChange={(e) => setSelectedCategory(e.target.value)}
    className="border rounded-lg p-3 bg-white"
  >
    <option value="All">All Categories</option>
    <option value="Notes">Notes</option>
    <option value="Syllabus">Syllabus</option>
    <option value="Question Paper">Question Paper</option>
    <option value="Reference">Reference</option>
    <option value="Other">Other</option>
  </select>
</div>


  {loadingResources ? (
    <p className="text-slate-500">Loading study materials...</p>
  ) : filteredResources.length === 0 ? (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <p className="text-slate-500">
        No study materials available yet.
      </p>
    </div>
  ) : (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {filteredResources.map((resource) => (
        <div
          key={resource._id}
          className="bg-white p-6 rounded-xl shadow-sm"
        >
          <span className="text-sm text-blue-600 font-semibold">
            {resource.category}
          </span>

          <h3 className="text-xl font-bold mt-2">
            {resource.title}
          </h3>

          <p className="text-slate-600 mt-2">
            Subject: {resource.subject}
          </p>

          <p className="text-slate-500 mt-2">
            {resource.description}
          </p>

          <p className="text-sm text-slate-400 mt-3">
            Uploaded by: {resource.uploadedBy?.name || "Faculty"}
          </p>

          <a
            href={`http://localhost:5000${resource.fileUrl}`}
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-4 bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800"
          >
            View / Download
          </a>
        </div>
      ))}
    </div>
  )}
</section>


        {/* Events */}
        <section id="events" className="mt-10">
          <h2 className="text-2xl font-bold mb-4">
            Upcoming Events
          </h2>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-slate-500">
              No upcoming events available yet.
            </p>
          </div>
        </section>

        <footer className="text-center text-slate-500 mt-12 text-sm">
          © 2026 Centralized Students Hub
        </footer>

      </main>
    </div>
  );
}

export default Dashboard;
