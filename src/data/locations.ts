export type Province = {
  id: number;
  name: string;
};

export type Regency = {
  id: number;
  name: string;
  province_id: number;
};

export type District = {
  id: number;
  name: string;
  regency_id: number;
};

export const provinces: Province[] = [
  { id: 1, name: "Kepulauan Riau" },
  { id: 2, name: "DKI Jakarta" },
  { id: 3, name: "Bali" },
];

export const regencies: Regency[] = [
  { id: 1, name: "Kota Batam", province_id: 1 },
  { id: 2, name: "Kota Tanjung Pinang", province_id: 1 },
  { id: 3, name: "Jakarta Selatan", province_id: 2 },
  { id: 4, name: "Jakarta Barat", province_id: 2 },
  { id: 5, name: "Kota Denpasar", province_id: 3 },
  { id: 6, name: "Badung", province_id: 3 },
];

export const districts: District[] = [
  { id: 1, name: "Batam Kota", regency_id: 1 },
  { id: 2, name: "Batu Ampar", regency_id: 1 },
  { id: 3, name: "Belakang Padang", regency_id: 1 },
  { id: 7, name: "Kebayoran Baru", regency_id: 3 },
  { id: 8, name: "Kebayoran Lama", regency_id: 3 },
  { id: 9, name: "Cilandak", regency_id: 3 },
  { id: 13, name: "Denpasar Selatan", regency_id: 5 },
  { id: 14, name: "Denpasar Barat", regency_id: 5 },
  { id: 15, name: "Denpasar Utara", regency_id: 5 },
];