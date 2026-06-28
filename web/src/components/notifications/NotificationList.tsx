type NotificationItem = {
  id: string;
  title: string;
  message: string;
  type: string;
  read: boolean;
};

export function NotificationList({ items }: { items: NotificationItem[] }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.id}
          className={`rounded-xl border p-4 shadow-sm ${
            item.read ? "bg-white" : "bg-green-50 border-green-200"
          }`}
        >
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-green-800">{item.title}</h3>
            <span className="text-xs font-semibold uppercase text-green-700">
              {item.type}
            </span>
          </div>
          <p className="mt-2 text-sm text-gray-700">{item.message}</p>
        </div>
      ))}
    </div>
  );
}