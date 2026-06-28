// web/src/app/dashboard/admin/page.tsx
export default function AdminDashboard() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold text-green-800">Admin Dashboard</h1>
      <p className="mt-2 text-gray-600">
        National overview of users, livestock, health, and platform activity.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-4">
        <Card title="Total Users" value="1,248" />
        <Card title="Registered Livestock" value="18,430" />
        <Card title="Active Outbreaks" value="3" />
        <Card title="Open Permits" value="27" />
      </div>

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <Panel title="Regional Livestock Statistics">
          <ListItem text="Otjozondjupa — 4,200 animals" />
          <ListItem text="Omaheke — 3,850 animals" />
          <ListItem text="Hardap — 2,960 animals" />
        </Panel>

        <Panel title="System Alerts">
          <ListItem text="NamLITS sync completed successfully" />
          <ListItem text="12 vaccination reminders sent today" />
          <ListItem text="2 loan applications awaiting review" />
        </Panel>
      </section>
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

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
      <div className="mt-4 space-y-3">{children}</div>
    </div>
  );
}

function ListItem({ text }: { text: string }) {
  return (
    <div className="rounded-lg bg-green-50 px-4 py-3 text-sm text-gray-700">
      {text}
    </div>
  );
}