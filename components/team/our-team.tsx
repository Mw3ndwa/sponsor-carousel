import { getTeam } from "@/content/queries";
import { marginX } from "@/utils/constants";
import { SimpleGrid, Stack } from "@chakra-ui/react";
import { SectionHeading, TeamCard } from "../common";

const OurTeam = async () => {
  const team = await getTeam(-1);

  if (!team) return null;
  return (
    <Stack my="2rem" mx={marginX} gap={4}>
      <SectionHeading heading="Our Team" />
      <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} gap={8}>
        {team.map((t) => (
          <TeamCard team={t} key={t.id} />
        ))}
      </SimpleGrid>
    </Stack>
  );
};

export default OurTeam;
