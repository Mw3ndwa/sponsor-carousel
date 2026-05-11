import { marginX } from "@/utils/constants";
import { Box, Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import { SectionHeading } from "../common";
import { getActivities } from "@/content/queries";
import { getAssetUrl } from "@/utils/functions";
import { EmptyState } from "../ui/empty-state";
import { MdOutlineSportsHandball } from "react-icons/md";

const Activities = async () => {
  const data = await getActivities();

  if (!data) return null;

  if (data.length === 0) return;
  <EmptyState
    title="No Activities Present"
    description="No Activities available at the moment. Check again later"
    icon={<MdOutlineSportsHandball />}
  />;

  return (
    <Box bg="primary.100">
      <Stack mx={marginX} spaceY={4} mt="4rem" pt="2rem" pb="4rem">
        <SectionHeading heading="Activities" />

        {data.map(({ title, thumbnail, description }, i) => (
          <SimpleGrid
            columns={{ base: 1, md: 2 }}
            gap={8}
            key={i}
            alignItems="center"
          >
            <Box
              order={i % 2 === 0 ? 1 : 0}
              h="20rem"
              flex={1}
              overflow="hidden"
            >
              <Box
                asChild
                w="100%"
                h="100%"
                borderRadius="md"
                boxShadow="sm"
                objectFit="cover"
              >
                <Image
                  src={getAssetUrl(thumbnail)}
                  width={600}
                  height={600}
                  alt="How It Works"
                />
              </Box>
            </Box>
            <Stack flex={1} order={i % 2 === 0 ? 0 : 1}>
              <Heading>{title}</Heading>
              <Text>{description}</Text>
            </Stack>
          </SimpleGrid>
        ))}
      </Stack>
    </Box>
  );
};

export default Activities;
