import { getTestimonials } from "@/content/queries";
import { marginX } from "@/utils/constants";
import { getAssetUrl } from "@/utils/functions";
import {
  Circle,
  Float,
  HStack,
  SimpleGrid,
  Span,
  Stack,
} from "@chakra-ui/react";
import { FaPerson } from "react-icons/fa6";
import { SectionHeading } from "../common";
import { Avatar } from "../ui/avatar";
import { Blockquote, BlockquoteIcon } from "../ui/blockquote";
import { EmptyState } from "../ui/empty-state";

const Testimonials = async () => {
  const data = await getTestimonials();

  if (!data) return null;

  if (data.length === 0) {
    return (
      <EmptyState
        title="No Testimonials available"
        description="No Testimonials available at the moment. Check again later"
        icon={<FaPerson />}
      />
    );
  }
  return (
    <Stack mx={marginX} my="3rem" spaceY={4}>
      <SectionHeading heading="Testimonials" />{" "}
      <SimpleGrid columns={{ base: 1, md: 2 }} gap={12}>
        {data.map((item) => (
          <Blockquote
            key={item.id}
            variant="plain"
            boxShadow="md"
            bg="primary.700"
            p={6}
            color="white"
            icon={
              <Float placement="middle-start">
                <Circle bg="secondary" size="10" color="white">
                  <BlockquoteIcon color="white" boxSize={6} />
                </Circle>
              </Float>
            }
            cite={
              <HStack mt="2" gap="3">
                <Avatar
                  size="sm"
                  name={item.author_name}
                  src={
                    item.author_avatar ? getAssetUrl(item.author_avatar) : ""
                  }
                />
                <Span fontWeight="medium" color="white">
                  {item.author_name}
                </Span>
              </HStack>
            }
          >
            {item.description}
          </Blockquote>
        ))}
      </SimpleGrid>
    </Stack>
  );
};

export default Testimonials;
