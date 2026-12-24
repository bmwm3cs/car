export type Car = {
  id: string;
  brand: string;
  model: string;
  year: number;
  class: string;
  body: string;
  transmission: string;
  color: string;
  colorHex: string;
  engine: string | null;
  electric: boolean;
  drive: string;
  horsepower: number;
  zeroToHundred: number;
  maxSpeed: number;
  seats: number;
  doors: number;
  priceOmr: number;
  mileageKm: number | null;
  image: string;
  tagline: string;
};

export const TRIP = {
  destination: "Almaty",
  start: "8 Jan",
  end: "16 Jan",
  days: 8,
};

export const CARS: Car[] = [
  {
    id: "audi-q5",
    brand: "Audi",
    model: "Q5",
    year: 2021,
    class: "Business",
    body: "SUV / Off-road",
    transmission: "Automatic",
    color: "Grey",
    colorHex: "#6b6e72",
    engine: "2.0",
    electric: false,
    drive: "All-wheel",
    horsepower: 280,
    zeroToHundred: 6.3,
    maxSpeed: 237,
    seats: 5,
    doors: 5,
    priceOmr: 304,
    mileageKm: 1600,
    image: "/cars/audi-q5.jpg",
    tagline: "A refined German SUV with quattro grip and the highest top speed of the group.",
  },
  {
    id: "byd-tang",
    brand: "BYD",
    model: "Tang",
    year: 2023,
    class: "Business, Electric",
    body: "SUV / Off-road",
    transmission: "Automatic",
    color: "Black",
    colorHex: "#141414",
    engine: null,
    electric: true,
    drive: "All-wheel",
    horsepower: 517,
    zeroToHundred: 4.4,
    maxSpeed: 180,
    seats: 5,
    doors: 5,
    priceOmr: 334,
    mileageKm: 2000,
    image: "/cars/byd-tang.jpg",
    tagline: "The most powerful pick: a big electric SUV with 517 hp and a generous 2,000 km allowance.",
  },
  {
    id: "kia-sportage",
    brand: "Kia",
    model: "Sportage",
    year: 2026,
    class: "Standard",
    body: "SUV / Off-road",
    transmission: "Automatic",
    color: "Grey",
    colorHex: "#8a8d90",
    engine: "2.5",
    electric: false,
    drive: "All-wheel",
    horsepower: 190,
    zeroToHundred: 9.4,
    maxSpeed: 201,
    seats: 5,
    doors: 5,
    priceOmr: 287,
    mileageKm: null,
    image: "/cars/kia-sportage.jpg",
    tagline: "The newest car on the list and the only one with unlimited mileage. Drive anywhere.",
  },
  {
    id: "zeekr-x",
    brand: "Zeekr",
    model: "X",
    year: 2019,
    class: "Business, Electric",
    body: "SUV / Off-road",
    transmission: "Automatic",
    color: "Grey",
    colorHex: "#7c7f83",
    engine: null,
    electric: true,
    drive: "All-wheel",
    horsepower: 428,
    zeroToHundred: 3.7,
    maxSpeed: 190,
    seats: 5,
    doors: 5,
    priceOmr: 283,
    mileageKm: 1373,
    image: "/cars/zeekr-x.jpg",
    tagline: "A compact electric rocket: 0-100 km/h in 3.7 seconds, the quickest of the bunch.",
  },
  {
    id: "toyota-rav4",
    brand: "Toyota",
    model: "RAV4",
    year: 2021,
    class: "Standard",
    body: "SUV / Off-road",
    transmission: "Automatic",
    color: "Grey",
    colorHex: "#74777a",
    engine: "2.0",
    electric: false,
    drive: "All-wheel",
    horsepower: 173,
    zeroToHundred: 11,
    maxSpeed: 190,
    seats: 5,
    doors: 5,
    priceOmr: 263,
    mileageKm: 1600,
    image: "/cars/toyota-rav4.jpg",
    tagline: "The cheapest option and a famously reliable all-wheel-drive companion for mountain roads.",
  },
];

export const CHEAPEST_ID = CARS.reduce((a, b) => (b.priceOmr < a.priceOmr ? b : a)).id;

export function getCar(id: string) {
  return CARS.find((c) => c.id === id);
}

export function carName(car: Car) {
  return `${car.brand} ${car.model}`;
}

export function mileageLabel(car: Car) {
  return car.mileageKm === null ? "Unlimited km" : `${car.mileageKm.toLocaleString("en-US")} km`;
}

export function pricePerDay(car: Car) {
  return Math.round(car.priceOmr / TRIP.days);
}
