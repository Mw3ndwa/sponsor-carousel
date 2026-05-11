import { CommonHero } from "@/components/common";
import { EventsListing } from "@/components/events";
import React from "react";

const EventsListingPage = () => {
  return (
    <>
      <CommonHero path="Events" heading="All Events" />
      <EventsListing />
    </>
  );
};

export default EventsListingPage;
