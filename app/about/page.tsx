import {
  AboutSummary,
  Activities,
  OurPurpose,
  Testimonials,
  WhatWeBelieve,
} from "@/components/about";
import { CommonHero } from "@/components/common";
import React from "react";

const AboutPage = () => {
  return (
    <>
      <CommonHero heading="About Us" path="About us" />
      <AboutSummary />
      <WhatWeBelieve />
      <OurPurpose />
      <Activities />
      <Testimonials />
    </>
  );
};

export default AboutPage;
