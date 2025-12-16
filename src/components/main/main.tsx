import { useMemo, useState, type JSX } from "react";
import CurrencySelector from "../currency-selector/currency-selector";
import { Tabs, Checkbox } from "antd";
import CurrencyTable from "../currency-table/currency-table";
import CurrencyChart from "../currency-chart/currency-chart";
import { useAppSelector } from "../../hooks";
import "./main.scss";

function Main(): JSX.Element {
  const { baseCurrency, rates } = useAppSelector((state) => state.currency);
  const [showAboveAverageOnly, setShowAboveAverageOnly] = useState(false);

  const middleCount = useMemo(() => {
    if (rates.length === 0) return 0;
    const sum = rates.reduce((total, item) => total + item.rate, 0);
    return sum / rates.length;
  }, [rates]);

  const filteredRates = useMemo(() => {
    if (!showAboveAverageOnly) return rates;
    return [...rates].filter((rate) => rate.rate > middleCount);
  }, [rates, showAboveAverageOnly, middleCount]);

  const date = new Date();
  return (
    <div className="main">
      <h2 className="main__title">
        Курс Валют (
        {`${date.getDate()}.${date.getMonth() + 1}.${date.getFullYear()}`})
      </h2>
      <div className="main__middle">
        <CurrencySelector />
        <span>
          Средний курс: <strong>{middleCount.toFixed(2)}</strong>
        </span>
      </div>

      <Checkbox
        checked={showAboveAverageOnly}
        onChange={() => setShowAboveAverageOnly(!showAboveAverageOnly)}
        style={{ marginLeft: "auto" }}
      >
        Показать только значения выше среднего
      </Checkbox>

      <Tabs
        defaultActiveKey="1"
        items={[
          {
            key: "1",
            label: "Таблица",
            children: (
              <CurrencyTable
                currency={baseCurrency}
                middleCount={middleCount}
                rates={filteredRates}
              />
            ),
          },
          {
            key: "2",
            label: "График",
            children: (
              <CurrencyChart
                currency={baseCurrency}
                middleCount={middleCount}
                rates={filteredRates}
              />
            ),
          },
        ]}
      />
    </div>
  );
}

export default Main;
