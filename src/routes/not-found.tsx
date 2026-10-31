import { data } from "react-router";

// Unknown pages inside a site (/ro/brasov/xyz, or a page another level has,
// like /ro/brasov/become-a-franchisee) → the site's NotFound page
export function clientLoader() {
  throw data(null, { status: 404 });
}

export default function NotFoundRoute() {
  return null;
}
