// web/src/app/dashboard/agribank/page.tsx
export default function AgribankDashboard() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold text-green-800">Agribank Dashboard</h1>
      <p className="mt-2 text-gray-600">
        Review loan applications and assess livestock-backed financing.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-4">
        <Card title="Pending Applications" value="18" />
        <Card title="Approved Loans" value="7" />
        <Card title="Rejected Loans" value="3" />
        <Card title="Financed Livestock" value="142" />
      </div>

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <Panel title="Recent Loan Applications">
          <ListItem text="Johannes Farmer — N$50,000 — Herd expansion" />
          <ListItem text="Maria Nujoma — N$25,000 — Feed purchase" />
          <ListItem text="Petrus Shilongo — N$80,000 — Farm equipment" />
        </Panel>

        <Panel title="Risk & Valuation Summary">
          <ListItem text="Average herd value assessed: N$120,000" />
          <ListItem text="Low-risk applications: 11" />
          <ListItem text="High-risk applications: 2" />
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