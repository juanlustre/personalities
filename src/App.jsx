import { useState } from "react";
import {
  Container,
  Typography,
  Box,
  Paper,
  Card,
  CardContent,
  CardMedia,
  Button,
  Collapse,
  IconButton,
  Grid
} from "@mui/material";
import { ArrowBack, ArrowForward } from "@mui/icons-material";

const personalities = [
  {
    name: "Elon Musk",
    image: "https://media-cldnry.s-nbcnews.com/image/upload/newscms/2016_50/1829431/161212-elon-musk-jpo-157p.jpg",
    description: "CEO of Tesla and SpaceX, Elon Musk has revolutionized electric vehicles, private space exploration, and renewable energy technologies worldwide."
  },
  {
    name: "Steve Jobs",
    image: "https://hips.hearstapps.com/hmg-prod/images/apple-ceo-steve-jobs-speaks-during-an-apple-special-event-news-photo-1683661736.jpg?crop=0.800xw:0.563xh;0.0657xw,0.0147xh&resize=1200:*",
    description: "Co-founder of Apple Inc., Steve Jobs transformed personal computing, smartphones, and digital media with products like the iPhone and Mac."
  },
  {
    name: "Bill Gates",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Bill_Gates_2018.jpg",
    description: "Co-founder of Microsoft, Bill Gates played a major role in the personal computer revolution and later became a global philanthropist."
  },
  {
    name: "Mark Zuckerberg",
    image: "https://cdn.britannica.com/99/236599-050-1199AD2C/Mark-Zuckerberg-2019.jpg",
    description: "Founder of Facebook (Meta), Zuckerberg reshaped global communication and social networking."
  },
  {
    name: "Jeff Bezos",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/03/Jeff_Bezos_visits_LAAFB_SMC_%283908618%29_%28cropped%29.jpeg",
    description: "Founder of Amazon, Bezos transformed e-commerce and cloud computing through Amazon Web Services."
  },
  {
    name: "Sundar Pichai",
    image: "https://c.files.bbci.co.uk/11CB0/production/_84808827_gettyimages-464948948.jpg",
    description: "CEO of Alphabet and Google, Pichai leads innovation in AI, search, Android, and cloud computing."
  },
  {
    name: "Satya Nadella",
    image: "https://qz.com/cdn-cgi/image/width=1920,quality=85,format=auto/https://assets.qz.com/media/0c9deea8f2e042bd37aaf4cdcc3fe156.jpg",
    description: "CEO of Microsoft, Nadella revitalized the company with cloud-first and AI-driven strategies."
  },
  {
    name: "Tim Cook",
    image: "https://photos5.appleinsider.com/gallery/44438-86266-37603-70671-37111-69508-Tim-Cook-Onstage-xl-xl-xl.jpg",
    description: "CEO of Apple, Cook continues to expand Apple’s ecosystem of devices, services, and privacy-focused technology."
  },
  {
    name: "Larry Page",
    image: "https://assets-us-01.kc-usercontent.com/9bc15d1f-8a5c-007d-b507-e3496e85af86/fcf46148-ade5-4139-9da7-1f36d3c2024c/Larry_Page.jpg",
    description: "Co-founder of Google, Page revolutionized internet search and digital advertising."
  },
  {
    name: "Sergey Brin",
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a2/Sergey_Brin_cropped.jpg",
    description: "Co-founder of Google, Brin helped build one of the most influential technology companies in history."
  }
];

export default function App() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);

  const nextPerson = () => {
    setIndex((prev) => (prev + 1) % personalities.length);
    setOpen(false);
  };

  const prevPerson = () => {
    setIndex((prev) =>
      prev === 0 ? personalities.length - 1 : prev - 1
    );
    setOpen(false);
  };

  const toggleDescription = () => {
    setOpen(!open);
  };

  const person = personalities[index];

  return (
    <Container
  maxWidth="md"
  sx={{
    py: 6,
    minHeight: "100vh",
    background: "linear-gradient(135deg, #eef2f3 0%, #dfe9f3 100%)",
  }}
>
      <Typography
  variant="h3"
  align="center"
  gutterBottom
  sx={{
    fontWeight: 800,
    letterSpacing: 1,
    background: "linear-gradient(90deg, #1e3c72, #2a5298)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    mb: 4,
  }}
>
  Global Tech Innovators
</Typography>

      <Paper
  elevation={3}
  sx={{
    p: 3,
    mb: 5,
    borderRadius: 3,
    backgroundColor: "#ffffffcc",
    backdropFilter: "blur(6px)",
  }}
>
        <Typography><strong>Full Name:</strong> John Lustre</Typography>
        <Typography><strong>Subject:</strong> C-PEITEL3</Typography>
        <Typography><strong>Section:</strong> BSIT-3B</Typography>
      </Paper>

   <Card
  sx={{
    maxWidth: 650,
    mx: "auto",
    borderRadius: 4,
    overflow: "hidden",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    transition: "0.3s",
    "&:hover": {
      transform: "translateY(-5px)",
      boxShadow: "0 15px 40px rgba(0,0,0,0.2)",
    },
  }}
>
        <CardMedia
  component="img"
  image={person.image}
  alt={person.name}
  sx={{
    height: { xs: 250, sm: 350, md: 400 },
    objectFit: "cover",
    objectPosition: "center 20%",
    transition: "transform 0.4s ease",
  }}
/>

        <CardContent>
          <Typography variant="h5" gutterBottom>
            {person.name}
          </Typography>

          <Button
  onClick={toggleDescription}
  variant="contained"
  sx={{
    textTransform: "none",
    borderRadius: 3,
    px: 3,
    background: "linear-gradient(90deg, #1e3c72, #2a5298)",
    "&:hover": {
      background: "linear-gradient(90deg, #2a5298, #1e3c72)",
    },
  }}
>
  {open ? "Read Less" : "Read More"}
</Button>
          <Collapse in={open}>
            <Typography variant="body1">
              {person.description}
            </Typography>
          </Collapse>

          <Grid container justifyContent="space-between" sx={{ mt: 3 }}>
            <IconButton
  onClick={prevPerson}
  sx={{
    bgcolor: "#f0f4ff",
    "&:hover": { bgcolor: "#dbe4ff" },
  }}
>
  <ArrowBack />
</IconButton>

<IconButton
  onClick={nextPerson}
  sx={{
    bgcolor: "#f0f4ff",
    "&:hover": { bgcolor: "#dbe4ff" },
  }}
>
  <ArrowForward />
</IconButton>
          </Grid>
        </CardContent>
      </Card>
    </Container>
  );
}