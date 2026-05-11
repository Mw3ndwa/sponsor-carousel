import { Box, SimpleGrid } from "@chakra-ui/react";
import React from "react";
import TestimonialCard from "./card";
import { marginX } from "@/utils/constants";
import { getTestimonials } from "@/content/queries";

const TestimonialsListing = async () => {
  const testimonials = await getTestimonials();

  if (!testimonials) return null;
  return (
    <Box my="2rem" mx={marginX}>
      <SimpleGrid columns={{ base: 1, md: 2 }} gap={8}>
        {testimonials.map((item) => (
          <TestimonialCard key={item.id} {...item} />
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default TestimonialsListing;
