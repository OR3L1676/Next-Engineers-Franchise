import { Box, Typography } from "@mui/material";
import aboutUsImage from "../../assets/about-us/03355b_333b5e4c885b4babba52d71e11a0e7fa~mv2-75dfa008.webp";
import ContactUsPage from "../home/contact-us/ContactUsPage";

const AboutUs = () => {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gridTemplateRows: "auto auto",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "rgb(254, 219, 3)",
          padding: "50px 50px",
        }}
      >
        <Typography variant="h1" fontSize={"4rem"} fontWeight={600} mb={4}>
          {"אודותינו"}
        </Typography>
        <Typography
          variant="body1"
          sx={{
            direction: "rtl",
            whiteSpace: "break-spaces",
            textAlign: "justify",
            fontSize: "1.25rem",
          }}
        >{`רשת מהנדסי הדור הבא פעילה במאות מרכזי למידה - בחינוך הפורמלי והבלתי פורמלי, כגון בתי ספר, מתנ"סים, פעילויות לאחר בית הספר וצרכים מיוחדים.​

החברה פיתחה ומפעילה חוגים ותכניות העשרה ללמידה חווייתית.
בתוכניות שלנו הילדים בונים מודלים, והם ממחישים את העקרונות החינוכיים הנלמדים בכיתה. הם בונים וממציאים את הדגמים באמצעות לבנים חכמות ואביזרים אחרים. כך הם לומדים על עקרונות הנדסיים ומדעיים, ומפתחים מיומנויות שונות.

התכניות משלבות למידה ופיתוח מיומנויות, בתחומי ההנדסה, המדעים, הפיזיקה, הטכנולוגיה והמתמטיקה, על פי מודל החינוך STEAM, לצד משחקים, כיף ובידור. ‏

במהלך התכניות, הילדים עושים שימוש בערכות למידה ועבודה, המכילות חלקי הרכבה ייעודיים, מנועים חשמליים וכו'.`}</Typography>
      </Box>
      <img
        src={aboutUsImage}
        alt="About Us"
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
      <Box sx={{ gridColumn: "-1 / 1" }}>
        <ContactUsPage />
      </Box>
    </Box>
  );
};

export default AboutUs;
