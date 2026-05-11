import { Box, Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import FormContent from "./content";
import ContactForm from "./form";

interface Props {
  spacing?: number;
}

const ContactDetails = ({ spacing = 14 }: Props) => {
  return (
    <Box mx={{ base: "2%", md: "5%", lg: "10%" }} my={spacing} id="contact">
      <SimpleGrid columns={{ base: 1, md: 2 }} gap={8}>
        <Stack gap={6}>
          <Heading>Reach Us</Heading>
          <Text fontSize="xl">
            Do you want to know more about Coach Ben? Or you would like to
            request quote? Just send us your questions via the contact form
            below and we will assist you.
          </Text>
          <Stack gap={4}>
            <FormContent />
          </Stack>
        </Stack>
        <ContactForm />
      </SimpleGrid>
    </Box>
  );
};

export default ContactDetails;
