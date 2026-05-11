"use client";
import { sendContactInquiry } from "@/actions/send-contact-inquiry";
import { contactFormdata, contactSchema } from "@/schema";
import { Heading, Input, Stack, Textarea } from "@chakra-ui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { Button } from "../ui/button";
import { Field } from "../ui/field";

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<contactFormdata>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
  });
  const [loading, setIsLoading] = useState(false);

  const onSubmit = async (data: contactFormdata) => {
    setIsLoading(true);

    //send mail
    const isSent = await sendContactInquiry(data);

    if (isSent) {
      toast.success("Message Sent, We will get back to you soon");
      reset();
    } else {
      toast.error("Failed to send message, Please try again later");
    }

    setIsLoading(false);
  };
  return (
    <Stack
      as="form"
      bg="white"
      border="2px solid var(--chakra-colors-primary)"
      p={6}
      borderRadius="md"
      boxShadow="md"
      gap={3}
      onSubmit={handleSubmit(onSubmit)}
    >
      <Heading>Get In Touch</Heading>
      <Field
        label="Name"
        required
        invalid={!!errors.name}
        errorText={errors.name?.message}
      >
        <Input
          placeholder="Enter Your Name"
          type="text"
          {...register("name")}
        />
      </Field>
      <Field
        label="Subject"
        required
        invalid={!!errors.subject}
        errorText={errors.subject?.message}
      >
        <Input
          placeholder="Enter Subject"
          type="text"
          {...register("subject")}
        />
      </Field>
      <Field
        label="Email"
        required
        invalid={!!errors.email}
        errorText={errors.email?.message}
      >
        <Input
          placeholder="example@gmail.com"
          type="email"
          {...register("email")}
        />
      </Field>
      <Field
        label="Phone"
        required
        invalid={!!errors.phone}
        errorText={errors.phone?.message}
      >
        <Input placeholder="0712345567" type="tel" {...register("phone")} />
      </Field>
      <Field
        label="Message"
        required
        invalid={!!errors.message}
        errorText={errors.message?.message}
      >
        <Textarea placeholder="Enter Your Message" {...register("message")} />
      </Field>
      <Button type="submit" colorPalette="red" loading={loading}>
        Submit
      </Button>
    </Stack>
  );
};

export default ContactForm;
