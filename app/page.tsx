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
import SponsorsCarousel from "@/components/sponsor/sponsors-carousel";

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
      <SponsorsCarousel />
    </>
  );
}