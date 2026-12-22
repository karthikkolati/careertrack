import MainLayout from "../layouts/MainLayout";
import { useApplications } from "../context/useApplications";

const columns = [
  {
    title: "Applied",
    color: "border-blue-500",
    badge: "bg-blue-100 text-blue-700",
  },
  {
    title: "Interview",
    color: "border-purple-500",
    badge: "bg-purple-100 text-purple-700",
  },
  {
    title: "Offer",
    color: "border-green-500",
    badge: "bg-green-100 text-green-700",
  },
  {
    title: "Rejected",
    color: "border-red-500",
    badge: "bg-red-100 text-red-700",
  },
];

function Kanban() {
  const { applications, setApplications } = useApplications();

  function handleDragStart(event, id) {
    event.dataTransfer.setData("applicationId", String(id));
    event.dataTransfer.effectAllowed = "move";
  }

  function handleDragOver(event) {
    event.preventDefault();
  }

  function handleDrop(event, newStatus) {
    event.preventDefault();

    const id = Number(event.dataTransfer.getData("applicationId"));

    if (!id) return;

    setApplications((previousApplications) =>
      previousApplications.map((app) =>
        app.id === id ? { ...app, status: newStatus } : app
      )
    );
  }

  return (
    <MainLayout>
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Kanban Board</h1>

        <p className="mt-2 text-slate-500">
          Drag applications between columns to update their status.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {columns.map((column) => {
            const columnApplications = applications.filter(
              (app) => app.status === column.title
            );

            return (
              <div
                key={column.title}
                onDragOver={handleDragOver}
                onDrop={(event) => handleDrop(event, column.title)}
                className={`min-h-80 rounded-xl border border-slate-200 border-t-4 ${column.color} bg-slate-50 p-4`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="font-semibold text-slate-800">
                    {column.title}
                  </h2>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${column.badge}`}
                  >
                    {columnApplications.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {columnApplications.map((app) => (
                    <div
                      key={app.id}
                      draggable
                      onDragStart={(event) => handleDragStart(event, app.id)}
                      className="cursor-grab rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md active:cursor-grabbing"
                    >
                      <h3 className="font-semibold text-slate-900">
                        {app.company}
                      </h3>

                      <p className="mt-1 text-sm text-slate-600">{app.role}</p>

                      <p className="mt-3 text-xs text-slate-400">
                        Applied: {app.date}
                      </p>
                    </div>
                  ))}

                  {columnApplications.length === 0 && (
                    <p className="rounded-lg border border-dashed border-slate-300 p-4 text-center text-sm text-slate-400">
                      Drop applications here
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </MainLayout>
  );
}

export default Kanban;
