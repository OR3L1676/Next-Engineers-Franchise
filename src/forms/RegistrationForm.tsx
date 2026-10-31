import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Grid, Typography } from "@mui/material";
import { useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { z } from "zod";
import { useInquiry } from "../api/inquiries";
import type { OfferingDto } from "../api/sites";
import { useCatalog } from "../catalog/useCatalog";
import { toastify } from "../components/CustomToast";
import TextFieldForm from "../components/form/TextFieldForm";
import { useLocalize } from "../sites/useLocalize";
import { useSite } from "../sites/useSite";
import ConsentField from "./ConsentField";
import { emptyToUndefined, formFields } from "./fields";
import FormShell from "./FormShell";
import SelectFieldForm from "./SelectFieldForm";

type Props = {
  // "program" → Register (choose a group); "workshop" → Book (choose a date)
  kind?: "program" | "workshop";
  itemKey?: string;
  // Workshops/events: a date to start from (YYYY-MM-DD)
  preferredDate?: string;
  onClose?: () => void;
};

// "Register" / "Book" on a franchise site: a request the franchise confirms by phone
const RegistrationForm = ({
  kind = "program",
  itemKey = "",
  preferredDate = "",
  onClose,
}: Props) => {
  const { t } = useTranslation("sections");
  const site = useSite();
  const catalog = useCatalog();
  const localize = useLocalize();
  const { mutateAsync, isPending } = useInquiry("registration");

  const offerings: OfferingDto[] = (
    kind === "program" ? site.programs : site.workshops
  ).filter((offering) => offering.registrationOpen);
  const findOffering = (key: string) =>
    offerings.find((offering) => offering.itemKey === key);

  const locationName = (id: number | null) =>
    localize(site.locations.find((location) => location.id === id)?.name);

  const schema = useMemo(() => {
    const f = formFields(t);
    return z
      .object({
        itemKey: z.string().min(1, t("forms.errors.required")),
        groupId: z.string(),
        preferredDate: z.string(),
        firstName: f.requiredName,
        lastName: f.optionalName,
        email: f.email,
        phone: f.phone,
        participantName: f.requiredName,
        participantAge: f.age,
        heardFrom: f.optionalText(100),
        notes: f.optionalText(1000),
        consent: f.consent,
      })
      .superRefine((values, ctx) => {
        const groups = findOffering(values.itemKey)?.groups ?? [];
        if (kind === "program" && groups.length > 0 && !values.groupId) {
          ctx.addIssue({
            code: "custom",
            path: ["groupId"],
            message: t("forms.errors.group"),
          });
        }
        if (kind === "workshop" && !values.preferredDate) {
          ctx.addIssue({
            code: "custom",
            path: ["preferredDate"],
            message: t("forms.errors.date"),
          });
        }
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- rebuilt per language/kind
  }, [t, kind, site]);

  type Values = z.infer<typeof schema>;

  const { control, handleSubmit, reset } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      itemKey: findOffering(itemKey) ? itemKey : (offerings[0]?.itemKey ?? ""),
      groupId: "",
      preferredDate,
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      participantName: "",
      participantAge: "",
      heardFrom: "",
      notes: "",
      consent: false,
    },
  });

  const selectedKey = useWatch({ control, name: "itemKey" });
  const selected = findOffering(selectedKey);
  const groups = kind === "program" ? (selected?.groups ?? []) : [];
  const title = catalog.find(selectedKey)?.title ?? "";

  const onSubmit = async (values: Values) => {
    try {
      await mutateAsync({
        kind,
        itemKey: values.itemKey,
        groupId: values.groupId ? Number(values.groupId) : undefined,
        preferredDate: emptyToUndefined(values.preferredDate),
        firstName: values.firstName,
        lastName: emptyToUndefined(values.lastName),
        email: values.email,
        phone: values.phone,
        participantName: values.participantName,
        participantAge: Number(values.participantAge),
        heardFrom: emptyToUndefined(values.heardFrom),
        notes: emptyToUndefined(values.notes),
        consent: values.consent,
      });
      toastify("success", t("forms.registration.success"));
      reset();
      onClose?.();
    } catch {
      toastify("error", t("forms.error"));
    }
  };

  return (
    <FormShell
      title={
        title
          ? t(
              kind === "program"
                ? "forms.registration.title"
                : "forms.registration.bookTitle",
              { program: title },
            )
          : t("forms.registration.chooseTitle")
      }
      onClose={onClose}
    >
      <Grid
        container
        spacing={2}
        component="form"
        noValidate
        onSubmit={handleSubmit(onSubmit)}
      >
        <Grid size={12}>
          <SelectFieldForm
            name="itemKey"
            control={control}
            label={t(
              kind === "program"
                ? "forms.registration.program"
                : "forms.registration.workshop",
            )}
            options={offerings.map((offering) => ({
              value: offering.itemKey,
              label: catalog.find(offering.itemKey)?.title ?? offering.itemKey,
            }))}
          />
        </Grid>
        {groups.length > 0 && (
          <Grid size={12}>
            <SelectFieldForm
              name="groupId"
              control={control}
              label={t("forms.registration.group")}
              options={groups.map((group) => ({
                value: String(group.id),
                label: [
                  localize(group.schedule),
                  locationName(group.locationId),
                  group.ageRange && t("programs.ages", { range: group.ageRange }),
                ]
                  .filter(Boolean)
                  .join(" · "),
              }))}
            />
          </Grid>
        )}
        {kind === "workshop" && (
          <Grid size={12}>
            <TextFieldForm
              name="preferredDate"
              control={control}
              type="date"
              label={t("forms.registration.preferredDate")}
              slotProps={{ inputLabel: { shrink: true } }}
            />
          </Grid>
        )}

        <Grid size={12}>
          <Typography fontWeight={700} fontSize="1rem">
            {t("forms.registration.participant")}
          </Typography>
        </Grid>
        <Grid size={{ xs: 8 }}>
          <TextFieldForm
            name="participantName"
            control={control}
            label={t("forms.registration.participantName")}
          />
        </Grid>
        <Grid size={{ xs: 4 }}>
          <TextFieldForm
            name="participantAge"
            control={control}
            label={t("forms.registration.participantAge")}
            slotProps={{ htmlInput: { inputMode: "numeric" } }}
          />
        </Grid>

        <Grid size={12}>
          <Typography fontWeight={700} fontSize="1rem">
            {t("forms.registration.parent")}
          </Typography>
        </Grid>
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
        <Grid size={12}>
          <TextFieldForm
            name="heardFrom"
            control={control}
            label={t("forms.registration.heardFrom")}
          />
        </Grid>
        <Grid size={12}>
          <TextFieldForm
            name="notes"
            control={control}
            multiline
            minRows={2}
            label={t("forms.registration.notes")}
          />
        </Grid>
        <Grid size={12}>
          <ConsentField control={control} />
        </Grid>
        <Grid size={12}>
          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
            disabled={isPending}
          >
            {isPending ? t("forms.sending") : t("forms.send")}
          </Button>
        </Grid>
      </Grid>
    </FormShell>
  );
};

export default RegistrationForm;
