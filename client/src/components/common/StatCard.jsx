const StatCard = ({ title, value, helper, accent = "bg-blue-500" }) => {
  return (
    <div className="card p-5">
      <div className={`h-2 w-16 rounded-full ${accent}`} />
      <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">{title}</p>
      <h3 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{value}</h3>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{helper}</p>
    </div>
  );
};

export default StatCard;
