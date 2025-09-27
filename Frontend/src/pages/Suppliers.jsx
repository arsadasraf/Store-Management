import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchSuppliers } from "../features/suppliers/supplierSlice";
import Table from "../components/Table";

export default function Suppliers() {
  const dispatch = useDispatch();
  const { list } = useSelector((s) => s.suppliers);

  useEffect(() => {
    dispatch(fetchSuppliers());
  }, [dispatch]);

  const columns = [
    { key: "name", title: "Name", dataIndex: "name" },
    { key: "contact", title: "Contact", dataIndex: "contact" },
    { key: "email", title: "Email", dataIndex: "email" },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-primary mb-4">Suppliers</h2>
      <Table columns={columns} data={list} />
    </div>
  );
}
