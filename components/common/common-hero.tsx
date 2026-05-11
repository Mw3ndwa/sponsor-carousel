import { Flex, Heading, Stack, Text } from "@chakra-ui/react";
import React from "react";

interface Props {
  heading: string;
  path: string;
}

const CommonHero = ({ heading, path }: Props) => {
  return (
    <Flex
      h="60vh"
      align="center"
      justify="center"
      bgImage="url(/hero/1.jpg)"
      bgPos="50% 60%"
      bgSize="cover"
      pos="relative"
      _before={{
        content: '""',
        pos: "absolute",
        top: 0,
        left: 0,
        w: "full",
        h: "full",
        bg: "blackAlpha.700",
        zIndex: 0,
      }}
    >
      <Stack maxW="60%" align="center" zIndex={1} color="white">
        <Heading
          lineHeight="3rem"
          textAlign="center"
          fontSize={{ base: "2xl", md: "4xl" }}
        >
          {heading}
        </Heading>
        <Flex gap={2} fontSize="xl">
          <Text>Home</Text>
          <Text>&gt;</Text>
          <Text color="secondary">{path}</Text>
        </Flex>
      </Stack>
    </Flex>
  );
};

export default CommonHero;
