import { useEffect } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { fetchCurrency } from "../../features/currency/currencySlice";

interface Props {
  currency: string;
}

const CurrencyChart = ({ currency }: Props) => {
  const dispatch = useAppDispatch();
  const { rates, loading } = useAppSelector((state) => state.currency);

  useEffect(() => {
    dispatch(fetchCurrency(currency));
  }, [currency, dispatch]);

  const data = rates.map((rate) => ({
    currency: rate.currency,
    amount: rate.rate,
  }));

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ width: "100%", height: 400 }}>
      <ResponsiveContainer style={{ aspectRatio: 1.618 }}>
        <BarChart data={data}>
          <XAxis dataKey="currency" />
          <YAxis />
          <Tooltip />
          <Bar type="monotone" dataKey="amount" fill="green" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CurrencyChart;
