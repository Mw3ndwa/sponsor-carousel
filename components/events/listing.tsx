import { marginX } from "@/utils/constants";
import { SimpleGrid } from "@chakra-ui/react";
import React from "react";
import { EventCard } from "../common";
import { getEvents } from "@/content/queries";

const EventsListingPage = async () => {
  const upcomingEvents = await getEvents("published");
  if (!upcomingEvents) return null;
  return (
    <SimpleGrid my="3rem" mx={marginX} columns={{ base: 1, md: 3 }} gap={8}>
      {upcomingEvents.map((event, i) => (
        <EventCard key={i} event={event} />
      ))}
    </SimpleGrid>
  );
};

export default EventsListingPage;
