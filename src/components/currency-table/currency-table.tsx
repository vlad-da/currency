import { useEffect } from "react";
import { Table } from "antd";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { fetchCurrency } from "../../features/currency/currencySlice";

interface Props {
  currency: string;
}

interface Row {
  key: string;
  currency: string;
  rate: number;
}

const CurrencyTable = ({ currency }: Props) => {
  const dispatch = useAppDispatch();
  const { rates, loading } = useAppSelector((state) => state.currency);

  useEffect(() => {
    dispatch(fetchCurrency(currency));
  }, [currency, dispatch]);

  const rows: Row[] = [...rates]
    .map((rate) => ({
      key: rate.currency,
      currency: rate.currency,
      rate: rate.rate,
    }))
    .sort((a: Row, b: Row) => b.rate - a.rate);

  const columns = [
    { title: "Валюта", dataIndex: "currency" },
    {
      title: "Курс",
      dataIndex: "rate",
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={rows}
      loading={loading}
      pagination={false}
    />
  );
};

export default CurrencyTable;
