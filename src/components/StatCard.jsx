
function StatCard({ title, value, description }) {

  return (

    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">

      <p className="text-sm text-slate-500">
        {title}
      </p>

      <h2 className="text-3xl font-bold text-slate-900 mt-3">
        {value}
      </h2>

      <p className="text-sm text-slate-500 mt-2">
        {description}
      </p>

    </div>

  )
}

export default StatCard
