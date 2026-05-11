import { marginX } from "@/utils/constants";
import { Box, SimpleGrid, Stack } from "@chakra-ui/react";
import Link from "next/link";
import { FaRegNewspaper } from "react-icons/fa";
import { NewsCard, SectionHeading } from "../common";
import { Button } from "../ui/button";
import { EmptyState } from "../ui/empty-state";
import { getBlogs } from "@/content/queries";

const LatestNews = async () => {
  const blogs = await getBlogs(3, "slug,thumbnail,title,excerpt,date_created");

  if (!blogs) return null;
  return (
    <Box
      as="section"
      bgPos="90% 50%"
      bgImage="url(/news/latest-news-wave.svg)"
      bgSize="cover"
    >
      <Stack pt="2rem" pb="4rem" mx={marginX} spaceY={6} align="center">
        <SectionHeading heading="Latest News" />

        {!blogs.length ? (
          <EmptyState
            color="white"
            title="No Blogs available at the moment"
            icon={
              <Box asChild color="black">
                <FaRegNewspaper />
              </Box>
            }
          />
        ) : (
          <SimpleGrid columns={{ base: 1, md: 3 }} gap={8}>
            {blogs.map((b) => (
              <NewsCard key={b.slug} blog={b} />
            ))}
          </SimpleGrid>
        )}

        <Link href="/blogs">
          <Button mx="auto" colorPalette="red">
            View All News
          </Button>
        </Link>
      </Stack>
    </Box>
  );
};

export default LatestNews;
