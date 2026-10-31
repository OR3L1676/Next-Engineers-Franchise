// wa.me needs the number as digits only, including the country code
export const whatsappLink = (number: string) =>
  `https://wa.me/${number.replace(/\D/g, "")}`;

export const phoneLink = (number: string) => `tel:${number.replace(/\s/g, "")}`;
