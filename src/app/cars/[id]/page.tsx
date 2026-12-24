import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CARS, carName, getCar } from "@/lib/cars";
import { CarDetail } from "./CarDetail";

export function generateStaticParams() {
  return CARS.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: PageProps<"/cars/[id]">): Promise<Metadata> {
  const car = getCar((await params).id);
  return { title: car ? `${carName(car)} ${car.year} — Almaty Ride` : "Car not found" };
}

export default async function CarPage({ params }: PageProps<"/cars/[id]">) {
  const car = getCar((await params).id);
  if (!car) notFound();
  return <CarDetail car={car} />;
}
