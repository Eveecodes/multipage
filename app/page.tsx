export default function HomePage() {
  return (
    <div>
      <h1 className="mb-4 text-xl">Responsive Layout</h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="border p-4">Box 1</div>
        <div className="border p-4">Box 2</div>
        <div className="border p-4">Box 3</div>
      </div>
    </div>
  );
}
