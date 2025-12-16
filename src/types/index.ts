export interface PeriodRatesResponse {
  rates: {
    [date: string]: Record<string, number>;
  };
}

export interface Currencies {
  value: string;
  label: string;
}

export interface ChartDataItem {
  date: string;
  rate: number;
}

export interface CurrencyRate {
  currency: string;
  rate: number;
}

export interface Row {
  key: string;
  currency: string;
  rate: number;
}
