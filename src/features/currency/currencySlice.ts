import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { getCurrencies, getCurrency } from "../../api/currency";

export interface CurrencyRate {
  currency: string;
  rate: number;
}

export interface CurrencyState {
  baseCurrency: string;
  rates: CurrencyRate[];
  currencies: { value: string; label: string }[];
  loading: boolean;
  error: string | null;
}

const initialState: CurrencyState = {
  baseCurrency: localStorage.getItem("currency") || "USD",
  rates: [],
  currencies: [],
  loading: false,
  error: null,
};

export const fetchCurrencies = createAsyncThunk(
  "currency/fetchCurrencies",
  async () => {
    const response = await getCurrencies();
    return Object.entries(response.data).map(([code, name]) => ({
      value: code,
      label: `${code} — ${name}`,
    }));
  }
);

export const fetchCurrency = createAsyncThunk(
  "currency/fetchCurrency",
  async (cur: string) => {
    const response = await getCurrency(cur);
    return Object.entries(response.data.rates)
      .slice(0, 7)
      .map(([code, rate]) => ({
        currency: code,
        rate: rate as number,
      }));
  }
);

const currencySlice = createSlice({
  name: "currency",
  initialState,
  reducers: {
    setBaseCurrency: (state, action: PayloadAction<string>) => {
      state.baseCurrency = action.payload;
      localStorage.setItem("currency", action.payload);
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCurrencies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCurrencies.fulfilled, (state, action) => {
        state.loading = false;
        state.currencies = action.payload;
      })
      .addCase(fetchCurrencies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Ошибка загрузки валют";
      })
      .addCase(fetchCurrency.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCurrency.fulfilled, (state, action) => {
        state.loading = false;
        state.rates = action.payload;
      })
      .addCase(fetchCurrency.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Ошибка загрузки валюты";
      });
  },
});

export const { setBaseCurrency, clearError } = currencySlice.actions;
export default currencySlice.reducer;
