import { CommonHero } from "@/components/common";
import { OurCoaches, OurTeam } from "@/components/team";
import React from "react";

const TeamAndCoaches = () => {
  return (
    <>
      <CommonHero path="Team & Coaches" heading="Our Team and Coaches" />
      <OurTeam />
      <OurCoaches />
    </>
  );
};

export default TeamAndCoaches;
