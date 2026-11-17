export type House = {
  id: string;
  name: string;
  address: string;
  floors: number;
  entrances: number;
};

export type Staff = {
  id: string;
  name: string;
  role: string;
  houseIds: string[];
};

export type Service = {
  id: string;
  title: string;
};
