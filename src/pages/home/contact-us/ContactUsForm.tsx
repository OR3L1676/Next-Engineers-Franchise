import { useMemo } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { Box, Button, Grid, IconButton, Stack } from "@mui/material";
import { toastify } from "../../../components/CustomToast";
import TextFieldForm from "../../../components/form/TextFieldForm";
import { useInquiry } from "../../../api/inquiries";
import { contactUsFormSchema } from "./contact-us-form-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { useSiteSocials } from "../../../sites/useSite";
import { usePopup } from "../../../hooks/usePopup";
import { emptyToUndefined } from "../../../forms/fields";
import type { z } from "zod";

type ContactFormInputs = z.infer<ReturnType<typeof contactUsFormSchema>>;

type FormInput = {
  label: string;
  name: keyof ContactFormInputs;
  required: boolean;
};

const ContactUsForm = () => {
  const { t } = useTranslation("home");
  // Messages are translated, so the schema follows the language
  const schema = useMemo(() => contactUsFormSchema(t), [t]);

  const {
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting },
  } = useForm<ContactFormInputs>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      address: "",
      message: "",
    },
    resolver: zodResolver(schema),
  });

  const { setIsOpen } = usePopup();

  // Sent with the site (country/franchise), so the backend emails this site's contacts (plus HQ)
  const { mutateAsync: submitForm } = useInquiry("contact");
  // The franchise's own pages, else its country's, else Next Engineers' global ones
  const socials = useSiteSocials();
  const formInputs = t("ContactUs.formInputs", {
    returnObjects: true,
  }) as FormInput[];

  const onSubmit: SubmitHandler<ContactFormInputs> = async (data) => {
    try {
      await submitForm({
        firstName: data.firstName,
        lastName: emptyToUndefined(data.lastName),
        email: data.email.toLowerCase(),
        phone: data.phoneNumber,
        address: emptyToUndefined(data.address),
        message: emptyToUndefined(data.message),
      });
      toastify("success", t("sections:forms.contactSuccess"));
      reset();
      setIsOpen(false);
    } catch (error) {
      console.error("Error submitting form:", error);
      toastify("error", t("sections:forms.error"));
    }
  };

  return (
    <Box
      component="form"
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      sx={{
        width: "100%",
        bgcolor: "#3AB9FF",
        borderRadius: 3,
        maxWidth: 600,
        mx: "auto",
        p: 5,
        // Direction follows the language (<html dir>, set per language)
        boxShadow: 4,
      }}
    >
      <Grid container spacing={3} width={"100%"}>
        {Array.isArray(formInputs) &&
          formInputs?.map((input) => (
            <Grid
              size={
                input.name === "message" || input.name === "address" ? 12 : 6
              }
              key={input.name}
              marginBottom={3}
            >
              <TextFieldForm
                sx={{
                  "& .MuiInputLabel-root": {
                    fontSize: "body2.fontSize",
                  },
                  bgcolor: "rgba(255,255,255,0.5)",
                }}
                label={input.label}
                name={input.name}
                control={control}
                required={input.required}
                type={
                  input.name === "email"
                    ? "email"
                    : input.name === "phoneNumber"
                      ? "tel"
                      : "text"
                }
              />
            </Grid>
          ))}
      </Grid>

      <Stack
        direction="row"
        justifyContent="center"
        spacing={0}
        mt={5}
        mb={5}
        maxWidth={"100%"}
      >
        {socials.map(({ href, Icon }, i) => (
          <IconButton
            key={i}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              transition: "transform 0.2s",
              "&:hover": { transform: "scale(1.4)" },
              color: "black",
            }}
          >
            <Icon size={25} />
          </IconButton>
        ))}
      </Stack>

      <Box textAlign="center">
        <Button
          type="submit"
          variant="contained"
          color="warning"
          size="large"
          disabled={isSubmitting}
          sx={{
            px: 6,
            py: 1.5,
            fontWeight: 600,
            borderRadius: 2,
            boxShadow: 2,
          }}
        >
          {t("ContactUs.button")}
        </Button>
      </Box>
    </Box>
  );
};

export default ContactUsForm;
