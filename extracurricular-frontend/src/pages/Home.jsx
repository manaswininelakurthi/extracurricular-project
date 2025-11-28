import React from 'react';
import { Typography, Button, Container, Box, Grid, Card, CardContent } from '@mui/material';
import { Link } from 'react-router-dom';
import EventIcon from '@mui/icons-material/Event';
import PeopleIcon from '@mui/icons-material/People';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import { keyframes } from '@mui/system';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
`;

export default function Home() {
  return (
    <Box sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', minHeight: '100vh', pt: 8 }}>
      <Container maxWidth="lg">
        {/* Hero Section */}
        <Box sx={{ textAlign: 'center', color: 'white', mb: 8, animation: `${fadeIn} 1s ease-out` }}>
          <Typography variant="h2" gutterBottom sx={{ fontWeight: 800, mb: 2 }}>
            Extracurricular Activities Platform
          </Typography>
          <Typography variant="h5" sx={{ mb: 4, opacity: 0.9 }}>
            Join clubs, register for events, and track your participation!
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button 
              variant="contained" 
              component={Link} 
              to="/login" 
              size="large"
              sx={{ 
                px: 4, 
                py: 1.5, 
                fontSize: '1.1rem',
                background: 'white',
                color: '#667eea',
                '&:hover': { 
                  background: '#f0f0f0',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.2)'
                },
                transition: 'all 0.3s ease'
              }}
            >
              Get Started
            </Button>
            <Button 
              variant="outlined" 
              component={Link} 
              to="/events"
              size="large"
              sx={{ 
                px: 4, 
                py: 1.5, 
                fontSize: '1.1rem',
                borderColor: 'white',
                color: 'white',
                '&:hover': { 
                  borderColor: 'white',
                  background: 'rgba(255,255,255,0.1)',
                  transform: 'translateY(-2px)'
                },
                transition: 'all 0.3s ease'
              }}
            >
              View Events
            </Button>
          </Box>
        </Box>

        {/* Feature Cards */}
        <Grid container spacing={4} sx={{ mb: 8 }}>
          {[
            { icon: EventIcon, title: '100+ Events', desc: 'Various activities throughout the year', color: '#FF6B6B', delay: '0.2s' },
            { icon: PeopleIcon, title: '1000+ Students', desc: 'Active community participation', color: '#4ECDC4', delay: '0.4s' },
            { icon: EmojiEventsIcon, title: 'Win Rewards', desc: 'Earn points and certificates', color: '#FFE66D', delay: '0.6s' }
          ].map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card 
                sx={{ 
                  height: '100%',
                  background: 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(10px)',
                  animation: `${fadeIn} 1s ease-out ${feature.delay}`,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-10px) scale(1.02)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
                  }
                }}
              >
                <CardContent sx={{ textAlign: 'center', p: 4 }}>
                  <Box 
                    sx={{ 
                      display: 'inline-block',
                      p: 2,
                      borderRadius: '50%',
                      background: feature.color,
                      mb: 2,
                      animation: `${float} 3s ease-in-out infinite`
                    }}
                  >
                    <feature.icon sx={{ fontSize: 50, color: 'white' }} />
                  </Box>
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {feature.desc}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Call to Action */}
        <Box 
          sx={{ 
            textAlign: 'center', 
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: 4,
            p: 6,
            color: 'white',
            animation: `${pulse} 2s ease-in-out infinite`
          }}
        >
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
            Ready to Get Started?
          </Typography>
          <Typography variant="h6" sx={{ mb: 3, opacity: 0.9 }}>
            Join thousands of students in extracurricular activities
          </Typography>
          <Button 
            variant="contained" 
            component={Link} 
            to="/login"
            size="large"
            sx={{ 
              px: 5, 
              py: 2,
              fontSize: '1.2rem',
              background: 'white',
              color: '#667eea',
              '&:hover': { 
                background: '#f0f0f0',
                transform: 'scale(1.05)'
              },
              transition: 'all 0.3s ease'
            }}
          >
            Login Now
          </Button>
        </Box>
      </Container>
    </Box>
  );
}