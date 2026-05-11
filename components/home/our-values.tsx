import { getOurValues } from "@/content/queries";
import { marginX } from "@/utils/constants";
import { getAssetUrl } from "@/utils/functions";
import { Box, Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import { SectionHeading } from "../common";

const OurValues = async () => {
  const values = await getOurValues();
  if (!values) return null;
  return (
    <Stack mx={marginX} my="4rem" align="center" gap="2rem">
      <SectionHeading heading="Our Values" />
      <SimpleGrid columns={{ base: 1, md: 3 }} gap={8}>
        {values.map((value, i) => (
          <Stack
            key={i}
            bg="secondary.100"
            p={4}
            textAlign="center"
            align="center"
          >
            <Box asChild boxSize={12}>
              <Image
                src={getAssetUrl(value.icon)}
                alt={value.title}
                width={48}
                height={48}
              />
            </Box>
            <Heading>{value.title}</Heading>
            <Text>{value.description}</Text>
          </Stack>
        ))}
      </SimpleGrid>
    </Stack>
  );
};

export default OurValues;
