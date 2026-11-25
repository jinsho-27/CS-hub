
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Contact() {
  const navigate = useNavigate();

  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/messages",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: user.name,
            email: user.email,
            subject,
            message,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send message");
      }

      setStatus("Your message was sent successfully!");
      setSubject("");
      setMessage("");
    } catch (error) {
      setStatus(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <nav className="bg-blue-900 text-white p-4 sm:p-5 flex flex-col sm:flex-row gap-3 sm:gap-0 sm:justify-between sm:items-center">
        <h1 className="text-xl font-bold">Students Hub</h1>

        <button
          onClick={() => navigate("/dashboard")}
          className="bg-blue-700 px-4 py-2 rounded-lg"
        >
          Back to Dashboard
        </button>
      </nav>

      <main className="w-full max-w-2xl mx-auto p-4 sm:p-6">
        <h2 className="text-3xl font-bold mb-2">
          Contact & Feedback
        </h2>

        <p className="text-slate-500 mb-8">
          Send your academic queries or feedback to the administration.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-4 sm:p-8 rounded-xl shadow-sm space-y-5 min-w-0"
        >
          {status && (
            <p className="bg-blue-100 text-blue-800 p-3 rounded-lg">
              {status}
            </p>
          )}

          <div>
            <label className="block font-medium mb-2">
              Your Name
            </label>
            <input
              value={user.name || ""}
              readOnly
              className="w-full border rounded-lg p-3 bg-slate-100"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              Email
            </label>
            <input
              value={user.email || ""}
              readOnly
              className="w-full border rounded-lg p-3 bg-slate-100"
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
              placeholder="Enter your query subject"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">
              Message
            </label>
            <textarea
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full border rounded-lg p-3"
              rows="5"
              placeholder="Write your message here..."
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </main>
    </div>
  );
}

export default Contact;
