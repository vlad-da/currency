import { useEffect, type JSX } from "react";
import { Select } from "antd";
import { useAppDispatch, useAppSelector } from "../../hooks";
import {
  fetchCurrencies,
  setBaseCurrency,
} from "../../features/currency/currencySlice";
import "./selector.scss";

const CurrencySelector = (): JSX.Element => {
  const dispatch = useAppDispatch();
  const { baseCurrency, currencies, loading } = useAppSelector(
    (state) => state.currency
  );

  useEffect(() => {
    dispatch(fetchCurrencies());
  }, [dispatch]);

  const handleChange = (newValue: string) => {
    dispatch(setBaseCurrency(newValue));
  };

  return (
    <Select
      className="select"
      value={baseCurrency}
      onChange={handleChange}
      loading={loading}
      style={{ width: 220 }}
      options={currencies}
    />
  );
};

export default CurrencySelector;
