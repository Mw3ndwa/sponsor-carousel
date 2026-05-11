import React from "react";
import Hero from "./hero";
import { getHeroData } from "@/content/queries";

const HeroWrapper = async () => {
  const data = await getHeroData();

  if (!data) return null;
  return <Hero data={data} />;
};

export default HeroWrapper;
