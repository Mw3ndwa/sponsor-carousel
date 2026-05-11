import { getTeam } from "@/content/queries";
import { marginX } from "@/utils/constants";
import { Box, SimpleGrid, Stack } from "@chakra-ui/react";
import Link from "next/link";
import { FaPeopleArrows } from "react-icons/fa6";
import { SectionHeading, TeamCard } from "../common";
import { Button } from "../ui/button";
import { EmptyState } from "../ui/empty-state";

const HomeTeam = async () => {
  const data = await getTeam(3);

  if (!data) return null;

  if (!data.length) {
    return (
      <EmptyState
        title="No coaches available"
        description="No coaches available at the moment. Check again later"
        icon={<FaPeopleArrows />}
      />
    );
  }

  return (
    <Stack my="4rem" mx={marginX} spaceY={6}>
      <SectionHeading heading="Our Team" />

      <SimpleGrid columns={{ base: 1, md: 3 }} gap={8}>
        {data.map((team) => (
          <TeamCard team={team} key={team.id} />
        ))}
      </SimpleGrid>
      <Box asChild mx="auto">
        <Link href="/team-and-coaches">
          <Button colorPalette="red">View all teams and coaches</Button>
        </Link>
      </Box>
    </Stack>
  );
};

export default HomeTeam;
