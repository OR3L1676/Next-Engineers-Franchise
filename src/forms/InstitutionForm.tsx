import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Grid } from "@mui/material";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { z } from "zod";
import { useInquiry, type InstitutionInquiry } from "../api/inquiries";
import { toastify } from "../components/CustomToast";
import TextFieldForm from "../components/form/TextFieldForm";
import ConsentField from "./ConsentField";
import { emptyToUndefined, formFields } from "./fields";
import FormShell from "./FormShell";
import SelectFieldForm from "./SelectFieldForm";

const INSTITUTION_TYPES = ["school", "kindergarten", "municipality", "other"] as const;

type Props = { onClose?: () => void };

// "For schools, kindergartens & municipalities" (country sites)
const InstitutionForm = ({ onClose }: Props) => {
  const { t } = useTranslation("sections");
  const { mutateAsync, isPending } = useInquiry("institution");

  const schema = useMemo(() => {
    const f = formFields(t);
    return z.object({
      institutionName: f.requiredText(160),
      institutionType: z.enum(INSTITUTION_TYPES),
      contactRole: f.optionalText(80),
      city: f.requiredText(80),
      childrenCount: f.optionalNumber,
      firstName: f.requiredName,
      lastName: f.optionalName,
      email: f.email,
      phone: f.phone,
      message: f.optionalText(1000),
      consent: f.consent,
    });
  }, [t]);

  type Values = z.infer<typeof schema>;

  const { control, handleSubmit, reset } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      institutionName: "",
      institutionType: "school",
      contactRole: "",
      city: "",
      childrenCount: "",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      message: "",
      consent: false,
    },
  });

  const onSubmit = async (values: Values) => {
    const body: InstitutionInquiry = {
      ...values,
      lastName: emptyToUndefined(values.lastName),
      contactRole: emptyToUndefined(values.contactRole),
      childrenCount: values.childrenCount ? Number(values.childrenCount) : undefined,
      message: emptyToUndefined(values.message),
    };
    try {
      await mutateAsync(body);
      toastify("success", t("forms.institution.success"));
      reset();
      onClose?.();
    } catch {
      toastify("error", t("forms.error"));
    }
  };

  return (
    <FormShell title={t("forms.institution.title")} onClose={onClose}>
      <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit(onSubmit)}>
        <Grid size={{ xs: 12, sm: 8 }}>
          <TextFieldForm
            name="institutionName"
            control={control}
            label={t("forms.institution.institutionName")}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <SelectFieldForm
            name="institutionType"
            control={control}
            label={t("forms.institution.institutionType")}
            options={INSTITUTION_TYPES.map((type) => ({
              value: type,
              label: t(`forms.institution.types.${type}`),
            }))}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextFieldForm name="city" control={control} label={t("forms.institution.city")} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextFieldForm
            name="childrenCount"
            control={control}
            label={t("forms.institution.childrenCount")}
            slotProps={{ htmlInput: { inputMode: "numeric" } }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextFieldForm name="firstName" control={control} label={t("forms.firstName")} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextFieldForm name="lastName" control={control} label={t("forms.lastName")} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextFieldForm
            name="contactRole"
            control={control}
            label={t("forms.institution.contactRole")}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextFieldForm name="phone" control={control} type="tel" label={t("forms.phone")} />
        </Grid>
        <Grid size={12}>
          <TextFieldForm name="email" control={control} type="email" label={t("forms.email")} />
        </Grid>
        <Grid size={12}>
          <TextFieldForm
            name="message"
            control={control}
            multiline
            minRows={3}
            label={t("forms.institution.message")}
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
    </FormShell>
  );
};

export default InstitutionForm;
