import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  Card,
  CardContent,
  CardMedia,
  TextField,
  Grid,
} from "@mui/material";

const navItems = ["Home", "Menu", "About", "Contact"];

const menuItems = [
  {
    title: "Grilled Salmon",
    desc: "Freshly grilled salmon with herbs.",
    price: "$15.99",
  },
  {
    title: "Pasta Carbonara",
    desc: "Creamy pasta with bacon and cheese.",
    price: "$12.99",
  },
  {
    title: "Cheesecake",
    desc: "Classic New York-style cheesecake.",
    price: "$7.99",
  },
];

function App() {
  return (
    <Box
      sx={{
        bgcolor: "#0f172a",
        color: "#fff",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      {/* Navbar */}
      <AppBar
        position="sticky"
        sx={{ bgcolor: "rgba(15,23,42,0.9)", backdropFilter: "blur(10px)" }}
      >
        <Container>
          <Toolbar sx={{ justifyContent: "space-between" }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: "bold", color: "#facc15" }}
            >
              🍽 FineDine
            </Typography>

            <Box sx={{ display: { xs: "none", md: "flex" } }}>
              {navItems.map((item) => (
                <Button
                  key={item}
                  sx={{
                    color: "#fff",
                    mx: 1,
                    "&:hover": { color: "#facc15" },
                  }}
                >
                  {item}
                </Button>
              ))}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Hero */}
      <Box
        sx={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1498654896293-37aacf113fd9')`,
          height: "85vh",
          display: "flex",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <Container>
          <Typography variant="h2" sx={{ fontWeight: "bold", mb: 2 }}>
            Luxury Dining Experience
          </Typography>

          <Typography sx={{ mb: 4, opacity: 0.8 }}>
            Taste the perfection in every bite 🍷
          </Typography>

          <Button
            variant="contained"
            sx={{
              bgcolor: "#facc15",
              color: "#000",
              px: 5,
              borderRadius: "30px",
              fontWeight: "bold",
              "&:hover": { bgcolor: "#eab308" },
            }}
          >
            Explore Menu
          </Button>
        </Container>
      </Box>

      {/* Menu */}
      <Container sx={{ py: 10 }}>
        <Typography
          variant="h4"
          textAlign="center"
          sx={{ mb: 6, fontWeight: "bold" }}
        >
          Our Special Menu
        </Typography>

        <Grid container spacing={4}>
          {menuItems.map((item, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card
                sx={{
                  bgcolor: "rgba(255,255,255,0.05)",
                  backdropFilter: "blur(10px)",
                  borderRadius: 4,
                  transition: "0.4s",
                  "&:hover": {
                    transform: "scale(1.05)",
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="220"
                  image={`https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400&sig=${index}`}
                />

                <CardContent>
                  <Typography variant="h6">{item.title}</Typography>
                  <Typography sx={{ opacity: 0.7 }}>{item.desc}</Typography>

                  <Typography sx={{ color: "#facc15", mt: 1 }}>
                    {item.price}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* About */}
      <Box sx={{ py: 10, bgcolor: "#020617" }}>
        <Container maxWidth="sm">
          <Typography variant="h4" textAlign="center" sx={{ mb: 3 }}>
            About Us
          </Typography>

          <Typography textAlign="center" sx={{ opacity: 0.7 }}>
            We deliver premium food crafted with passion and top-quality
            ingredients.
          </Typography>
        </Container>
      </Box>

      {/* Contact */}
      <Container sx={{ py: 10 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Typography variant="h5" sx={{ mb: 3 }}>
              Contact Us
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <TextField label="Name" variant="filled" />
              <TextField label="Email" variant="filled" />
              <TextField label="Message" multiline rows={4} variant="filled" />

              <Button
                variant="contained"
                sx={{ bgcolor: "#facc15", color: "#000", fontWeight: "bold" }}
              >
                Send Message
              </Button>
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="h6">Follow Us</Typography>
            <Typography sx={{ mt: 1 }}>
              Facebook | Twitter | Instagram
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default App;