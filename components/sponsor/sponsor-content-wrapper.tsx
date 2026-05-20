import React from "react";
import SponsorContent from "./sponsor-content";
import { getEvents } from "@/content/queries";

const SponsorContentWrapper = async () => {
  const upcomingEvents = await getEvents("published");
  if (!upcomingEvents || upcomingEvents.length === 0) return null;
  return <SponsorContent upcomingEvents={upcomingEvents} />;
};
export default SponsorContentWrapper;
