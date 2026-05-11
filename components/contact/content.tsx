import { getContact } from "@/content/queries";
import { formatContact } from "@/utils/functions";
import { Box, Flex, Stack } from "@chakra-ui/react";
import Link from "next/link";

const FormContent = async () => {
  const data = await getContact();

  if (!data) return null;

  const contactData = formatContact({
    mail: data.mail,
    call: data.call,
    location_label: data.location_label,
    maps_share: data.maps_share,
    maps_embend: data.maps_embend,
  });
  return (
    <Stack>
      {contactData.map((contact, i) => (
        <Flex
          key={i}
          gap={2}
          align="center"
          fontSize="xl"
          fontWeight="semibold"
        >
          <Box asChild color="red" boxSize={6}>
            <contact.icon />
          </Box>

          <Link href={contact.link}>{contact.label}</Link>
        </Flex>
      ))}
    </Stack>
  );
};

export default FormContent;
