import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Grid } from "@mui/material";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { z } from "zod";
import { useInquiry } from "../api/inquiries";
import { toastify } from "../components/CustomToast";
import TextFieldForm from "../components/form/TextFieldForm";
import { useLocalize } from "../sites/useLocalize";
import { useSite } from "../sites/useSite";
import ConsentField from "./ConsentField";
import { emptyToUndefined, formFields } from "./fields";

// "Become a franchisee" (global and country sites). The country site
// prefills its own country; the inquiry goes to that country's team + HQ.
const FranchiseInquiryForm = () => {
  const { t } = useTranslation("sections");
  const { country } = useSite();
  const localize = useLocalize();
  const { mutateAsync, isPending } = useInquiry("franchise");

  const schema = useMemo(() => {
    const f = formFields(t);
    return z.object({
      firstName: f.requiredName,
      lastName: f.optionalName,
      email: f.email,
      phone: f.phone,
      countryOfInterest: f.requiredText(80),
      cityOfInterest: f.requiredText(80),
      background: f.optionalText(1000),
      message: f.optionalText(1000),
      consent: f.consent,
    });
  }, [t]);

  type Values = z.infer<typeof schema>;

  const { control, handleSubmit, reset } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      countryOfInterest: country ? localize(country.name) : "",
      cityOfInterest: "",
      background: "",
      message: "",
      consent: false,
    },
  });

  const onSubmit = async (values: Values) => {
    try {
      await mutateAsync({
        ...values,
        lastName: emptyToUndefined(values.lastName),
        background: emptyToUndefined(values.background),
        message: emptyToUndefined(values.message),
      });
      toastify("success", t("forms.franchise.success"));
      reset();
    } catch {
      toastify("error", t("forms.error"));
    }
  };

  return (
    <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit(onSubmit)}>
      <Grid size={{ xs: 12, sm: 6 }}>
        <TextFieldForm name="firstName" control={control} label={t("forms.firstName")} />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <TextFieldForm name="lastName" control={control} label={t("forms.lastName")} />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <TextFieldForm name="email" control={control} type="email" label={t("forms.email")} />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <TextFieldForm name="phone" control={control} type="tel" label={t("forms.phone")} />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <TextFieldForm
          name="countryOfInterest"
          control={control}
          label={t("forms.franchise.countryOfInterest")}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <TextFieldForm
          name="cityOfInterest"
          control={control}
          label={t("forms.franchise.cityOfInterest")}
        />
      </Grid>
      <Grid size={12}>
        <TextFieldForm
          name="background"
          control={control}
          multiline
          minRows={2}
          label={t("forms.franchise.background")}
        />
      </Grid>
      <Grid size={12}>
        <TextFieldForm
          name="message"
          control={control}
          multiline
          minRows={3}
          label={t("forms.franchise.message")}
        />
      </Grid>
      <Grid size={12}>
        <ConsentField control={control} />
      </Grid>
      <Grid size={12}>
        <Button type="submit" variant="contained" size="large" fullWidth disabled={isPending}>
          {isPending ? t("forms.sending") : t("forms.send")}
        </Button>
      </Grid>
    </Grid>
  );
};

export default FranchiseInquiryForm;
