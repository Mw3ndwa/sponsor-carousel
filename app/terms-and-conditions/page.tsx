import { CommonHero, SectionHeading } from "@/components/common";
import { Prose } from "@/components/ui/prose";
import { getTerms } from "@/content/queries";
import { marginX } from "@/utils/constants";
import { Stack } from "@chakra-ui/react";
import React from "react";

const TermsAndConditions = async () => {
  const terms = await getTerms();

  if (!terms) return null;
  return (
    <>
      <CommonHero heading="Terms And Conditions" path="Terms" />
      <Stack mx={marginX} align="center" my="2rem" gap={4}>
        <SectionHeading heading="Terms & Conditions" />
        <Prose>
          <div dangerouslySetInnerHTML={{ __html: terms.content }} />
        </Prose>
      </Stack>
    </>
  );
};

export default TermsAndConditions;
