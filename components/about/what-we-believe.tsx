import { Box, Stack, Text } from "@chakra-ui/react";
import React from "react";
import { SectionHeading } from "../common";
import { marginX } from "@/utils/constants";
import { getWhatWeBelieve } from "@/content/queries";

const WhatWeBelieve = async () => {
  const data = await getWhatWeBelieve();

  if (!data) return null;
  return (
    <Box bg="secondary.200" py="4rem">
      <Stack mx={marginX} gap={6} align="center" textAlign="center">
        <SectionHeading heading={data.title} />
        <Text
          color="primary.700"
          fontStyle="italic"
          fontSize="xl"
          fontWeight="semibold"
          maxW="60%"
        >
          {data.description}
        </Text>
      </Stack>
    </Box>
  );
};

export default WhatWeBelieve;
