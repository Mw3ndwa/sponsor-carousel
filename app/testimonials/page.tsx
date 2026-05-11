import { CommonHero } from "@/components/common";
import { TestimonialsListing } from "@/components/tesimonials";
import React from "react";

const TestimonialsPage = () => {
  return (
    <>
      <CommonHero heading="What Our Clients Say" path="Testimonials" />
      <TestimonialsListing />
    </>
  );
};

export default TestimonialsPage;
