import { useGlobal } from '../hooks/useGlobal';
import { formatPrice } from '../utils/format';

export default function Products() {
  const { products } = useGlobal();

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Products</h1>
      {products.length === 0 ? (
        <p className="mt-2">No products available.</p>
      ) : (
        <table className="mt-4 w-full table-auto border-collapse">
          <thead>
            <tr>
              <th className="border p-2">Name</th>
              <th className="border p-2">Category</th>
              <th className="border p-2">Quantity</th>
              <th className="border p-2">Price</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="text-center">
                <td className="border p-2">{p.name}</td>
                <td className="border p-2">{p.category}</td>
                <td className="border p-2">{p.quantity}</td>
                <td className="border p-2">{formatPrice(p.price)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
