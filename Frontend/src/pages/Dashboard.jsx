import Sidebar from "../components/Sidebar";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/products/productSlice";
import { fetchSales } from "../features/sales/salesSlice";
import ProductCard from "../components/ProductCard";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { items: products } = useSelector((s) => s.products);
  const { records: sales } = useSelector((s) => s.sales);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchSales());
  }, [dispatch]);

  return (
    <div className="md:flex md:space-x-6">
      <Sidebar />
      <div className="flex-1 p-4">
        <h2 className="text-2xl font-bold text-primary mb-4">Dashboard</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-sm text-gray-500">Total Products</p>
            <p className="text-2xl font-bold">{products.length}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-sm text-gray-500">Total Sales</p>
            <p className="text-2xl font-bold">{sales.length}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-sm text-gray-500">Revenue</p>
            <p className="text-2xl font-bold">₹{sales.reduce((a,c)=>a+(c.total||0),0)}</p>
          </div>
        </div>

        <h3 className="text-xl font-semibold mb-3">Recent Products</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.slice(0, 6).map((p) => (
            <ProductCard key={p._id || p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
