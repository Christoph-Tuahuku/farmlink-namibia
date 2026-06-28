type LivestockItem = {
  earTag: string;
  species: string;
  breed?: string;
  weightKg?: number;
  status: string;
};

export function LivestockTable({ items }: { items: LivestockItem[] }) {
  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-green-50 text-gray-700">
          <tr>
            <th className="px-4 py-3">Ear Tag</th>
            <th className="px-4 py-3">Species</th>
            <th className="px-4 py-3">Breed</th>
            <th className="px-4 py-3">Weight</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.earTag} className="border-t">
              <td className="px-4 py-3 font-medium">{item.earTag}</td>
              <td className="px-4 py-3">{item.species}</td>
              <td className="px-4 py-3">{item.breed || "-"}</td>
              <td className="px-4 py-3">{item.weightKg ? `${item.weightKg} kg` : "-"}</td>
              <td className="px-4 py-3">{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}