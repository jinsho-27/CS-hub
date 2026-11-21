import { Link } from "react-router-dom";

function Home() {
  const announcements = [
    {
      category: "Examination",
      title: "Internal Examination Schedule",
      description: "Check the latest internal examination timetable.",
      date: "20 November 2026",
    },
    {
      category: "Academic",
      title: "Assignment Submission",
      description: "Students are requested to submit pending assignments.",
      date: "18 November 2026",
    },
    {
      category: "Events",
      title: "Department Tech Fest",
      description: "Get ready for technical events and competitions.",
      date: "15 November 2026",
    },
  ];

  const resources = [
    { icon: "📚", title: "Study Materials", description: "Access notes and learning materials." },
    { icon: "📄", title: "Previous Question Papers", description: "Prepare using previous year papers." },
    { icon: "📋", title: "Syllabus", description: "View your academic syllabus." },
    { icon: "📅", title: "Timetable", description: "Check class and examination schedules." },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-blue-700">
              Students Hub
            </h1>
            <p className="text-xs text-slate-500">
              Centralized Academic Portal
            </p>
          </div>

          <div className="flex items-center gap-6 text-sm font-medium">
            <a href="#home" className="hover:text-blue-600">Home</a>
            <a href="#announcements" className="hover:text-blue-600">Announcements</a>
            <a href="#resources" className="hover:text-blue-600">Resources</a>
            <a href="#events" className="hover:text-blue-600">Events</a>
          </div>

          <Link
            to="/login"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
          >
            Student Login
          </Link>
        </div>
      </nav>

      {/* Welcome Banner */}
      <section id="home" className="bg-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <p className="text-blue-200 font-medium mb-3">
            YOUR CAMPUS, ONE PLATFORM
          </p>

          <h2 className="text-4xl md:text-5xl font-bold max-w-2xl leading-tight">
            Welcome to Centralized Students Hub
          </h2>

          <p className="mt-5 text-blue-100 max-w-xl leading-7">
            One place for academic announcements, study materials,
            college events and important student information.
          </p>

          <a
            href="#resources"
            className="inline-block mt-8 bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50"
          >
            Explore Resources
          </a>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">

        {/* Announcements */}
        <section id="announcements" className="mb-14">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold">Latest Announcements</h2>
              <p className="text-slate-500 mt-1">
                Stay updated with college notifications.
              </p>
            </div>
            <span className="text-blue-600 text-sm font-semibold">
              Recent Updates
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {announcements.map((item, index) => (
              <article
                key={index}
                className="bg-white p-6 rounded-xl shadow-sm border border-slate-200"
              >
                <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                  {item.category}
                </span>

                <h3 className="text-lg font-bold mt-4">
                  {item.title}
                </h3>

                <p className="text-slate-500 text-sm mt-2 leading-6">
                  {item.description}
                </p>

                <p className="text-xs text-slate-400 mt-5">
                  {item.date}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Resources */}
        <section id="resources" className="mb-14">
          <h2 className="text-2xl font-bold">Academic Resources</h2>
          <p className="text-slate-500 mt-1 mb-6">
            Everything you need for your studies.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {resources.map((resource, index) => (
              <article
                key={index}
                className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition"
              >
                <div className="text-3xl">{resource.icon}</div>
                <h3 className="font-bold mt-4">{resource.title}</h3>
                <p className="text-sm text-slate-500 mt-2">
                  {resource.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Events */}
        <section id="events" className="bg-white border border-slate-200 rounded-xl p-8 mb-14">
          <h2 className="text-2xl font-bold">Upcoming Events</h2>
          <p className="text-slate-500 mt-2">
            Important college activities and department events will
            be displayed here.
          </p>
        </section>

        {/* Login Section */}
        <section id="login" className="bg-blue-50 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold">Access Your Student Account</h2>
          <p className="text-slate-600 mt-2">
            Log in to access your personalized academic dashboard.
          </p>
          <button className="mt-5 bg-blue-600 text-white px-7 py-3 rounded-lg font-semibold hover:bg-blue-700">
            Login Coming Soon
          </button>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-7 text-center">
        <h3 className="font-semibold">Centralized Students Hub</h3>
        <p className="text-slate-400 text-sm mt-2">
          Academic Year 2026–27
        </p>
        <p className="text-slate-500 text-xs mt-3">
          © 2026 Centralized Students Hub. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default Home;
