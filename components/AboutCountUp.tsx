"use client";
import CountUp from "react-countup";

interface IProps {
  count: number;
}

export default function AboutCountUp({ count }: IProps) {
  return <CountUp start={0} end={count} enableScrollSpy scrollSpyOnce />;
}
