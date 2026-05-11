import { getContact } from "@/content/queries";
import { marginX } from "@/utils/constants";
import { Box, Heading, Stack } from "@chakra-ui/react";

const Map = async () => {
  const data = await getContact();

  if (!data) return null;
  return (
    <Stack>
      <Heading mx={marginX} textAlign="center" color="red">
        {data.location_label}
      </Heading>
      <Box h="70vh">
        <iframe
          src={data.maps_embend}
          width="100%"
          height="100%"
          style={{ border: "none" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </Box>
    </Stack>
  );
};

export default Map;
