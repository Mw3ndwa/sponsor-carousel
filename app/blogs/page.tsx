import { BlogListing } from "@/components/blogs";
import { CommonHero } from "@/components/common";

const BlogsPage = () => {
  return (
    <>
      <CommonHero heading="Latest Blogs" path="Blogs" />
      <BlogListing />
    </>
  );
};

export default BlogsPage;
