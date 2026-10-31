import { Checkbox, FormControlLabel, FormHelperText, Link } from "@mui/material";
import { Controller, type Control } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Link as RouterLink } from "react-router";
import { useSitePath } from "../sites/useSite";

type Props = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- shared by every form
  control: Control<any>;
  name?: string;
};

// Required agreement to the privacy policy (GDPR), linking to this site's page
const ConsentField = ({ control, name = "consent" }: Props) => {
  const { t } = useTranslation("sections");
  const sitePath = useSitePath();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <>
          <FormControlLabel
            control={
              <Checkbox
                checked={!!field.value}
                onChange={(event) => field.onChange(event.target.checked)}
              />
            }
            label={
              <>
                {t("forms.consent")}{" "}
                <Link
                  component={RouterLink}
                  to={sitePath("privacy")}
                  target="_blank"
                  onClick={(event) => event.stopPropagation()}
                >
                  {t("forms.privacyLink")}
                </Link>
                .
              </>
            }
          />
          {fieldState.error && (
            <FormHelperText error>{fieldState.error.message}</FormHelperText>
          )}
        </>
      )}
    />
  );
};

export default ConsentField;
