// web/src/app/dashboard/veterinary/page.tsx
export default function VeterinaryDashboard() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold text-green-800">Veterinary Dashboard</h1>
      <p className="mt-2 text-gray-600">
        Monitor animal health, outbreaks, and movement permits.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-4">
        <Card title="Pending Permits" value="12" />
        <Card title="Active Outbreaks" value="3" />
        <Card title="Inspections Today" value="8" />
        <Card title="Vaccinations Due" value="46" />
      </div>

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <Panel title="Recent Outbreak Alerts">
          <ListItem text="Foot-and-mouth warning — Otjozondjupa" />
          <ListItem text="Anthrax monitoring — Omaheke" />
          <ListItem text="Lumpy skin disease — Kavango East" />
        </Panel>

        <Panel title="Pending Movement Permits">
          <ListItem text="Permit #1024 — Okahandja to Windhoek" />
          <ListItem text="Permit #1025 — Gobabis to Otjiwarongo" />
          <ListItem text="Permit #1026 — Mariental to Keetmanshoop" />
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