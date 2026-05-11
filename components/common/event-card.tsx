import { Event } from "@/types";
import { getAssetUrl } from "@/utils/functions";
import { Box, Flex, Heading, HStack, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";
import { IoLocation, IoTicketSharp } from "react-icons/io5";
import { MdOutlineDateRange } from "react-icons/md";
import { Button } from "../ui/button";
import { Tag } from "../ui/tag";

interface Props {
  event: Event;
}

const EventCard = ({
  event: { id, title, location, price, currency, date, poster },
}: Props) => {
  return (
    <Stack
      gap={0}
      boxShadow="md"
      border="2px solid var(--chakra-colors-secondary)"
      pos="relative"
      bg="secondary.100"
      h="fit-content"
    >
      <Box
        asChild
        _hover={{
          filter: "brightness(0.8) grayscale(1)",
          transition: "all 0.3s",
        }}
      >
        <Image
          src={getAssetUrl(poster)}
          width={500}
          height={500}
          alt="event thumbnail"
        />
      </Box>
      <Stack p=".8rem .5rem">
        <Heading>{title}</Heading>
        <Flex align="center" gap={1}>
          <Box asChild color="primary" boxSize={5}>
            <IoLocation />
          </Box>

          <Text>{location}</Text>
        </Flex>
        <Flex align="center" gap={1}>
          <Box asChild color="primary" boxSize={5}>
            <MdOutlineDateRange />
          </Box>

          <Text>{new Date(date).toDateString()} (starting)</Text>
        </Flex>
        <HStack>
          <Link href={`/our-events/${id}/tickets`}>
            <Button size="xs" w="fit-content" colorPalette="blackAlpha">
              Buy Tickets <IoTicketSharp />
            </Button>
          </Link>
        </HStack>
      </Stack>
      <Tag bg="red" size="lg" color="white" pos="absolute" top={2} right={2}>
        {currency} {price.toLocaleString()}
      </Tag>
    </Stack>
  );
};

export default EventCard;
