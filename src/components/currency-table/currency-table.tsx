import { useEffect } from "react";
import { Table } from "antd";
import { useAppDispatch, useAppSelector } from "../../hooks";
import {
  fetchCurrency,
  type CurrencyRate,
} from "../../features/currency/currencySlice";
import type { Row } from "../../types";

interface Props {
  currency: string;
  middleCount: number;
  rates: CurrencyRate[];
}

const CurrencyTable = ({ currency, middleCount, rates }: Props) => {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.currency);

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
    {
      title: "Валюта",
      dataIndex: "currency",
      render: (value: string, record: Row) => (
        <span
          style={{
            color: record.rate > middleCount ? "red" : "black",
          }}
        >
          {value}
        </span>
      ),
    },
    {
      title: "Курс",
      dataIndex: "rate",
      render: (value: number) => (
        <span
          style={{
            color: value > middleCount ? "red" : "black",
          }}
        >
          {value.toFixed(4)}
        </span>
      ),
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
