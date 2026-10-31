import { usePopup } from "../hooks/usePopup";
import InstitutionForm from "./InstitutionForm";
import RegistrationForm from "./RegistrationForm";

type RegistrationOptions = {
  kind?: "program" | "workshop";
  itemKey?: string;
  preferredDate?: string;
};

// Opens the forms in the site's popup (they need the site context, so the
// popup lives inside the site route: see routes/site.tsx)
export const useOpenForms = () => {
  const { setComponent, setIsOpen } = usePopup();
  const close = () => setIsOpen(false);

  return {
    openRegistration: (options: RegistrationOptions = {}) => {
      setComponent(<RegistrationForm {...options} onClose={close} />);
      setIsOpen(true);
    },
    openInstitutionForm: () => {
      setComponent(<InstitutionForm onClose={close} />);
      setIsOpen(true);
    },
  };
};
