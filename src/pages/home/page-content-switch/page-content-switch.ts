import { Languages } from "../../../types/general";
import img1 from "../../../assets/homepage/our-methodology/תמונה-שבועז-הכין-עם-טישטוש-של-החוברת-בעברית.jpg";
import img2 from "../../../assets/homepage/our-methodology/ילד-מחייך-לאליה.jpg";
import img3 from "../../../assets/homepage/our-methodology/משחק-פרצופים.jpg";
import img4 from "../../../assets/homepage/our-methodology/DSC_6388.avif";
import webeliveImage from "../../../assets/homepage/we-belive/kids_with_models.avif";

const RON = {
  Summery: {
    header: `Învățare STEAM pentru copii`,
    body: `În ultimii ani, domeniile științifice au primit o atenție tot mai mare
          în industria educației, iar abordarea STEAM, care integrează învățarea
          multidisciplinară în disciplinele științifice, este una dintre cele
          mai de succes în acest domeniu. Programele educaționale bazate pe
          metoda STEAM le permit elevilor să-și dezvolte abilitățile necesare
          pentru a reuși într-o lume tehnologică în continuă evoluție. Mulți
          părinți sunt interesați de aceste programe pentru copiii lor,
          înțelegând importanța ingineriei, tehnologiei și științelor. Noi, la
          Next Engineers Ltd, credem că aceste programe încurajează o atitudine
          pozitivă față de învățare prin joc și distracție, contribuind astfel
          la succesul copiilor și în viitor.`,
  },
  Interview: {
    header: `Îmbunătățiți cunoștințele și abilitățile de învățare ale copiilor
            dumneavoastră cu programele "Inginerii generației viitoare`,
    body: [
      "Metoda noastră unică de predare le permite copiilor să învețe cu plăcere și să își dezvolte abilitățile. În programele noastre, copiii studiază concepte fundamentale din fizică, inginerie și matematică (STEAM), precum și multe alte domenii importante și interesante. Le oferim elevilor noștri o oportunitate unică de a aplica principiile educației STEAM într-un mod practic și creativ.",
      "Elevii noștri proiectează, construiesc și experimentează cu structuri și mecanisme diverse, ceea ce le permite să exploreze soluționarea problemelor din viața reală și să își dezvolte gândirea critică. Această abordare practică nu doar că îmbunătățește cunoștințele academice, ci și stimulează creativitatea, munca în echipă și abilitățile de comunicare.",
      "",
      "Educația STEAM îi inspiră pe elevi să devină învățăcei entuziaști și motivați și îi pregătește pentru provocările unei lumi tot mai influențate de tehnologie.",
      "",
      "Suntem prezenți în sute de centre educaționale, inclusiv centre comunitare, școli și programe after-school. Programele noastre sunt destinate elevilor cu vârste cuprinse între 4 și 12 ani.",
    ],
  },
  OurMethodology: {
    header: "Our methodology",
    body: `The common ground for all our programs is the teaching methods.
          \n our teaching method is based on four principals:`,
    cards: [
      {
        title: "Învățare autonomă:",
        description:
          "Învățarea autonomă, care permite experimentarea practică și implică simțurile și intuiția, îi ajută pe copii să se conecteze mai bine cu procesul educațional. De exemplu: cu toții am învățat despre forța gravitației, dar atunci când vedem un măr căzând dintr-un copac, înțelegem intuitiv că există o forță care îl atrage în jos.",
        img: img1,
        color: "#FEDB03",
      },
      {
        title: "Întăriri pozitive:",
        description:
          "Credem că învățarea devine o experiență plăcută atunci când elevul nostru se simte bine cu el însuși. Atunci când îi lăudăm pe copii, fie prin întărire socială, fie prin recompense materiale, le consolidăm încrederea în sine și îi încurajăm să participe activ, să pună întrebări și să se exprime fără teamă de respingere sau eșec.",
        img: img2,
        color: "#37AEEF",
      },
      {
        title: "Învățare experiențială – prin joc și distracție:",
        description:
          "Credem că există o legătură directă între plăcerea resimțită în timpul învățării și calitatea experienței educaționale. Programele noastre încurajează copiii să își folosească instinctul natural de a se juca și a se distra. Astfel, învățarea devine mai puternică și mai semnificativă, dezvoltând dragostea pentru cunoaștere atât în prezent, cât și în viitor.",
        img: img3,
        color: "#3BC402",
      },
      {
        title: "Utilizarea simțurilor:",
        description:
          "Credem că, pe măsură ce sunt implicate mai multe simțuri, intensitatea experienței crește, iar odată cu ea – și eficiența învățării. Copiii din programele noastre învață prin observarea și interacțiunea cu modele fizice. Lecțiile noastre includ elemente vizuale și audio pentru a stimula procesul de învățare.",
        img: img4,
        color: "#FF0004",
      },
    ],
  },
  WeBelive: {
    header: `Credem într-o învățare <br />
              experimentală, plăcută și <br />
              provocatoare`,
    body: `Credem în învățarea prin experimentare – un proces care dezvoltă
              în copii pasiunea pentru cunoaștere, îmbogățește experiența de
              învățare și le stimulează creativitatea, gândirea critică și
              capacitatea de a învăța autonom. Particularitatea programului
              nostru constă în faptul că reușește să „atingă” fiecare elev,
              valorificând dorința naturală a copiilor de a se juca, construi și
              crea, transformând acest impuls într-un instrument de integrare a
              conținuturilor educaționale și a abilităților de gândire.`,
    image: webeliveImage,
    video: "https://www.youtube.com/embed/Z-CiJWCAUP8",
  },
  ContactUs: {
    header: "Deci, ce mai aștepți? Hai să începem!",
    subHeader: "Alătură-te familiei noastre!",
    body: "Contactați-ne \n Rețeaua Inginerii Generației Viitoare \n nextengineers@gmail.com :Email",
    formInputs: [
      { label: "Prenume", name: "firstName", required: false },
      { label: "Nume", name: "lastName", required: false },
      { label: "Adresă de email", name: "email", required: true },
      { label: "Telefon", name: "phoneNumber", required: true },
      { label: "Adresă", name: "address", required: false },
      { label: "Mesaj", name: "message", required: false },
    ],
  },
} as const;

export type HomePageType = typeof RON;

export const homePageContentSwitch = (lang: Languages) => {
  switch (lang) {
    case Languages.RON:
      return RON;
    case Languages.ENG:
      return "";
    case Languages.HEB:
      return "";

    default:
      break;
  }
};
