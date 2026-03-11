'use client';

import { Box, Container, Typography, Grid, Card, CardContent, Avatar } from '@mui/material';
import { Verified, Groups, Storefront, Speed, EmojiEvents, Handshake } from '@mui/icons-material';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const stats = [
  { value: '10,000+', label: 'Cars Sold' },
  { value: '50,000+', label: 'Happy Customers' },
  { value: '200+', label: 'Point Inspection' },
  { value: '15+', label: 'Cities in TN' },
];

const values = [
  { icon: <Verified sx={{ fontSize: 28 }} />, title: 'Trust & Transparency', desc: 'Every car is verified with a 200-point inspection. No hidden surprises, no false promises.' },
  { icon: <Groups sx={{ fontSize: 28 }} />, title: 'Customer First', desc: 'From browsing to buying, our team is with you at every step. Your satisfaction drives us.' },
  { icon: <Storefront sx={{ fontSize: 28 }} />, title: 'Quality Showrooms', desc: 'Visit our showrooms across Tamil Nadu. See, touch, and test drive before you decide.' },
  { icon: <Speed sx={{ fontSize: 28 }} />, title: 'AI-Powered Insights', desc: 'Smart valuation, instant comparisons, and an AI chatbot that truly understands cars.' },
  { icon: <EmojiEvents sx={{ fontSize: 28 }} />, title: 'Best Prices', desc: 'Market-competitive pricing with full transparency. Know exactly what you pay and why.' },
  { icon: <Handshake sx={{ fontSize: 28 }} />, title: 'Hassle-Free Selling', desc: 'Submit your car for free. We handle inspections, showroom placement, and finding buyers.' },
];

const team = [
  { name: 'Rajesh Kumar', role: 'Founder & CEO', avatar: 'R' },
  { name: 'Priya Sharma', role: 'Head of Operations', avatar: 'P' },
  { name: 'Arun Patel', role: 'CTO', avatar: 'A' },
  { name: 'Meena Devi', role: 'Head of Sales', avatar: 'M' },
];

export default function AboutPage() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <Box sx={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', py: { xs: 6, md: 10 }, textAlign: 'center' }}>
        <Container maxWidth="md">
          <Typography sx={{ fontSize: { xs: 32, md: 48 }, fontWeight: 700, color: '#fff', lineHeight: 1.15, mb: 2 }}>
            Reimagining How India Buys & Sells Cars
          </Typography>
          <Typography sx={{ fontSize: { xs: 14, md: 18 }, color: 'rgba(255,255,255,0.7)', lineHeight: 1.6, maxWidth: 600, mx: 'auto' }}>
            Happy Cars is Tamil Nadu&apos;s trusted automotive marketplace. We bring transparency, quality, and confidence to every car transaction.
          </Typography>
        </Container>
      </Box>

      {/* Stats */}
      <Container maxWidth="lg" sx={{ mt: -4 }}>
        <Card sx={{ borderRadius: '16px', boxShadow: '0 8px 32px rgba(0,0,0,0.08)' }}>
          <CardContent sx={{ py: 3.5 }}>
            <Grid container spacing={2}>
              {stats.map((stat) => (
                <Grid item xs={6} md={3} key={stat.label}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography sx={{ fontSize: { xs: 24, md: 32 }, fontWeight: 700, color: '#452DFF' }}>{stat.value}</Typography>
                    <Typography sx={{ fontSize: 14, color: '#747474', fontWeight: 500 }}>{stat.label}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
      </Container>

      {/* Our Story */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <Grid container spacing={5} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#452DFF', mb: 1, letterSpacing: 1, textTransform: 'uppercase' }}>Our Story</Typography>
            <Typography sx={{ fontSize: { xs: 24, md: 32 }, fontWeight: 700, color: '#1f1f1f', lineHeight: 1.25, mb: 2 }}>
              Born from a Simple Frustration
            </Typography>
            <Typography sx={{ fontSize: 16, color: '#555', lineHeight: 1.7, mb: 2 }}>
              Buying a used car in India shouldn&apos;t feel like a gamble. Yet millions of buyers face unreliable listings, inflated prices, and zero accountability. Sellers struggle with lowball dealer quotes and the hassle of meeting strangers.
            </Typography>
            <Typography sx={{ fontSize: 16, color: '#555', lineHeight: 1.7, mb: 2 }}>
              We started Happy Cars to fix this. By operating on a consignment model, we take the burden off sellers and the risk off buyers. Every car in our showroom is verified, fairly priced, and backed by our team.
            </Typography>
            <Typography sx={{ fontSize: 16, color: '#555', lineHeight: 1.7 }}>
              Today, we serve customers across Tamil Nadu with a growing network of showrooms, an AI-powered platform, and a team that genuinely cares about getting you into the right car.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box sx={{ height: { xs: 280, md: 400 }, borderRadius: '20px', bgcolor: '#f6f6f6', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <Box component="img" src="/images/about-showroom.svg" alt="Happy Cars Showroom" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Values */}
      <Box sx={{ bgcolor: '#f8f8f8', py: { xs: 6, md: 8 } }}>
        <Container maxWidth="lg">
          <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#452DFF', textAlign: 'center', mb: 1, letterSpacing: 1, textTransform: 'uppercase' }}>What We Stand For</Typography>
          <Typography sx={{ fontSize: { xs: 24, md: 32 }, fontWeight: 700, color: '#1f1f1f', textAlign: 'center', mb: 5 }}>
            Our Values
          </Typography>

          <Grid container spacing={3}>
            {values.map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item.title}>
                <Card sx={{ borderRadius: '16px', boxShadow: 'none', border: '1px solid #efefef', height: '100%', bgcolor: '#fff' }}>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ width: 52, height: 52, borderRadius: '14px', bgcolor: '#452DFF12', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2, color: '#452DFF' }}>
                      {item.icon}
                    </Box>
                    <Typography sx={{ fontSize: 16, fontWeight: 700, color: '#1f1f1f', mb: 1 }}>{item.title}</Typography>
                    <Typography sx={{ fontSize: 14, color: '#747474', lineHeight: 1.6 }}>{item.desc}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Team */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <Typography sx={{ fontSize: 14, fontWeight: 600, color: '#452DFF', textAlign: 'center', mb: 1, letterSpacing: 1, textTransform: 'uppercase' }}>Our Team</Typography>
        <Typography sx={{ fontSize: { xs: 24, md: 32 }, fontWeight: 700, color: '#1f1f1f', textAlign: 'center', mb: 5 }}>
          The People Behind Happy Cars
        </Typography>

        <Grid container spacing={3} justifyContent="center">
          {team.map((person) => (
            <Grid item xs={6} sm={3} key={person.name}>
              <Box sx={{ textAlign: 'center' }}>
                <Avatar
                  sx={{
                    width: { xs: 80, md: 100 },
                    height: { xs: 80, md: 100 },
                    bgcolor: '#452DFF',
                    fontSize: { xs: 28, md: 36 },
                    fontWeight: 700,
                    mx: 'auto',
                    mb: 1.5,
                  }}
                >
                  {person.avatar}
                </Avatar>
                <Typography sx={{ fontSize: 16, fontWeight: 700, color: '#1f1f1f' }}>{person.name}</Typography>
                <Typography sx={{ fontSize: 13, color: '#747474' }}>{person.role}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* CTA */}
      <Box sx={{ bgcolor: '#1a1a2e', py: { xs: 5, md: 7 }, textAlign: 'center' }}>
        <Container maxWidth="sm">
          <Typography sx={{ fontSize: { xs: 24, md: 32 }, fontWeight: 700, color: '#fff', mb: 1.5 }}>
            Ready to Experience Happy Cars?
          </Typography>
          <Typography sx={{ fontSize: 16, color: 'rgba(255,255,255,0.6)', mb: 3 }}>
            Whether you&apos;re buying or selling, we&apos;re here to help.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Box
              component="a"
              href="/used-cars"
              sx={{
                display: 'inline-block',
                background: 'linear-gradient(187deg, rgba(59,33,255,0.95) 13.3%, #ff7d4a 85.1%)',
                color: '#fff',
                borderRadius: '8px',
                py: 1.5,
                px: 4,
                fontSize: 16,
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              Browse Cars
            </Box>
            <Box
              component="a"
              href="/sell"
              sx={{
                display: 'inline-block',
                border: '1px solid rgba(255,255,255,0.3)',
                color: '#fff',
                borderRadius: '8px',
                py: 1.5,
                px: 4,
                fontSize: 16,
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              Sell Your Car
            </Box>
          </Box>
        </Container>
      </Box>

      <Footer />
    </main>
  );
}
