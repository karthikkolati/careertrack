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

  const [errors, setErrors] = useState({});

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

    setErrors({});
    setEditingId(null);
    setShowForm(false);
  }

  // Open add form
  function handleAdd() {
    resetForm();
    setShowForm(true);
  }

  // Handle input changes
  function validateSingleField(name, value) {
    const trimmedValue = value.trim();

    switch (name) {
      case "company":
        if (!trimmedValue) return "Company name is required";
        if (trimmedValue.length < 2)
          return "Company name must have at least 2 characters";
        return "";

      case "role":
        if (!trimmedValue) return "Job role is required";
        if (trimmedValue.length < 2)
          return "Job role must have at least 2 characters";
        return "";

      case "date": {
        if (!value) return "Application date is required";

        const selectedDate = new Date(`${value}T00:00:00`);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (Number.isNaN(selectedDate.getTime()))
          return "Please enter a valid date";

        if (selectedDate > today)
          return "Application date cannot be in the future";

        return "";
      }

      case "status":
        return ["Applied", "Interview", "Offer", "Rejected"].includes(value)
          ? ""
          : "Please select a valid status";

      default:
        return "";
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;

    const updatedData = {
      ...formData,
      [name]: value,
    };

    setFormData(updatedData);

    const error = validateSingleField(name, value);

    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: error,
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

    setErrors({});
    setShowForm(true);
  }

  function validateForm() {
    const newErrors = {};

    const company = formData.company.trim();
    const role = formData.role.trim();

    if (!company) {
      newErrors.company = "Company name is required";
    } else if (company.length < 2) {
      newErrors.company = "Company name must have at least 2 characters";
    }

    if (!role) {
      newErrors.role = "Job role is required";
    } else if (role.length < 2) {
      newErrors.role = "Job role must have at least 2 characters";
    }

    const validStatuses = ["Applied", "Interview", "Offer", "Rejected"];

    if (!validStatuses.includes(formData.status)) {
      newErrors.status = "Please select a valid status";
    }

    if (!formData.date) {
      newErrors.date = "Application date is required";
    } else {
      const selectedDate = new Date(`${formData.date}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (Number.isNaN(selectedDate.getTime())) {
        newErrors.date = "Please enter a valid date";
      } else if (selectedDate > today) {
        newErrors.date = "Application date cannot be in the future";
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  // Add or update application
  function handleSubmit(event) {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    const cleanedData = {
      ...formData,
      company: formData.company.trim(),
      role: formData.role.trim(),
    };

    if (editingId !== null) {
      setApplications((previousApplications) =>
        previousApplications.map((app) =>
          app.id === editingId ? { ...app, ...cleanedData } : app
        )
      );
    } else {
      const newApplication = {
        id: Date.now(),
        ...cleanedData,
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
            type="button"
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
            noValidate
            className="mt-6 space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-lg font-semibold text-slate-900">
              {editingId !== null ? "Edit Application" : "Add New Application"}
            </h2>

            {/* Company Name */}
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
                aria-invalid={Boolean(errors.company)}
                className={`w-full rounded-lg border p-3 outline-none focus:border-blue-500 ${
                  errors.company ? "border-red-500" : "border-slate-300"
                }`}
              />

              {errors.company && (
                <p className="mt-1 text-sm text-red-600">{errors.company}</p>
              )}
            </div>

            {/* Job Role */}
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
                aria-invalid={Boolean(errors.role)}
                className={`w-full rounded-lg border p-3 outline-none focus:border-blue-500 ${
                  errors.role ? "border-red-500" : "border-slate-300"
                }`}
              />

              {errors.role && (
                <p className="mt-1 text-sm text-red-600">{errors.role}</p>
              )}
            </div>

            {/* Application Date */}
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Application Date
              </label>

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                aria-invalid={Boolean(errors.date)}
                className={`w-full rounded-lg border p-3 outline-none focus:border-blue-500 ${
                  errors.date ? "border-red-500" : "border-slate-300"
                }`}
              />

              {errors.date && (
                <p className="mt-1 text-sm text-red-600">{errors.date}</p>
              )}
            </div>

            {/* Application Status */}
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">
                Application Status
              </label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                aria-invalid={Boolean(errors.status)}
                className={`w-full rounded-lg border p-3 outline-none focus:border-blue-500 ${
                  errors.status ? "border-red-500" : "border-slate-300"
                }`}
              >
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>

              {errors.status && (
                <p className="mt-1 text-sm text-red-600">{errors.status}</p>
              )}
            </div>

            {/* Form Buttons */}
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

        {/* Applications Table */}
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
                          type="button"
                          onClick={() => handleEdit(app)}
                          className="rounded-lg bg-blue-100 px-3 py-1.5 text-sm font-medium text-blue-700 hover:bg-blue-200"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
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
