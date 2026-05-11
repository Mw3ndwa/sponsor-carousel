import { marginX } from "@/utils/constants";
import { Box, SimpleGrid, Stack } from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";
import { GoArrowUpRight } from "react-icons/go";
import { SectionHeading } from "../common";
import { Blockquote } from "../ui/blockquote";
import { Button } from "../ui/button";
import { getOurStory } from "@/content/queries";
import { getAssetUrl } from "@/utils/functions";

const AboutSummary = async () => {
  const data = await getOurStory();

  if (!data) return null;

  return (
    <Stack mx={marginX} my="3rem" gap={4}>
      <SectionHeading heading="Our Story" />
      <SimpleGrid alignItems="center" columns={{ base: 1, md: 2 }} gap={8}>
        <Box asChild w="100%" h="100%" borderRadius="md" boxShadow="sm">
          <Image
            src={getAssetUrl(data.thumbnail)}
            width={600}
            height={600}
            alt="About Summary"
          />
        </Box>
        <Stack gap={4}>
          <Blockquote
            justify="center"
            fontSize={{ base: "md", md: "xl" }}
            colorPalette="red"
          >
            {data.description}
          </Blockquote>
          <Link href="/our-events">
            <Button
              w={{ base: "100%", sm: "fit-content" }}
              colorPalette="primary"
            >
              View Events <GoArrowUpRight />
            </Button>
          </Link>
        </Stack>
      </SimpleGrid>
    </Stack>
  );
};

export default AboutSummary;
