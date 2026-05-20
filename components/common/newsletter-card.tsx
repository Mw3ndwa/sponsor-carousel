import { Box, Heading, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import { Tag } from "../ui/tag";
import { Newsletter } from "@/types";
import { getAssetUrl } from "@/utils/functions";

interface Props {
  newsletter: Newsletter;
}

const NewsletterCard = ({ newsletter }: Props) => {
  return (
    <Stack
      bg="secondary.100"
      border="2px solid var(--chakra-colors-secondary)"
      overflow="hidden"
      borderRadius="md"
    >
      <Box asChild>
        <Image
          src={getAssetUrl(newsletter.thumbnail)}
          width={500}
          height={500}
          alt="newsletter thumbnail"
        />
      </Box>
      <Stack p={2}>
        <Tag w="fit-content" bg="secondary" border="none" color="white">
          {new Date(newsletter.date_created).toDateString()}
        </Tag>
        <Heading
          _hover={{
            color: "primary",
            cursor: "pointer",
          }}
        >
          {newsletter.title}
        </Heading>
       <Text
  fontSize="sm"
  color="gray.600"
  overflow="hidden"
  style={{
    display: "-webkit-box",
    WebkitLineClamp: 3,
    WebkitBoxOrient: "vertical",
  }}
>
  {newsletter.excerpt}
</Text>
      </Stack>
    </Stack>
  );
};

export default NewsletterCard;