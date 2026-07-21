import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../Stores/authStore";
import api from "../../utils/api";
import Navbar from "../Navbar";

function AdminDashboard() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();

  // Active Tab: 'overview' | 'jobs' | 'applications' | 'contacts' | 'blogs'
  const [activeTab, setActiveTab] = useState("overview");

  // Data states
  const [stats, setStats] = useState({ jobs: 0, applications: 0, contacts: 0, blogs: 0 });
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [blogs, setBlogs] = useState([]);

  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  // Modals state
  const [showJobModal, setShowJobModal] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [jobForm, setJobForm] = useState({
    title: "",
    category: "engineering",
    location: "",
    type: "Full time",
    description: "",
    responsibilities: "",
    requirements: "",
  });

  const [showBlogModal, setShowBlogModal] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [blogForm, setBlogForm] = useState({
    title: "",
    category: "",
    summary: "",
    content: "",
    author: "Martex Team",
    imageUrl: "",
  });

  // Verify authorization
  useEffect(() => {
    if (!isAuthenticated || !user || user.role !== "admin") {
      navigate("/login");
    }
  }, [isAuthenticated, user, navigate]);

  // Fetch all dashboard data
  const fetchData = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const [jobsRes, appsRes, contactsRes, blogsRes] = await Promise.all([
        api.get("/jobs"),
        api.get("/jobs/applications"),
        api.get("/contacts"),
        api.get("/blogs"),
      ]);

      setJobs(jobsRes.data);
      setApplications(appsRes.data);
      setContacts(contactsRes.data);
      setBlogs(blogsRes.data);

      setStats({
        jobs: jobsRes.data.length,
        applications: appsRes.data.length,
        contacts: contactsRes.data.length,
        blogs: blogsRes.data.length,
      });
    } catch (error) {
      setErrorMsg("Failed to load dashboard data. Please try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user && user.role === "admin") {
      fetchData();
    }
  }, [user]);

  // Jobs Actions
  const handleJobSubmit = async (e) => {
    e.preventDefault();
    try {
      const formattedForm = {
        ...jobForm,
        responsibilities: jobForm.responsibilities.split("\n").filter((r) => r.trim() !== ""),
        requirements: jobForm.requirements.split("\n").filter((r) => r.trim() !== ""),
      };

      if (editingJob) {
        await api.put(`/jobs/${editingJob._id}`, formattedForm);
      } else {
        await api.post("/jobs", formattedForm);
      }

      setShowJobModal(false);
      setEditingJob(null);
      setJobForm({
        title: "",
        category: "engineering",
        location: "",
        type: "Full time",
        description: "",
        responsibilities: "",
        requirements: "",
      });
      fetchData();
    } catch (error) {
      alert("Failed to save job. Try again.");
    }
  };

  const handleEditJob = (job) => {
    setEditingJob(job);
    setJobForm({
      title: job.title,
      category: job.category,
      location: job.location,
      type: job.type || "Full time",
      description: job.description,
      responsibilities: job.responsibilities ? job.responsibilities.join("\n") : "",
      requirements: job.requirements ? job.requirements.join("\n") : "",
    });
    setShowJobModal(true);
  };

  const handleDeleteJob = async (id) => {
    if (window.confirm("Are you sure you want to delete this job?")) {
      try {
        await api.delete(`/jobs/${id}`);
        fetchData();
      } catch (error) {
        alert("Failed to delete job.");
      }
    }
  };

  // Blogs Actions
  const handleBlogSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingBlog) {
        await api.put(`/blogs/${editingBlog._id}`, blogForm);
      } else {
        await api.post("/blogs", blogForm);
      }

      setShowBlogModal(false);
      setEditingBlog(null);
      setBlogForm({
        title: "",
        category: "",
        summary: "",
        content: "",
        author: "Martex Team",
        imageUrl: "",
      });
      fetchData();
    } catch (error) {
      alert("Failed to save blog post. Try again.");
    }
  };

  const handleEditBlog = (blog) => {
    setEditingBlog(blog);
    setBlogForm({
      title: blog.title,
      category: blog.category,
      summary: blog.summary,
      content: blog.content,
      author: blog.author,
      imageUrl: blog.imageUrl,
    });
    setShowBlogModal(true);
  };

  const handleDeleteBlog = async (id) => {
    if (window.confirm("Are you sure you want to delete this blog post?")) {
      try {
        await api.delete(`/blogs/${id}`);
        fetchData();
      } catch (error) {
        alert("Failed to delete blog post.");
      }
    }
  };

  // Delete Contact Query Action
  const handleDeleteContact = async (id) => {
    if (window.confirm("Are you sure you want to delete this contact query?")) {
      try {
        await api.delete(`/contacts/${id}`);
        fetchData();
      } catch (error) {
        alert("Failed to delete query.");
      }
    }
  };

  if (!isAuthenticated || !user || user.role !== "admin") {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col font-sans">
      <Navbar />

      {/* Main Admin Body */}
      <div className="flex-grow pt-28 pb-10 px-8 max-w-7xl mx-auto w-full flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-1/4 flex flex-col gap-4 bg-gray-800 p-6 rounded-2xl border border-gray-700 h-fit">
          <div className="text-center pb-4 border-b border-gray-700">
            <h2 className="text-xl font-bold text-purple-400">Admin Control</h2>
            <p className="text-sm text-gray-400 mt-1">{user.email}</p>
          </div>

          <nav className="flex flex-col gap-2 mt-4">
            <button
              onClick={() => setActiveTab("overview")}
              className={`text-left px-4 py-3 rounded-xl font-bold transition ${
                activeTab === "overview" ? "bg-purple-600 text-white" : "text-gray-400 hover:bg-gray-700 hover:text-white"
              }`}
            >
              Dashboard Overview
            </button>
            <button
              onClick={() => setActiveTab("jobs")}
              className={`text-left px-4 py-3 rounded-xl font-bold transition ${
                activeTab === "jobs" ? "bg-purple-600 text-white" : "text-gray-400 hover:bg-gray-700 hover:text-white"
              }`}
            >
              Manage Jobs
            </button>
            <button
              onClick={() => setActiveTab("applications")}
              className={`text-left px-4 py-3 rounded-xl font-bold transition ${
                activeTab === "applications" ? "bg-purple-600 text-white" : "text-gray-400 hover:bg-gray-700 hover:text-white"
              }`}
            >
              Job Applications
              {applications.length > 0 && (
                <span className="ml-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {applications.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab("contacts")}
              className={`text-left px-4 py-3 rounded-xl font-bold transition ${
                activeTab === "contacts" ? "bg-purple-600 text-white" : "text-gray-400 hover:bg-gray-700 hover:text-white"
              }`}
            >
              Contact Queries
              {contacts.length > 0 && (
                <span className="ml-2 bg-blue-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {contacts.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab("blogs")}
              className={`text-left px-4 py-3 rounded-xl font-bold transition ${
                activeTab === "blogs" ? "bg-purple-600 text-white" : "text-gray-400 hover:bg-gray-700 hover:text-white"
              }`}
            >
              Manage Blogs
            </button>
          </nav>

          <button
            onClick={() => {
              logout();
              navigate("/login");
            }}
            className="mt-8 px-4 py-3 border border-red-500 text-red-500 rounded-xl font-bold hover:bg-red-500 hover:text-white transition focus:outline-none"
          >
            Logout
          </button>
        </div>

        {/* Workspace Area */}
        <div className="flex-grow bg-gray-800 p-8 rounded-2xl border border-gray-700 min-h-[500px]">
          {errorMsg && (
            <div className="mb-6 p-4 bg-red-900/50 border border-red-500 text-red-200 rounded-xl text-center font-bold">
              {errorMsg}
            </div>
          )}

          {loading ? (
            <div className="flex items-center justify-center h-full min-h-[300px]">
              <p className="text-gray-400 text-xl font-medium animate-pulse">Loading data...</p>
            </div>
          ) : (
            <>
              {/* Tab 1: Overview */}
              {activeTab === "overview" && (
                <div>
                  <h3 className="text-2xl font-bold text-purple-400 mb-6">Dashboard Summary</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-gray-900 p-6 rounded-xl border border-gray-700 flex flex-col">
                      <span className="text-sm font-semibold text-gray-400 uppercase">Active Jobs</span>
                      <span className="text-4xl font-extrabold text-white mt-2">{stats.jobs}</span>
                    </div>
                    <div className="bg-gray-900 p-6 rounded-xl border border-gray-700 flex flex-col">
                      <span className="text-sm font-semibold text-gray-400 uppercase">Applications</span>
                      <span className="text-4xl font-extrabold text-red-400 mt-2">{stats.applications}</span>
                    </div>
                    <div className="bg-gray-900 p-6 rounded-xl border border-gray-700 flex flex-col">
                      <span className="text-sm font-semibold text-gray-400 uppercase">Contact Queries</span>
                      <span className="text-4xl font-extrabold text-blue-400 mt-2">{stats.contacts}</span>
                    </div>
                    <div className="bg-gray-900 p-6 rounded-xl border border-gray-700 flex flex-col">
                      <span className="text-sm font-semibold text-gray-400 uppercase">Blog Articles</span>
                      <span className="text-4xl font-extrabold text-green-400 mt-2">{stats.blogs}</span>
                    </div>
                  </div>

                  <div className="mt-10 bg-gray-900/60 p-6 rounded-xl border border-gray-700">
                    <h4 className="text-lg font-bold text-white mb-4">Welcome to Martex Control Panel</h4>
                    <p className="text-gray-300 leading-relaxed text-sm">
                      Use the sidebar menu to create, review, update, or remove dynamic job listings, blog posts, candidate application forms, and customer support contact messages. All changes will be saved to MongoDB database and reflected live instantly.
                    </p>
                  </div>
                </div>
              )}

              {/* Tab 2: Manage Jobs */}
              {activeTab === "jobs" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold text-purple-400">Job Positions</h3>
                    <button
                      onClick={() => {
                        setEditingJob(null);
                        setJobForm({
                          title: "",
                          category: "engineering",
                          location: "",
                          type: "Full time",
                          description: "",
                          responsibilities: "",
                          requirements: "",
                        });
                        setShowJobModal(true);
                      }}
                      className="bg-purple-600 text-white font-bold px-4 py-2 rounded-lg hover:bg-purple-700 transition"
                    >
                      + Add New Job
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-gray-700 text-gray-400 text-sm">
                          <th className="py-3 px-4">Title</th>
                          <th className="py-3 px-4">Category</th>
                          <th className="py-3 px-4">Location</th>
                          <th className="py-3 px-4">Type</th>
                          <th className="py-3 px-4">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {jobs.map((job) => (
                          <tr key={job._id} className="border-b border-gray-700 hover:bg-gray-750 text-sm">
                            <td className="py-4 px-4 font-bold">{job.title}</td>
                            <td className="py-4 px-4 uppercase">{job.category}</td>
                            <td className="py-4 px-4">{job.location}</td>
                            <td className="py-4 px-4">{job.type}</td>
                            <td className="py-4 px-4 flex gap-2">
                              <button
                                onClick={() => handleEditJob(job)}
                                className="text-blue-400 hover:underline font-semibold"
                              >
                                Edit
                              </button>
                              <span className="text-gray-600">|</span>
                              <button
                                onClick={() => handleDeleteJob(job._id)}
                                className="text-red-400 hover:underline font-semibold"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Tab 3: Applications */}
              {activeTab === "applications" && (
                <div>
                  <h3 className="text-2xl font-bold text-purple-400 mb-6">Candidate Applications</h3>
                  {applications.length === 0 ? (
                    <p className="text-gray-400">No applications received yet.</p>
                  ) : (
                    <div className="space-y-6">
                      {applications.map((app) => (
                        <div key={app._id} className="bg-gray-900 p-6 rounded-xl border border-gray-700">
                          <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center border-b border-gray-800 pb-3 mb-3">
                            <div>
                              <h4 className="text-lg font-bold text-white">{app.applicantName}</h4>
                              <p className="text-sm text-gray-400 mt-1">Email: {app.applicantEmail}</p>
                            </div>
                            <span className="mt-2 md:mt-0 px-3 py-1 bg-purple-900/50 border border-purple-500 text-purple-200 text-xs rounded-full font-bold">
                              Applied: {app.jobTitle}
                            </span>
                          </div>
                          <div className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">
                            <p className="font-bold text-gray-400 mb-1">Cover Letter:</p>
                            {app.coverLetter}
                          </div>
                          {app.resumeUrl && (
                            <div className="mt-4 text-xs">
                              <span className="font-bold text-gray-400">Resume Link: </span>
                              <a
                                href={app.resumeUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="text-blue-400 hover:underline"
                              >
                                {app.resumeUrl}
                              </a>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab 4: Contact Queries */}
              {activeTab === "contacts" && (
                <div>
                  <h3 className="text-2xl font-bold text-purple-400 mb-6">User Feedback Queries</h3>
                  {contacts.length === 0 ? (
                    <p className="text-gray-400">No query messages received yet.</p>
                  ) : (
                    <div className="space-y-6">
                      {contacts.map((contact) => (
                        <div key={contact._id} className="bg-gray-900 p-6 rounded-xl border border-gray-700">
                          <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center border-b border-gray-800 pb-3 mb-3">
                            <div>
                              <h4 className="text-lg font-bold text-white">{contact.name}</h4>
                              <p className="text-sm text-gray-400 mt-1">Email: {contact.email}</p>
                            </div>
                            <div className="flex items-center gap-3 mt-2 md:mt-0">
                              <span className="px-3 py-1 bg-blue-900/50 border border-blue-500 text-blue-200 text-xs rounded-full font-bold">
                                Topic: {contact.topic}
                              </span>
                              <button
                                onClick={() => handleDeleteContact(contact._id)}
                                className="text-red-400 hover:text-red-300 text-sm font-semibold"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                          <div className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">
                            {contact.message}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab 5: Manage Blogs */}
              {activeTab === "blogs" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold text-purple-400">Blog Articles</h3>
                    <button
                      onClick={() => {
                        setEditingBlog(null);
                        setBlogForm({
                          title: "",
                          category: "",
                          summary: "",
                          content: "",
                          author: "Martex Team",
                          imageUrl: "",
                        });
                        setShowBlogModal(true);
                      }}
                      className="bg-purple-600 text-white font-bold px-4 py-2 rounded-lg hover:bg-purple-700 transition"
                    >
                      + Add New Article
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-gray-700 text-gray-400 text-sm">
                          <th className="py-3 px-4">Title</th>
                          <th className="py-3 px-4">Category</th>
                          <th className="py-3 px-4">Author</th>
                          <th className="py-3 px-4">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {blogs.map((blog) => (
                          <tr key={blog._id} className="border-b border-gray-700 hover:bg-gray-750 text-sm">
                            <td className="py-4 px-4 font-bold max-w-[200px] truncate">{blog.title}</td>
                            <td className="py-4 px-4">{blog.category}</td>
                            <td className="py-4 px-4">{blog.author}</td>
                            <td className="py-4 px-4 flex gap-2">
                              <button
                                onClick={() => handleEditBlog(blog)}
                                className="text-blue-400 hover:underline font-semibold"
                              >
                                Edit
                              </button>
                              <span className="text-gray-600">|</span>
                              <button
                                onClick={() => handleDeleteBlog(blog._id)}
                                className="text-red-400 hover:underline font-semibold"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Modal 1: Job Add/Edit Form */}
      {showJobModal && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4 backdrop-blur-sm overflow-y-auto">
          <div className="bg-gray-800 border border-gray-700 text-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-6 text-purple-400">
              {editingJob ? "Edit Job Position" : "Create New Job Position"}
            </h2>

            <form onSubmit={handleJobSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-300 mb-1">Job Title*</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Senior Backend Engineer"
                  value={jobForm.title}
                  onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                  className="w-full bg-gray-900 border border-gray-700 px-4 py-3 rounded-lg outline-none focus:border-purple-500 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-300 mb-1">Category*</label>
                  <select
                    value={jobForm.category}
                    onChange={(e) => setJobForm({ ...jobForm, category: e.target.value })}
                    className="w-full bg-gray-900 border border-gray-700 px-4 py-3 rounded-lg outline-none focus:border-purple-500 text-white"
                  >
                    <option value="engineering">Engineering</option>
                    <option value="sales">Sales</option>
                    <option value="marketing">Marketing</option>
                    <option value="design">Design</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-300 mb-1">Type*</label>
                  <select
                    value={jobForm.type}
                    onChange={(e) => setJobForm({ ...jobForm, type: e.target.value })}
                    className="w-full bg-gray-900 border border-gray-700 px-4 py-3 rounded-lg outline-none focus:border-purple-500 text-white"
                  >
                    <option value="Full time">Full time</option>
                    <option value="Remote">Remote</option>
                    <option value="Part time">Part time</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-300 mb-1">Location details*</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vancouver, BC / Remote"
                  value={jobForm.location}
                  onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
                  className="w-full bg-gray-900 border border-gray-700 px-4 py-3 rounded-lg outline-none focus:border-purple-500 text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-300 mb-1">Job Description*</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Brief summary of the role and team..."
                  value={jobForm.description}
                  onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
                  className="w-full bg-gray-900 border border-gray-700 px-4 py-3 rounded-lg outline-none focus:border-purple-500 text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-300 mb-1">Responsibilities (One per line)*</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Responsibility 1&#10;Responsibility 2&#10;Responsibility 3"
                  value={jobForm.responsibilities}
                  onChange={(e) => setJobForm({ ...jobForm, responsibilities: e.target.value })}
                  className="w-full bg-gray-900 border border-gray-700 px-4 py-3 rounded-lg outline-none focus:border-purple-500 text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-300 mb-1">Requirements (One per line)*</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Requirement 1&#10;Requirement 2&#10;Requirement 3"
                  value={jobForm.requirements}
                  onChange={(e) => setJobForm({ ...jobForm, requirements: e.target.value })}
                  className="w-full bg-gray-900 border border-gray-700 px-4 py-3 rounded-lg outline-none focus:border-purple-500 text-white"
                />
              </div>

              <div className="flex gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowJobModal(false);
                    setEditingJob(null);
                  }}
                  className="flex-1 py-3 border border-gray-600 rounded-lg text-gray-300 font-bold hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700 transition"
                >
                  {editingJob ? "Save Changes" : "Create Position"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal 2: Blog Add/Edit Form */}
      {showBlogModal && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4 backdrop-blur-sm overflow-y-auto">
          <div className="bg-gray-800 border border-gray-700 text-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-6 text-purple-400">
              {editingBlog ? "Edit Blog Article" : "Create New Blog Article"}
            </h2>

            <form onSubmit={handleBlogSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-300 mb-1">Article Title*</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 5 steps to secure your server"
                  value={blogForm.title}
                  onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                  className="w-full bg-gray-900 border border-gray-700 px-4 py-3 rounded-lg outline-none focus:border-purple-500 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-300 mb-1">Category*</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Security, Product News"
                    value={blogForm.category}
                    onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                    className="w-full bg-gray-900 border border-gray-700 px-4 py-3 rounded-lg outline-none focus:border-purple-500 text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-300 mb-1">Author*</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Martex Team"
                    value={blogForm.author}
                    onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })}
                    className="w-full bg-gray-900 border border-gray-700 px-4 py-3 rounded-lg outline-none focus:border-purple-500 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-300 mb-1">Image URL*</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. https://domain.com/blog/image.jpg"
                  value={blogForm.imageUrl}
                  onChange={(e) => setBlogForm({ ...blogForm, imageUrl: e.target.value })}
                  className="w-full bg-gray-900 border border-gray-700 px-4 py-3 rounded-lg outline-none focus:border-purple-500 text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-300 mb-1">Article Summary*</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Short 1-2 sentence description shown in lists..."
                  value={blogForm.summary}
                  onChange={(e) => setBlogForm({ ...blogForm, summary: e.target.value })}
                  className="w-full bg-gray-900 border border-gray-700 px-4 py-3 rounded-lg outline-none focus:border-purple-500 text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-300 mb-1">Article Content (Markdown or plain text)*</label>
                <textarea
                  required
                  rows={6}
                  placeholder="Write the full post here..."
                  value={blogForm.content}
                  onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                  className="w-full bg-gray-900 border border-gray-700 px-4 py-3 rounded-lg outline-none focus:border-purple-500 text-white"
                />
              </div>

              <div className="flex gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowBlogModal(false);
                    setEditingBlog(null);
                  }}
                  className="flex-1 py-3 border border-gray-600 rounded-lg text-gray-300 font-bold hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700 transition"
                >
                  {editingBlog ? "Save Changes" : "Create Article"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
