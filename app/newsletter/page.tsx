import { CommonHero } from "@/components/common";
import { NewsletterListing } from "@/components/common";
import React from "react";

const NewsletterPage = () => {
  return (
    <>
      <CommonHero heading="Stay in the Loop" path="Newsletter" />
      <NewsletterListing />
    </>
  );
};

export default NewsletterPage;