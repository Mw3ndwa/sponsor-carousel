import { Testimonial } from "@/types";
import { getAssetUrl } from "@/utils/functions";
import { Box, Flex, Heading, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";

const TestimonialCard = ({
  heading,
  description,
  author_name,
  author_avatar,
  profession,
}: Testimonial) => {
  return (
    <Flex
      gap={2}
      p={2}
      boxShadow="md"
      bg="white"
      borderRadius="md"
      h="fit-content"
    >
      <Box
        flex={1}
        border="3px solid var(--chakra-colors-secondary)"
        borderRadius="lg"
        overflow="hidden"
        h="15rem"
      >
        <Image
          src={getAssetUrl(author_avatar)}
          width={500}
          height={500}
          alt={`${author_name}'s avatar`}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </Box>
      <Stack flex={2}>
        <Stack bg="secondary.100" p={4}>
          <Heading>{heading}</Heading>
          <Text fontSize="sm">{description}</Text>
        </Stack>
        <Stack gap={1} p={4}>
          <Text fontSize="lg" fontWeight="semibold">
            {author_name}
          </Text>
          <Text>{profession}</Text>
        </Stack>
      </Stack>
    </Flex>
  );
};

export default TestimonialCard;
