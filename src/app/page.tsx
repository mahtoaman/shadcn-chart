"use client";
import { ChartAreaDefault } from "@/components/line-chart";
import MyChart from "../components/my-chart";

export default function Home() {
  return (
    <>
      <div className="flex">
        <div className="bar-chart w-50%">
          <MyChart />
        </div>
        <div className="line-chart w-50%">
          <ChartAreaDefault />
        </div>
      </div>
    </>
  );
}
