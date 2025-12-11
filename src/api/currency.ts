import axios from "axios";

export const getCurrencies = () =>
  axios.get("https://api.frankfurter.app/currencies");

export const getCurrency = (cur: string) =>
  axios.get(`https://api.frankfurter.app/latest?from=${cur}`);
