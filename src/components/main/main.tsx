import { type JSX } from "react";
import CurrencySelector from "../currency-selector/currency-selector";
import { Tabs } from "antd";
import CurrencyTable from "../table/table";

function Main(): JSX.Element {
  return (
    <>
      <CurrencySelector />
      <Tabs
        defaultActiveKey="1"
        items={[
          {
            key: "1",
            label: "Tab 1",
            children: <CurrencyTable />,
          },
          {
            key: "2",
            label: "Tab 2",
            children: "Content of Tab Pane 2",
          },
        ]}
      />
    </>
  );
}

export default Main;
