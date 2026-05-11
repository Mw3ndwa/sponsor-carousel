import { marginX } from "@/utils/constants";
import { Flex, Heading, SimpleGrid, Stack } from "@chakra-ui/react";
import { SectionHeading } from "../common";
import { getOurPurpose } from "@/content/queries";
import { getAssetUrl } from "@/utils/functions";

const OurPurpose = async () => {
  const data = await getOurPurpose();

  if (!data) return null;
  return (
    <Stack mx={marginX} spaceY={4} my="4rem">
      <SectionHeading heading="Our Purpose" />
      <SimpleGrid columns={{ base: 1, md: 3 }} gap={8}>
        {data.map((data) => (
          <Flex
            align="center"
            justify="center"
            key={data.id}
            bgImage={`url(${getAssetUrl(data.background_image)})`}
            minH="20rem"
            pos="relative"
            borderRadius="md"
            objectFit="cover"
            bgSize="cover"
            overflow="hidden"
            _after={{
              content: '""',
              bg: "blackAlpha.600",
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 1,
            }}
          >
            <Heading zIndex={2} color="white" textAlign="center" fontSize="2xl">
              {data.title}
            </Heading>
          </Flex>
        ))}
      </SimpleGrid>
    </Stack>
  );
};

export default OurPurpose;
