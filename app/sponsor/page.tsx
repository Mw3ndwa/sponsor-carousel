import { CommonHero } from "@/components/common";
import { SponsorContentWrapper } from "@/components/sponsor";
import {SponsorsCarousel} from "@/components/sponsor";
import React from "react";

const SponsorPage = () => {
  return (
    <>
      <CommonHero heading="Sponsor Page" path="Sponsor" />
      <SponsorContentWrapper />
      <SponsorsCarousel />
    </>
  );
};

export default SponsorPage;
