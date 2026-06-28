// web/src/app/dashboard/meatco/page.tsx
export default function MeatcoDashboard() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold text-green-800">Meatco Dashboard</h1>
      <p className="mt-2 text-gray-600">
        View available livestock, schedule collections, and track slaughter updates.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-4">
        <Card title="Available Livestock" value="58" />
        <Card title="Scheduled Collections" value="9" />
        <Card title="Slaughtered Today" value="14" />
        <Card title="Pending Payments" value="6" />
      </div>

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <Panel title="Livestock Available for Purchase">
          <ListItem text="Brahman Cattle — 420kg — Okahandja — Healthy" />
          <ListItem text="Damara Sheep — 42kg — Keetmanshoop — Healthy" />
          <ListItem text="Boer Goat — 38kg — Gobabis — Vaccinated" />
        </Panel>

        <Panel title="Recent Slaughter & Payment Updates">
          <ListItem text="NA-001-CATTLE — Grade A — 210kg — N$8,400" />
          <ListItem text="NA-014-SHEEP — Grade B — 18kg — N$720" />
          <ListItem text="NA-022-GOAT — Grade A — 16kg — N$640" />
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