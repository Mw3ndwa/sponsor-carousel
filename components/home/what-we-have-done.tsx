import { marginX } from "@/utils/constants";
import { Box, Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { SectionHeading } from "../common";
import { getStats } from "@/content/queries";
import Image from "next/image";
import { getAssetUrl } from "@/utils/functions";

const WhatWeHaveDone = async () => {
  const data = await getStats();

  if (!data) return null;
  return (
    <Stack mx={marginX} my="4rem" spaceY="2rem">
      <SectionHeading heading="What We Have Done" />
      <SimpleGrid columns={{ base: 1, md: 3 }} gap={8}>
        {data.map((d, i) => (
          <Stack
            key={i}
            px={4}
            py={8}
            boxShadow="md"
            borderRadius="md"
            bg="primary.700"
            align="center"
            textAlign="center"
            gap={6}
            color="white"
          >
            <Box asChild boxSize={12} color="secondary">
              <Image
                src={getAssetUrl(d.icon)}
                width={50}
                height={50}
                alt={d.description + "icon"}
              />
            </Box>
            <Heading as="h3" fontSize="6xl">
              {d.stat} +
            </Heading>
            <Text>{d.description}</Text>
          </Stack>
        ))}
      </SimpleGrid>
    </Stack>
  );
};

export default WhatWeHaveDone;
