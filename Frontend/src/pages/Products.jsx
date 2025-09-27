import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, addProduct } from "../features/products/productSlice";
import Table from "../components/Table";

export default function Products() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((s) => s.products);
  const [form, setForm] = useState({ name: "", price: "", stock: "", description: "" });

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onAdd = async (e) => {
    e.preventDefault();
    await dispatch(addProduct(form));
    setForm({ name: "", price: "", stock: "", description: "" });
  };

  const columns = [
    { key: "name", title: "Name", dataIndex: "name" },
    { key: "price", title: "Price", dataIndex: "price" },
    { key: "stock", title: "Stock", dataIndex: "stock" },
    { key: "actions", title: "Actions", render: (r) => <span className="text-sm text-gray-500">—</span> },
  ];

  return (
    <div className="md:flex md:space-x-6">
      <div className="md:w-72 bg-white p-4 rounded-xl shadow mb-4 md:mb-0">
        <h3 className="font-semibold mb-3">Add Product</h3>
        <form onSubmit={onAdd} className="space-y-3">
          <input name="name" value={form.name} onChange={onChange} placeholder="Name" className="w-full p-2 border rounded" required />
          <input name="price" value={form.price} onChange={onChange} placeholder="Price" className="w-full p-2 border rounded" />
          <input name="stock" value={form.stock} onChange={onChange} placeholder="Stock" className="w-full p-2 border rounded" />
          <textarea name="description" value={form.description} onChange={onChange} placeholder="Description" className="w-full p-2 border rounded" />
          <button type="submit" className="w-full bg-primary text-white p-2 rounded">{loading ? "Adding..." : "Add"}</button>
        </form>
      </div>

      <div className="flex-1">
        <h3 className="text-xl font-semibold mb-3">Products</h3>
        <Table columns={columns} data={items} />
      </div>
    </div>
  );
}
