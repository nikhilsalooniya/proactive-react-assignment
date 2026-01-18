export default function Home() {
  const stats = [
    { label: 'Pending Tasks', count: 7, color: 'bg-orange-500' },
    { label: 'Completed', count: 4, color: 'bg-green-500' },
    { label: 'Issues', count: 2, color: 'bg-red-500' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Dashboard Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className={`${stat.color} text-white p-6 rounded-xl shadow-lg flex flex-col items-center justify-center h-40 transform hover:scale-105 transition duration-300`}>
            <span className="text-5xl font-bold mb-2">{stat.count}</span>
            <span className="text-lg font-medium opacity-90">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}