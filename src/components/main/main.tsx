import { type JSX } from "react";
import CurrencySelector from "../currency-selector/currency-selector";
import { Tabs } from "antd";
import CurrencyTable from "../currency-table/currency-table";
import CurrencyChart from "../currency-chart/currency-chart";
import { useAppSelector } from "../../hooks";

function Main(): JSX.Element {
  const { baseCurrency } = useAppSelector((state) => state.currency);

  return (
    <>
      <CurrencySelector />

      <Tabs
        defaultActiveKey="1"
        items={[
          {
            key: "1",
            label: "Таблица",
            children: <CurrencyTable currency={baseCurrency} />,
          },
          {
            key: "2",
            label: "График",
            children: <CurrencyChart currency={baseCurrency} />,
          },
        ]}
      />
    </>
  );
}

export default Main;
