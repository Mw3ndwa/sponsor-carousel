import { marginX } from "@/utils/constants";
import { Box, SimpleGrid } from "@chakra-ui/react";
import { ProgramCard, SectionHeading } from "../common";
import { getPrograms } from "@/content/queries";

const OurPrograms = async () => {
  const programsData = await getPrograms();

  if (!programsData) return null;
  return (
    <Box
      bgImage="url(programs/bg.jpg)"
      my="4rem"
      bgSize="cover"
      bgRepeat="no-repeat"
    >
      <Box mx={marginX} py="4rem" spaceY={6}>
        <SectionHeading heading="Our Programs" color="white" />
        <SimpleGrid columns={{ base: 1, md: 2 }} gap={8}>
          {programsData.map((p, i) => (
            <ProgramCard key={i} {...p} />
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  );
};

export default OurPrograms;
