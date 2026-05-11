import { marginX } from "@/utils/constants";
import { Heading, SimpleGrid, Stack } from "@chakra-ui/react";
import { SectionHeading } from "../common";
import { Blockquote } from "../ui/blockquote";
import { getMisionAndVision } from "@/content/queries";

const MissionAndVision = async () => {
  const data = await getMisionAndVision();

  if (!data) return null;
  return (
    <Stack mx={marginX} my="4rem" align="center" gap="2rem">
      <SectionHeading heading="Our Mission & Vision" />
      <SimpleGrid columns={{ base: 1, md: 2 }} gap={8}>
        <Stack>
          <Heading textAlign="center">Mission</Heading>
          <Blockquote
            justify="center"
            fontSize={{ base: "md", md: "xl" }}
            colorPalette="red"
          >
            {data.mision}
          </Blockquote>
        </Stack>
        <Stack>
          <Heading textAlign="center">Vision</Heading>
          <Blockquote
            justify="center"
            fontSize={{ base: "md", md: "xl" }}
            colorPalette="red"
          >
            {data.vision}
          </Blockquote>
        </Stack>
      </SimpleGrid>
    </Stack>
  );
};

export default MissionAndVision;
