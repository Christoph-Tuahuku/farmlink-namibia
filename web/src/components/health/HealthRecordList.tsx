type HealthRecord = {
  id: string;
  livestock: string;
  type: string;
  description: string;
  date: string;
  nextDueDate?: string;
};

export function HealthRecordList({ records }: { records: HealthRecord[] }) {
  return (
    <div className="space-y-3">
      {records.map((record) => (
        <div key={record.id} className="rounded-xl border bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-green-800">{record.livestock}</h3>
            <span className="text-xs font-semibold uppercase text-green-700">
              {record.type}
            </span>
          </div>
          <p className="mt-2 text-sm text-gray-700">{record.description}</p>
          <p className="mt-2 text-sm text-gray-500">Date: {record.date}</p>
          {record.nextDueDate ? (
            <p className="mt-1 text-sm font-medium text-amber-700">
              Next due: {record.nextDueDate}
            </p>
          ) : null}
        </div>
      ))}
    </div>
  );
}