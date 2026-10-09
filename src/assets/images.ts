import aboutUsImage from "./about-us/03355b_333b5e4c885b4babba52d71e11a0e7fa~mv2-75dfa008.webp";
import headerImage from "./header/גרסת RGB לדיגיטיל - לוגו  עגול פרוס באנגלית-01.avif";

import contactUsImage from "./homepage/contact-us-imge.avif";
import nextEngineersBg from "./homepage/Next-Engineers-Background.avif";

/* our-methodology */
import om_dsc6388 from "./homepage/our-methodology/DSC_6388.avif";
import om_kid_smile from "./homepage/our-methodology/ילד-מחייך-לאליה.jpg";
import om_faces from "./homepage/our-methodology/משחק-פרצופים.jpg";
import om_shavuaz from "./homepage/our-methodology/תמונה-שבועז-הכין-עם-טישטוש-של-החוברת-בעברית.jpg";

/* we-belive */
import weBelieveImage from "./homepage/we-belive/kids_with_models.avif";

/* plans (backgrounds + logos) */
import mamageniusBackground from "./plans-src/mamageniusbackground.webp";
import crazyInventorsBackground from "./plans-src/crazyinventorsbackground.webp";
import inventorsSquaredBackground from "./plans-src/inventorsquaredbackground1.webp";
import robologieBackground from "./plans-src/robologiebackground.webp";
import firstGradeBackground from "./plans-src/firstgradebackground.webp";
import secondGradeBackground from "./plans-src/secondgradebackground.webp";

/* plans logos (filenames include Hebrew) */
import mamageniusLogoHe from "./plans-src/גאון_של_אמא.webp";
import crazyInventorsLogoHe from "./plans-src/ממציאים_משוגעים.webp";
import inventorsSquaredLogoHe from "./plans-src/ממציאים_בריבוע.webp";
import robologieLogoHe from "./plans-src/רובולוגי.webp";
import firstGradesLogoHe from "./plans-src/תלן.webp";
import secondGradesLogoHe from "./plans-src/תלן.webp";
import rima_with_kids from "./homepage/rima_with_kids.webp";

/* plans logos (filenames include Henglish) */
import mamageniusLogoEn from "./plans-src/en/mothers_genius-01.avif";
import crazyInventorsLogoEn from "./plans-src/en/nutty_inventors.avif";
import inventorsSquaredLogoEn from "./plans-src/en/inventors_square-01-01.avif";
import robologieLogoEn from "./plans-src/en/robology.avif";
import firstGradesLogoEn from "./plans-src/en/programs_for_school-01 (1).avif";
import secondGradesLogoEn from "./plans-src/en/programs_for_school-01 (1).avif";

/* plans models */
import carouselModel from "./plans-src/carouselModel.avif";
import helicopterModel from "./plans-src/helicopterModel.avif";

/* workshop logos */
import steamWorkshopImg from "./workshop/steamworkshoplogo.png";
import goldenAgeWorkshopImg from "./workshop/ENG-גיל הזהב-01.png";
import birthdayWorkshopImg from "./workshop/ENGימי_הולדת-01.avif";
import summerCampWorkshopImg from "./workshop/ENG-קייטנות-01-01.avif";
import teamworkWorkshopImg from "./workshop/-engעבודת_צוות-01.png";
import dreamBuildersWorkshopImg from "./workshop/-ENGבוני_החלומות-01.png";

/* workshop images */
import steamWorkshop from "./workshop/steam_workshop-new.png";
// import workshop_steamtheme from "./workshop/workshop_steamtheme.avif";
import workshop_steamtheme from "./workshop/workshop_steamtheme3.avif";
import workshop_birthdayimage from "./workshop/workshop_birthdayimage.avif";
import workshop_campsimage from "./workshop/workshop_campsimage.avif";
import workshop_dreambuildersimage from "./workshop/workshop_dreambuildersimage.avif";
import workshop_goldenageimage from "./workshop/workshop_goldenageimage.avif";
import workshop_steamworkshopimage from "./workshop/workshop_steamworkshopimage.avif";
import workshop_teamworkimage from "./workshop/workshop_teamworkimage.png";

/* export structured by page */
export const images = {
  header: {
    headerImage,
  },
  aboutUsPage: {
    aboutUsImage,
  },
  contactUs: {
    contactUsImage,
  },
  homePage: {
    nextEngineersBg,
    ourMethodology: {
      DSC_6388: om_dsc6388,
      kidSmile: om_kid_smile,
      faces: om_faces,
      shavuaz: om_shavuaz,
    },
    weBelive: {
      weBelieveImage,
    },
    Interview: {
      rima_with_kids,
    },
  },
  plans: {
    backgrounds: {
      mamageniusBackground,
      crazyInventorsBackground,
      inventorsSquaredBackground,
      robologieBackground,
      firstGradeBackground,
      secondGradeBackground,
    },
    logos: {
      // satisfies Record<"he" | "en", PlanLogosByLang>
      he: {
        mamageniusLogoHe,
        crazyInventorsLogoHe,
        inventorsSquaredLogoHe,
        robologieLogoHe,
        firstGradesLogoHe,
        secondGradesLogoHe,
      },
      en: {
        mamageniusLogoEn,
        crazyInventorsLogoEn,
        inventorsSquaredLogoEn,
        robologieLogoEn,
        firstGradesLogoEn,
        secondGradesLogoEn,
      },
    } as const,
    models: {
      carouselModel,
      helicopterModel,
    } as const,
  },
  workshop: {
    images: {
      steamWorkshop,
      workshop_birthdayimage,
      workshop_campsimage,
      workshop_dreambuildersimage,
      workshop_goldenageimage,
      workshop_steamworkshopimage,
      workshop_teamworkimage,
      workshop_steamtheme,
    },
    logos: {
      steamWorkshopImg,
      goldenAgeWorkshopImg,
      birthdayWorkshopImg,
      summerCampWorkshopImg,
      teamworkWorkshopImg,
      dreamBuildersWorkshopImg,
    },
  },
};

export default images;
