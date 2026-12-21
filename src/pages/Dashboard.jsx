
import MainLayout from "../layouts/MainLayout";
import StatCard from "../components/StatCard";
import { useApplications } from "../context/ApplicationContext";

function Dashboard() {
  const { applications } = useApplications();

  // Calculate dashboard statistics
  const totalApplications = applications.length;

  const totalInterviews = applications.filter(
    (app) => app.status === "Interview"
  ).length;

  const totalOffers = applications.filter(
    (app) => app.status === "Offer"
  ).length;

  const totalRejected = applications.filter(
    (app) => app.status === "Rejected"
  ).length;

  return (
    <MainLayout>
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Welcome back!
        </h1>

        <p className="mt-2 text-slate-500">
          Here's what's happening with your job search.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Applications"
            value={totalApplications}
            description="Total jobs applied"
          />

          <StatCard
            title="Interviews"
            value={totalInterviews}
            description="Interview applications"
          />

          <StatCard
            title="Offers"
            value={totalOffers}
            description="Offers received"
          />

          <StatCard
            title="Rejected"
            value={totalRejected}
            description="Rejected applications"
          />
        </div>
      </div>
    </MainLayout>
  );
}

export default Dashboard;
