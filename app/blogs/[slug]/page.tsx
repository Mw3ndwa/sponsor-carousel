import { CommonHero } from "@/components/common";
import { Prose } from "@/components/ui/prose";
import { getBlogBySlug } from "@/content/queries";
import { marginX } from "@/utils/constants";
import { getAssetUrl } from "@/utils/functions";
import { Box, Stack } from "@chakra-ui/react";
import Image from "next/image";
import React from "react";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

const BlogDetail = async ({ params }: Props) => {
  const slug = (await params).slug;

  if (!slug) return null;

  const blog = await getBlogBySlug(slug);

  if (!blog) return null;

  return (
    <>
      <CommonHero heading={blog.title} path="Blog Detail" />
      <Stack mx={marginX} my="3rem" align="center">
        <Box asChild>
          <Image
            src={getAssetUrl(blog.thumbnail)}
            width={500}
            height={500}
            alt="blog thumbnail"
          />
        </Box>
        <Box>
          {blog.content && (
            <Prose>
              <div dangerouslySetInnerHTML={{ __html: blog.content }} />
            </Prose>
          )}
        </Box>
      </Stack>
    </>
  );
};

export default BlogDetail;
