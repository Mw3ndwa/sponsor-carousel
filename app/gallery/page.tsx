import { CommonHero } from "@/components/common";
import { GalleryListing } from "@/components/gallery";
import React from "react";

const GalleryPage = () => {
  return (
    <>
      <CommonHero heading="Gallery" path="Gallery" />
      <GalleryListing />
    </>
  );
};

export default GalleryPage;
