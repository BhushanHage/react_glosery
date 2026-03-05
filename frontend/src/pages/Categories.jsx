import { useGlobal } from '../hooks/useGlobal';

export default function Categories() {
  const { categories } = useGlobal();

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Categories</h1>
      {categories.length === 0 ? (
        <p className="mt-2">No categories defined.</p>
      ) : (
        <ul className="mt-2 list-disc list-inside">
          {categories.map((c, idx) => (
            <li key={idx}>{c}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
