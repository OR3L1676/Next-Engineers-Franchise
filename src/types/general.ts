export type BackgroundType = {
  backgroundType?: "primary" | "secondary";
};

export enum Languages {
  HE = "he",
  EN = "en",
  RO = "ro",
}

export type WorkshopType = {
  image: string;
  logo: string;
  title: string;
  description: string;
};

export type WorkshopImages = {
  images: { [key: string]: string };
  logos: { [key: string]: string };
};
