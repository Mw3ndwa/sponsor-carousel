import { Heading, Stack, Text } from "@chakra-ui/react";
import React from "react";

interface Props {
  title: string;
  description: string;
}

const ProgramCard = ({ title, description }: Props) => {
  return (
    <Stack
      px={6}
      py={8}
      boxShadow="sm"
      bg="secondary.100"
      borderRadius="xs"
      borderBottom="8px solid var(--chakra-colors-primary)"
    >
      <Heading fontSize="2xl">{title}</Heading>
      <Text>{description}</Text>
    </Stack>
  );
};

export default ProgramCard;
