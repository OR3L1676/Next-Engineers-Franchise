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
export type PlanType = {
  programHeader: string;
  progrmHeaderDes1: string;
  progrmHeaderDes2: string;
  programImage: string;
  programLogo:
    | "mamageniusLogo"
    | "inventorsSquaredLogo"
    | "robologieLogo"
    | "firstGradesLogo"
    | "secondGradesLogo"
    | "crazyInventorsLogo";
  colorPDes: string;
  programDes: string;
};
export type PlanLogo = PlanType["programLogo"];

export type PlansPage = {
  plans: PlanType[];
  header: string;
  body: string;
};
