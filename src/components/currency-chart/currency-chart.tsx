import { useEffect } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine,
  Cell,
} from "recharts";
import { useAppDispatch, useAppSelector } from "../../hooks";
import {
  fetchCurrency,
  setBaseCurrency,
  type CurrencyRate,
} from "../../features/currency/currencySlice";

interface Props {
  currency: string;
  middleCount: number;
  rates: CurrencyRate[];
}

const CurrencyChart = ({ currency, middleCount, rates }: Props) => {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.currency);

  useEffect(() => {
    dispatch(fetchCurrency(currency));
  }, [currency, dispatch]);

  const data = rates.map((rate) => ({
    currency: rate.currency,
    amount: rate.rate,
  }));

  const changeCurrency = (data: string) => {
    if (data) {
      dispatch(setBaseCurrency(data));
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ width: "100%", height: 400 }}>
      <ResponsiveContainer style={{ aspectRatio: 1.618 }}>
        <BarChart data={data}>
          <XAxis dataKey="currency" />
          <YAxis />
          <Tooltip />
          <ReferenceLine
            y={middleCount}
            stroke="black"
            label={middleCount.toFixed(2)}
          />
          <Bar type="monotone" dataKey="amount" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.amount > middleCount ? "red" : "green"}
                onClick={() => changeCurrency(entry.currency)}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CurrencyChart;
