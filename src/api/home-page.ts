import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import img1 from "../assets/homepage/our-methodology/תמונה-שבועז-הכין-עם-טישטוש-של-החוברת-בעברית.jpg";
import img2 from "../assets/homepage/our-methodology/ילד-מחייך-לאליה.jpg";
import img3 from "../assets/homepage/our-methodology/משחק-פרצופים.jpg";
import img4 from "../assets/homepage/our-methodology/DSC_6388.avif";
import { createItem } from "./api";
import type { Languages } from "../types/general";
import { homePageContentSwitch } from "../pages/home/page-content-switch/page-content-switch";

type CardContent = {
  title: string;
  description: string;
  img: string;
  color: string;
};

// const cardContent: CardContent[] = [
//   {
//     title: "Învățare autonomă:",
//     description:
//       "Învățarea autonomă, care permite experimentarea practică și implică simțurile și intuiția, îi ajută pe copii să se conecteze mai bine cu procesul educațional. De exemplu: cu toții am învățat despre forța gravitației, dar atunci când vedem un măr căzând dintr-un copac, înțelegem intuitiv că există o forță care îl atrage în jos.",
//     img: img1,
//     color: "#FEDB03",
//   },
//   {
//     title: "Întăriri pozitive:",
//     description:
//       "Credem că învățarea devine o experiență plăcută atunci când elevul nostru se simte bine cu el însuși. Atunci când îi lăudăm pe copii, fie prin întărire socială, fie prin recompense materiale, le consolidăm încrederea în sine și îi încurajăm să participe activ, să pună întrebări și să se exprime fără teamă de respingere sau eșec.",
//     img: img2,
//     color: "#37AEEF",
//   },
//   {
//     title: "Învățare experiențială – prin joc și distracție:",
//     description:
//       "Credem că există o legătură directă între plăcerea resimțită în timpul învățării și calitatea experienței educaționale. Programele noastre încurajează copiii să își folosească instinctul natural de a se juca și a se distra. Astfel, învățarea devine mai puternică și mai semnificativă, dezvoltând dragostea pentru cunoaștere atât în prezent, cât și în viitor.",
//     img: img3,
//     color: "#3BC402",
//   },
//   {
//     title: "Utilizarea simțurilor:",
//     description:
//       "Credem că, pe măsură ce sunt implicate mai multe simțuri, intensitatea experienței crește, iar odată cu ea – și eficiența învățării. Copiii din programele noastre învață prin observarea și interacțiunea cu modele fizice. Lecțiile noastre includ elemente vizuale și audio pentru a stimula procesul de învățare.",
//     img: img4,
//     color: "#FF0004",
//   },
// ];

export const useOurMethodologyQuery = () => {
  return useQuery({
    queryKey: ["our-methodology"],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 100));
    },
  });
};

export const useHomePageQuery = ({ lang }: { lang: Languages }) => {
  return useQuery({
    queryKey: ["home-page"],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 100));
      return homePageContentSwitch(lang);
    },
  });
};

export const useContactUsMut = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      ...args
    }: {
      firstName: string;
      lastName: string;
      phone: string;
      email: string;
      address: string;
      message: string;
    }) => {
      await createItem("contact-us", {
        args,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contact-us"] });
    },
  });
};
