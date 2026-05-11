import { marginX } from "@/utils/constants";
import { SimpleGrid, Stack } from "@chakra-ui/react";
import React from "react";
import { SectionHeading, TeamCard } from "../common";
import { getCoaches } from "@/content/queries";

const OurCoaches = async () => {
  const coaches = await getCoaches();

  if (!coaches) return null;
  return (
    <Stack my="3rem" mx={marginX} gap={4}>
      <SectionHeading heading="Our Coaches" />
      <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} gap={8}>
        {coaches.map((coach) => (
          <TeamCard team={coach} key={coach.id} />
        ))}
      </SimpleGrid>
    </Stack>
  );
};

export default OurCoaches;
