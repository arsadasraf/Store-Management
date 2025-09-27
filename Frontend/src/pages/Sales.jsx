import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchSales } from "../features/sales/salesSlice";
import Table from "../components/Table";
import formatDate from "../utils/formatDate";

export default function Sales() {
  const dispatch = useDispatch();
  const { records } = useSelector((s) => s.sales);

  useEffect(() => {
    dispatch(fetchSales());
  }, [dispatch]);

  const columns = [
    { key: "id", title: "Invoice", dataIndex: "_id" },
    { key: "date", title: "Date", render: (r) => formatDate(r.createdAt) },
    { key: "total", title: "Total", dataIndex: "total" },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-primary mb-4">Sales</h2>
      <Table columns={columns} data={records} />
    </div>
  );
}
