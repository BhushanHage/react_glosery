import { useGlobal } from '../hooks/useGlobal';

export default function Suppliers() {
  const { suppliers } = useGlobal();

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Suppliers</h1>
      {suppliers.length === 0 ? (
        <p className="mt-2">No suppliers available.</p>
      ) : (
        <ul className="mt-2 space-y-1">
          {suppliers.map((s) => (
            <li key={s.id}>
              <strong>{s.name}</strong> — {s.contact}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
