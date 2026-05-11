import { CommonHero } from "@/components/common";
import { BuyTicketForm } from "@/components/events";
import { Prose } from "@/components/ui/prose";
import { getEventById } from "@/content/queries";
import { marginX } from "@/utils/constants";
import { getAssetUrl } from "@/utils/functions";
import { Box, Heading, SimpleGrid, Stack } from "@chakra-ui/react";
import Image from "next/image";
import React from "react";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

const EventTicketsPage = async ({ params }: Props) => {
  const id = (await params).id;
  if (!parseInt(id)) return null;
  const event = await getEventById(parseInt(id));

  if (!event) return null;

  return (
    <>
      <CommonHero heading={`Buy Tickets for ${event.title}`} path="Events" />
      <SimpleGrid my="4rem" columns={{ base: 1, md: 2 }} gap={8} mx={marginX}>
        <Stack>
          <Heading>{event.title}</Heading>
          <Box overflow="hidden" borderRadius="xl">
            <Image
              src={getAssetUrl(event.poster)}
              alt={`${event.title}'s thumbnail poster`}
              width={500}
              height={500}
              style={{ width: "100%", height: "100%" }}
            />
          </Box>
          {event.content && (
            <Prose>
              <div dangerouslySetInnerHTML={{ __html: event.content }} />
            </Prose>
          )}
        </Stack>
        <BuyTicketForm event={event} />
      </SimpleGrid>
    </>
  );
};

export default EventTicketsPage;
