// web/src/app/dashboard/farmer/page.tsx
export default function FarmerDashboard() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold text-green-800">Farmer Dashboard</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Card title="Livestock" value="24" />
        <Card title="Pending Permits" value="2" />
        <Card title="Notifications" value="5" />
      </div>
    </main>
  );
}

function Card({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="mt-2 text-3xl font-bold">{value}</p>
    </div>
  );
}