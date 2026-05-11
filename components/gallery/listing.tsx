import { getGallery } from "@/content/queries";
import { marginX } from "@/utils/constants";
import { getAssetUrl } from "@/utils/functions";
import { Box, SimpleGrid } from "@chakra-ui/react";
import Image from "next/image";
import React from "react";

const GalleryListing = async () => {
  const gallery = await getGallery();

  if (!gallery) return null;
  return (
    <SimpleGrid columns={{ base: 1, md: 3 }} gap={8} mx={marginX} my="2rem">
      {gallery.map((item) => (
        <Box asChild key={item.id} height="25rem" objectFit="cover">
          <Image
            src={getAssetUrl(item.image)}
            width={500}
            height={500}
            alt={`Gallery Image ${item}`}
          />
        </Box>
      ))}
    </SimpleGrid>
  );
};

export default GalleryListing;
