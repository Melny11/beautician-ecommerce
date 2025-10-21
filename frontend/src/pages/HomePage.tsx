import { useState } from 'react';
import {
  AppBar,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Container,
  Grid,
  IconButton,
  InputBase,
  Paper,
  Toolbar,
  Typography,
  Badge,
  Chip,
} from '@mui/material';
import {
  Search,
  ShoppingCart,
  Person,
  Spa,
  Face,
  Brush,
  LocalFlorist,
  Star,
  FavoriteBorder,
} from '@mui/icons-material';

// Featured products data
const featuredProducts = [
  {
    id: 1,
    name: 'Luxury Face Serum',
    category: 'Skincare',
    price: 89.99,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400',
  },
  {
    id: 2,
    name: 'Organic Moisturizer',
    category: 'Skincare',
    price: 54.99,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400',
  },
  {
    id: 3,
    name: 'Premium Makeup Set',
    category: 'Makeup',
    price: 129.99,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400',
  },
  {
    id: 4,
    name: 'Hair Care Bundle',
    category: 'Hair Care',
    price: 74.99,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400',
  },
  {
    id: 5,
    name: 'Natural Lip Gloss',
    category: 'Makeup',
    price: 24.99,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400',
  },
  {
    id: 6,
    name: 'Anti-Aging Cream',
    category: 'Skincare',
    price: 99.99,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400',
  },
];

// Category data
const categories = [
  { name: 'Skincare', icon: <Face />, color: '#fce4ec' },
  { name: 'Makeup', icon: <Brush />, color: '#e1bee7' },
  { name: 'Hair Care', icon: <LocalFlorist />, color: '#f3e5f5' },
  { name: 'Spa', icon: <Spa />, color: '#e8eaf6' },
];

const HomePage = () => {
  const [cartCount] = useState(0);

  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* Navigation Bar */}
      <AppBar position="static" elevation={0} sx={{ backgroundColor: 'white', color: 'text.primary' }}>
        <Toolbar>
          <Spa sx={{ mr: 2, color: 'primary.main' }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 0, mr: 4, color: 'primary.main', fontWeight: 700 }}>
            BeautyBloom
          </Typography>

          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, gap: 3 }}>
            <Button color="inherit">Home</Button>
            <Button color="inherit">Shop</Button>
            <Button color="inherit">Categories</Button>
            <Button color="inherit">About</Button>
            <Button color="inherit">Contact</Button>
          </Box>

          <Paper
            component="form"
            sx={{ 
              p: '2px 4px', 
              display: 'flex', 
              alignItems: 'center', 
              width: 300, 
              mr: 2,
              boxShadow: 'none',
              border: '1px solid',
              borderColor: 'divider'
            }}
          >
            <InputBase
              sx={{ ml: 1, flex: 1 }}
              placeholder="Search products..."
              inputProps={{ 'aria-label': 'search products' }}
            />
            <IconButton type="button" sx={{ p: '10px' }} aria-label="search">
              <Search />
            </IconButton>
          </Paper>

          <IconButton color="inherit">
            <Person />
          </IconButton>
          <IconButton color="inherit">
            <Badge badgeContent={cartCount} color="primary">
              <ShoppingCart />
            </Badge>
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #fce4ec 0%, #f3e5f5 100%)',
          py: 8,
          textAlign: 'center',
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 700, color: 'text.primary' }}>
            Discover Your Natural Beauty
          </Typography>
          <Typography variant="h6" color="text.secondary" paragraph sx={{ mb: 4 }}>
            Premium beauty products curated for your unique style
          </Typography>
          <Button variant="contained" size="large" sx={{ mr: 2, px: 4, py: 1.5 }}>
            Shop Now
          </Button>
          <Button variant="outlined" size="large" sx={{ px: 4, py: 1.5 }}>
            Learn More
          </Button>
        </Container>
      </Box>

      {/* Categories Section */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography variant="h4" component="h2" gutterBottom sx={{ mb: 4, textAlign: 'center', fontWeight: 600 }}>
          Shop by Category
        </Typography>
        <Grid container spacing={3}>
          {categories.map((category) => (
            <Grid item xs={12} sm={6} md={3} key={category.name}>
              <Card
                sx={{
                  textAlign: 'center',
                  py: 4,
                  cursor: 'pointer',
                  transition: 'transform 0.3s',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: 4,
                  },
                  backgroundColor: category.color,
                  border: 'none',
                }}
                elevation={1}
              >
                <Box sx={{ fontSize: 48, color: 'primary.main', mb: 2 }}>
                  {category.icon}
                </Box>
                <Typography variant="h6" component="div">
                  {category.name}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Featured Products Section */}
      <Box sx={{ backgroundColor: 'background.default', py: 6 }}>
        <Container maxWidth="lg">
          <Typography variant="h4" component="h2" gutterBottom sx={{ mb: 4, textAlign: 'center', fontWeight: 600 }}>
            Featured Products
          </Typography>
          <Grid container spacing={3}>
            {featuredProducts.map((product) => (
              <Grid item xs={12} sm={6} md={4} key={product.id}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.3s, box-shadow 0.3s',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: 6,
                    },
                  }}
                >
                  <Box sx={{ position: 'relative' }}>
                    <CardMedia
                      component="img"
                      height="250"
                      image={product.image}
                      alt={product.name}
                      sx={{ objectFit: 'cover' }}
                    />
                    <IconButton
                      sx={{
                        position: 'absolute',
                        top: 8,
                        right: 8,
                        backgroundColor: 'white',
                        '&:hover': { backgroundColor: 'white', color: 'primary.main' },
                      }}
                    >
                      <FavoriteBorder />
                    </IconButton>
                    <Chip
                      label={product.category}
                      size="small"
                      sx={{
                        position: 'absolute',
                        top: 8,
                        left: 8,
                        backgroundColor: 'white',
                      }}
                    />
                  </Box>
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography gutterBottom variant="h6" component="div">
                      {product.name}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Star sx={{ color: '#ffa726', fontSize: 18, mr: 0.5 }} />
                      <Typography variant="body2" color="text.secondary">
                        {product.rating} (128 reviews)
                      </Typography>
                    </Box>
                    <Typography variant="h6" color="primary.main" sx={{ fontWeight: 700 }}>
                      ${product.price}
                    </Typography>
                  </CardContent>
                  <Box sx={{ p: 2, pt: 0 }}>
                    <Button variant="contained" fullWidth>
                      Add to Cart
                    </Button>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Benefits Section */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Box sx={{ textAlign: 'center' }}>
              <LocalFlorist sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                Natural Ingredients
              </Typography>
              <Typography color="text.secondary">
                100% organic and cruelty-free products
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box sx={{ textAlign: 'center' }}>
              <Star sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                Premium Quality
              </Typography>
              <Typography color="text.secondary">
                Carefully curated luxury beauty products
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box sx={{ textAlign: 'center' }}>
              <Spa sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                Expert Care
              </Typography>
              <Typography color="text.secondary">
                Professional beauty advice and support
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Footer */}
      <Box sx={{ backgroundColor: 'primary.dark', color: 'white', py: 4, mt: 6 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                <Spa sx={{ mr: 1 }} />
                BeautyBloom
              </Typography>
              <Typography variant="body2">
                Your destination for premium beauty and skincare products.
              </Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" gutterBottom>
                Quick Links
              </Typography>
              <Typography variant="body2" sx={{ mb: 1 }}>About Us</Typography>
              <Typography variant="body2" sx={{ mb: 1 }}>Shop</Typography>
              <Typography variant="body2" sx={{ mb: 1 }}>Contact</Typography>
              <Typography variant="body2">Privacy Policy</Typography>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" gutterBottom>
                Contact Us
              </Typography>
              <Typography variant="body2" sx={{ mb: 1 }}>Email: info@beautybloom.com</Typography>
              <Typography variant="body2" sx={{ mb: 1 }}>Phone: (555) 123-4567</Typography>
              <Typography variant="body2">Mon-Fri: 9AM - 6PM</Typography>
            </Grid>
          </Grid>
          <Typography variant="body2" sx={{ mt: 4, textAlign: 'center', opacity: 0.8 }}>
            © 2025 BeautyBloom. All rights reserved.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;
