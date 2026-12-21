import { useState } from "react";
import { useApplications } from "../context/ApplicationContext";
import MainLayout from "../layouts/MainLayout";

function Applications() {
  // Get shared application data from Context
  const { applications, setApplications } = useApplications();

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    company: "",
    role: "",
    status: "Applied",
    date: "",
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  // Reset form
  function resetForm() {
    setFormData({
      company: "",
      role: "",
      status: "Applied",
      date: "",
    });

    setEditingId(null);
    setShowForm(false);
  }

  // Open add form
  function handleAdd() {
    resetForm();
    setShowForm(true);
  }

  // Handle input changes
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  // Edit application
  function handleEdit(app) {
    setEditingId(app.id);

    setFormData({
      company: app.company,
      role: app.role,
      status: app.status,
      date: app.date,
    });

    setShowForm(true);
  }

  // Add or update application
  function handleSubmit(event) {
    event.preventDefault();

    if (editingId !== null) {
      setApplications((previousApplications) =>
        previousApplications.map((app) =>
          app.id === editingId ? { ...app, ...formData } : app
        )
      );
    } else {
      const newApplication = {
        id: Date.now(),
        ...formData,
      };

      setApplications((previousApplications) => [
        ...previousApplications,
        newApplication,
      ]);
    }

    resetForm();
  }

  // Delete application
  function handleDelete(id) {
    setApplications((previousApplications) =>
      previousApplications.filter((app) => app.id !== id)
    );

    if (editingId === id) {
      resetForm();
    }
  }

  // Status badge styling
  function getStatusStyle(status) {
    switch (status) {
      case "Applied":
        return "bg-blue-100 text-blue-700";

      case "Interview":
        return "bg-purple-100 text-purple-700";

      case "Offer":
        return "bg-green-100 text-green-700";

      case "Rejected":
        return "bg-red-100 text-red-700";

      default:
        return "bg-slate-100 text-slate-700";
    }
  }

  // Search and filter
  const filteredApplications = applications.filter((app) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      app.company.toLowerCase().includes(search) ||
      app.role.toLowerCase().includes(search);

    const matchesStatus = filterStatus === "All" || app.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <MainLayout>
      <div>
        {/* Page heading */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Applications</h1>

            <p className="mt-2 text-slate-500">
              Track and manage your job applications.
            </p>
          </div>

          <button
            onClick={handleAdd}
            className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700"
          >
            + Add Application
          </button>
        </div>

        {/* Search and filter */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <input
            type="text"
            placeholder="Search company or job role..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
          />

          <select
            value={filterStatus}
            onChange={(event) => setFilterStatus(event.target.value)}
            className="rounded-lg border border-slate-300 p-3"
          >
            <option value="All">All Statuses</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        {/* Add / Edit form */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mt-6 space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-lg font-semibold text-slate-900">
              {editingId !== null ? "Edit Application" : "Add New Application"}
            </h2>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Company Name
              </label>

              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Enter company name"
                required
                className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Job Role
              </label>

              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                placeholder="Enter job role"
                required
                className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Application Date
              </label>

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Application Status
              </label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
              >
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700"
              >
                {editingId !== null ? "Update Application" : "Save Application"}
              </button>

              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg border border-slate-300 px-5 py-2.5 text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Applications table */}
        <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-sm text-slate-600">
              <tr>
                <th className="p-4">Company</th>
                <th className="p-4">Role</th>
                <th className="p-4">Date</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredApplications.length > 0 ? (
                filteredApplications.map((app) => (
                  <tr
                    key={app.id}
                    className="border-t border-slate-100 hover:bg-slate-50"
                  >
                    <td className="p-4 font-medium text-slate-900">
                      {app.company}
                    </td>

                    <td className="p-4 text-slate-600">{app.role}</td>

                    <td className="p-4 text-slate-600">{app.date}</td>

                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                          app.status
                        )}`}
                      >
                        {app.status}
                      </span>
                    </td>

                    <td className="p-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(app)}
                          className="rounded-lg bg-blue-100 px-3 py-1.5 text-sm font-medium text-blue-700 hover:bg-blue-200"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(app.id)}
                          className="rounded-lg bg-red-100 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-200"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="p-10 text-center text-slate-500">
                    {applications.length === 0
                      ? "No applications yet. Add your first application!"
                      : "No matching applications found."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Dynamic count */}
        <p className="mt-4 text-sm text-slate-500">
          Showing {filteredApplications.length} of {applications.length}{" "}
          applications
        </p>
      </div>
    </MainLayout>
  );
}

export default Applications;
