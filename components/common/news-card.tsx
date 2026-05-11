import { Box, Heading, Stack } from "@chakra-ui/react";
import Image from "next/image";
import { Tag } from "../ui/tag";
import { Button } from "../ui/button";
import { Blog } from "@/types";
import { getAssetUrl } from "@/utils/functions";
import Link from "next/link";

interface Props {
  blog: Blog;
}

const NewsCard = ({ blog }: Props) => {
  return (
    <Stack
      bg="secondary.100"
      border="2px solid var(--chakra-colors-secondary)"
      overflow="hidden"
      borderRadius="md"
    >
      <Box asChild>
        <Image
          src={getAssetUrl(blog.thumbnail)}
          width={500}
          height={500}
          alt="news thumbnail"
        />
      </Box>
      <Stack p={2}>
        <Tag w="fit-content" bg="secondary" border="none" color="white">
          {new Date(blog.date_created).toDateString()}
        </Tag>
        <Heading
          _hover={{
            color: "primary",
            cursor: "pointer",
          }}
        >
          {blog.title}
        </Heading>

        <Link href={`/blogs/${blog.slug}`}>
          <Button size="xs" w="fit-content">
            Read More
          </Button>
        </Link>
      </Stack>
    </Stack>
  );
};

export default NewsCard;
