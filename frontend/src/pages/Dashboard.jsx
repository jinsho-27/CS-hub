
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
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
    <div className="min-h-screen bg-slate-100 flex">

      {/* Sidebar */}
      <aside className="w-64 bg-blue-900 text-white min-h-screen p-6 hidden md:block">
        <h1 className="text-2xl font-bold mb-10">
          Students Hub
        </h1>

        <nav className="space-y-4">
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
        </nav>

        <button
          onClick={logout}
          className="mt-16 w-full bg-red-500 hover:bg-red-600 p-3 rounded-lg"
        >
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10">

        {/* Welcome */}
        <section id="overview" className="bg-white p-8 rounded-2xl shadow-sm">
          <p className="text-blue-600 font-semibold">
            STUDENT DASHBOARD
          </p>

          <h2 className="text-3xl font-bold mt-3">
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
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-slate-500">Announcements</h3>
            <p className="text-3xl font-bold text-blue-700 mt-2">0</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-slate-500">Study Materials</h3>
            <p className="text-3xl font-bold text-green-600 mt-2">0</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-slate-500">Upcoming Events</h3>
            <p className="text-3xl font-bold text-orange-500 mt-2">0</p>
          </div>
        </section>

        {/* Announcements */}
        
<section id="announcements" className="mt-10">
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
        <section id="materials" className="mt-10">
          <h2 className="text-2xl font-bold mb-4">
            Study Materials
          </h2>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-slate-500">
              Study materials will appear here.
            </p>
          </div>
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
