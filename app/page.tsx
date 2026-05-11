import {
  Events,
  HeroWrapper,
  HomeTeam,
  LatestNews,
  MissionAndVision,
  OurValues,
  Programs,
  WhatWeHaveDone,
} from "@/components/home";

export default function Home() {
  return (
    <>
      <HeroWrapper />
      <MissionAndVision />
      <OurValues />
      <WhatWeHaveDone />
      <Programs />
      <Events />
      <HomeTeam />
      <LatestNews />
    </>
  );
}
