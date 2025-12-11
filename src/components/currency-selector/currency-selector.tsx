import { useEffect, useState, type JSX } from "react";
import { Select } from "antd";
import { getCurrencies } from "../../api/currency";

type Currencies = {
  value: string;
  label: string;
};

const CurrencySelector = (): JSX.Element => {
  const [options, setOptions] = useState<Currencies[]>([]);

  useEffect(() => {
    getCurrencies().then(({ data }) => {
      const opt = Object.keys(data).map((item) => ({
        value: item,
        label: item,
      }));
      setOptions(opt);
    });
  }, []);
  return <Select defaultValue="USD" style={{ width: 220 }} options={options} />;
};

export default CurrencySelector;
