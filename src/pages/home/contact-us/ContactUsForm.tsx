import { useForm, type SubmitHandler } from "react-hook-form";
import { Box, Button, Grid, IconButton, Stack } from "@mui/material";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa";
import { toastify } from "../../../components/CustomToast";
import TextFieldForm from "../../../components/form/TextFieldForm";
import { useContactUsMut } from "../../../api/home-page";
import {
  contactUsFormSchema,
  type ContactUsFormData,
} from "./contact-us-form-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";

interface ContactFormInputs {
  firstName?: string;
  lastName?: string;
  email: string;
  phoneNumber: string;
  address?: string;
  message?: string;
}

type FormInput = {
  label: string;
  name: keyof ContactFormInputs;
  required: boolean;
};

const ContactUsForm = () => {
  const {
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting },
  } = useForm<ContactUsFormData>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      address: "",
      message: "",
    },
    resolver: zodResolver(contactUsFormSchema),
  });

  const { mutate: submitForm } = useContactUsMut();
  // const inputsArray = [
  //   { label: "שם פרטי", name: "firstName", required: false },
  //   { label: "שם משפחה", name: "lastName", required: false },
  //   { label: "כתובת מייל", name: "email", required: true },
  //   { label: "טלפון", name: "phoneNumber", required: true },
  //   { label: "כתובת", name: "address", required: false },
  //   { label: "הודעה", name: "message", required: false },
  // ];
  // const formInputs = ContactUsFormInputs?.formInputs;
  const { t } = useTranslation("home");
  const formInputs = t("ContactUs.formInputs", {
    returnObjects: true,
  }) as FormInput[];

  const onSubmit: SubmitHandler<ContactFormInputs> = async (data) => {
    try {
      const cleaned = {
        ...data,
        email: data.email.toLowerCase(),
        phoneNumber: data.phoneNumber.replace(/-/g, ""),
      };

      submitForm({
        firstName: cleaned.firstName || "",
        lastName: cleaned.lastName || "",
        phone: cleaned.phoneNumber,
        email: cleaned.email,
        address: cleaned.address || "",
        message: cleaned.message || "",
      });

      toastify("success", "הטופס נשלח בהצלחה!");
      reset();
    } catch (error) {
      console.error("Error submitting form:", error);
      toastify("error", "אירעה שגיאה בשליחת הטופס");
    }
  };

  const onError = (errors: any) => {
    if (errors.email) {
      toastify("error", "אנא הזן כתובת אימייל תקינה");
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit, onError)}
      sx={{
        width: "100%",
        bgcolor: "#3AB9FF",
        borderRadius: 3,
        maxWidth: 600,
        mx: "auto",
        p: 5,
        direction: "rtl",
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
              marginBottom={6}
            >
              <TextFieldForm
                label={input.label}
                name={input.name}
                control={control}
                required={input.required}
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
        {[
          {
            href: "https://www.facebook.com/Next.Engineers.group/",
            icon: FaFacebook,
          },
          {
            href: "https://www.instagram.com/next_engineers_group/",
            icon: FaInstagram,
          },
          {
            href: "https://www.linkedin.com/in/nextengineersltd/",
            icon: FaLinkedin,
          },
          { href: "https://www.youtube.com/@next_engineers", icon: FaYoutube },

          { href: "https://www.tiktok.com/@next_engineers", icon: FaTiktok },
        ].map(({ href, icon: Icon }, i) => (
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
          {isSubmitting ? "שולח..." : "שלח"}
        </Button>
      </Box>
    </Box>
  );
};

export default ContactUsForm;
