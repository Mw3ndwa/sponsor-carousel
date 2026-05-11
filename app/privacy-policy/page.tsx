import { CommonHero, SectionHeading } from "@/components/common";
import { Prose } from "@/components/ui/prose";
import { getPrivacyPolicy } from "@/content/queries";
import { marginX } from "@/utils/constants";
import { Stack } from "@chakra-ui/react";

const PrivacyPolicy = async () => {
  const privacy = await getPrivacyPolicy();

  if (!privacy) return null;
  return (
    <>
      <CommonHero heading="Privacy Policy" path="Privacy Policy" />
      <Stack mx={marginX} align="center" my="2rem" gap={4}>
        <SectionHeading heading="Privacy Policy" />
        <Prose>
          <div dangerouslySetInnerHTML={{ __html: privacy.content }} />
        </Prose>
      </Stack>
    </>
  );
};

export default PrivacyPolicy;
