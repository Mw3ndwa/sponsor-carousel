import { CommonHero, Map } from "@/components/common";
import ContactDetails from "@/components/contact";
import React from "react";

const ContactPage = () => {
  return (
    <>
      <CommonHero heading="Contact Us" path="Contact" />
      <ContactDetails />
      <Map />
    </>
  );
};

export default ContactPage;
