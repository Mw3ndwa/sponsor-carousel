"use client";
import { Heading, Stack, Text, Box } from "@chakra-ui/react";
import { useState } from "react";

interface Props {
  title: string;
  description: string;
}

const ProgramCard = ({ title, description }: Props) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Stack
      px={6}
      py={8}
      boxShadow="sm"
      bg="secondary.100"
      borderRadius="xs"
      borderBottom="8px solid var(--chakra-colors-primary)"
      cursor="pointer"
      onClick={() => setIsOpen(!isOpen)}
      transition="all 0.3s ease"
      _hover={{ boxShadow: "md" }}
    >
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Heading fontSize="2xl">{title}</Heading>
        <Box
          fontSize="1.5rem"
          fontWeight="bold"
          color="primary"
          style={{
            transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
            transition: "transform 0.3s ease",
          }}
        >
          +
        </Box>
      </Box>

      <Box
        overflow="hidden"
        style={{
          maxHeight: isOpen ? "500px" : "0px",
          opacity: isOpen ? 1 : 0,
          transition: "max-height 0.4s ease, opacity 0.3s ease",
        }}
      >
        <Text pt={2}>{description}</Text>
      </Box>
    </Stack>
  );
};

export default ProgramCard;