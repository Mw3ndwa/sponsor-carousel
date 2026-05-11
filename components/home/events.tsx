import { marginX } from "@/utils/constants";
import { SimpleGrid, Stack } from "@chakra-ui/react";
import { EventCard, SectionHeading } from "../common";
import { Button } from "../ui/button";
import Link from "next/link";
import { getEvents } from "@/content/queries";

const Events = async () => {
  const upcomingEvents = await getEvents("published");

  if (!upcomingEvents) return null;

  return (
    <Stack mx={marginX} spaceY={4} my="4rem" align="center">
      <SectionHeading heading="Upcoming Events" />
      <SimpleGrid columns={{ base: 1, md: 3 }} gap={8}>
        {upcomingEvents.map((event, i) => (
          <EventCard key={i} event={event} />
        ))}
      </SimpleGrid>
      <Link href="/our-events">
        <Button colorPalette="red">View more Events</Button>
      </Link>
    </Stack>
  );
};

export default Events;
