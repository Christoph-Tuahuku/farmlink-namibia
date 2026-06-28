export function ListItem({ text }: { text: string }) {
  return (
    <div className="rounded-lg bg-green-50 px-4 py-3 text-sm text-gray-700">
      {text}
    </div>
  );
}