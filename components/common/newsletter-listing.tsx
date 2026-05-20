import { getNewsletters } from "@/content/queries";
import { Newsletter } from "@/types";
import { Box, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import { marginX } from "@/utils/constants";
import NewsletterCard from "@/components/common/newsletter-card";

const NewsletterListing = async () => {
  const newsletters = await getNewsletters();

  return (
    <Box mx={marginX} py="4rem">
      <Flex
        direction="column"
        align="center"
        justify="center"
        bg="brand.bg"
        borderRadius="xl"
        py="4rem"
        px={{ base: "1.5rem", md: "4rem" }}
        mb="4rem"
        textAlign="center"
        gap={4}
      >
        <Heading fontSize={{ base: "2xl", md: "4xl" }} color="black">
          Stay in the Loop
        </Heading>
        <Text fontSize="lg" color="gray.600" maxW="500px">
          Join our community and get the latest updates, coaching tips, and
          stories delivered straight to your inbox.
        </Text>
        <form
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            width: "100%",
            maxWidth: "500px",
            marginTop: "8px",
          }}
        >
          <input
            type="text"
            placeholder="Your name"
            style={{
              flex: 1,
              padding: "12px 16px",
              borderRadius: "6px",
              border: "1px solid #CBD5E0",
              fontSize: "16px",
              outline: "none",
              minWidth: "140px",
            }}
          />
          <input
            type="email"
            placeholder="Your email address"
            style={{
              flex: 1,
              padding: "12px 16px",
              borderRadius: "6px",
              border: "1px solid #CBD5E0",
              fontSize: "16px",
              outline: "none",
              minWidth: "140px",
            }}
          />
          <button
            type="submit"
            style={{
              padding: "12px 24px",
              background: "var(--chakra-colors-secondary)",
              color: "white",
              borderRadius: "6px",
              fontWeight: "600",
              fontSize: "16px",
              cursor: "pointer",
              border: "none",
            }}
          >
            Subscribe
          </button>
        </form>
      </Flex>

      {newsletters && newsletters.length > 0 && (
        <Box>
          <Heading fontSize={{ base: "xl", md: "2xl" }} mb="2rem" color="black">
            Past Issues
          </Heading>
          <Grid
            templateColumns={{
              base: "1fr",
              md: "repeat(2, 1fr)",
              lg: "repeat(3, 1fr)",
            }}
            gap={6}
          >
            {newsletters.map((item: Newsletter) => (
              <NewsletterCard key={item.id} newsletter={item} />
            ))}
          </Grid>
        </Box>
      )}
    </Box>
  );
};

export default NewsletterListing;
