export type CountryType = {
  value: string;
  label: string;
  code: string;
  states: StateType[];
};

export type StateType = {
  value: string;
  label: string;
  cities: CityType[];
};

export type CityType = {
  value: string;
  label: string;
};
export type ProductType = {
  value: string;
  labelKey: string;
};
