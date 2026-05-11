import { marginX } from "@/utils/constants";
import { SimpleGrid } from "@chakra-ui/react";
import { NewsCard } from "../common";
import { getBlogs } from "@/content/queries";
import { EmptyState } from "../ui/empty-state";
import { FaRegNewspaper } from "react-icons/fa";

const BlogListing = async () => {
  const blogs = await getBlogs(-1, "slug,thumbnail,title,excerpt,date_created");

  if (!blogs) return null;

  if (!blogs.length) {
    return (
      <EmptyState
        title="No Blogs available at the moment"
        icon={<FaRegNewspaper />}
        description=""
      />
    );
  }

  return (
    <SimpleGrid my="3rem" mx={marginX} columns={{ base: 1, md: 3 }} gap={8}>
      {blogs.map((b) => (
        <NewsCard key={b.slug} blog={b} />
      ))}
    </SimpleGrid>
  );
};

export default BlogListing;
