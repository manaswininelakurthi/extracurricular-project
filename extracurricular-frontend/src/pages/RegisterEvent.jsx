import React, { useState, useEffect, useContext } from 'react';
import { Container, Typography, Paper, Box, Button, Card, CardMedia, CardContent, Chip, Alert, CircularProgress } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import axios from 'axios';
import EventIcon from '@mui/icons-material/Event';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PeopleIcon from '@mui/icons-material/People';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

export default function RegisterEvent() {
  const { eventId } = useParams();
  const { user } = useContext(AppContext);
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'student') {
      navigate('/login');
      return;
    }
    fetchEvent();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eventId, user, navigate]);

  const fetchEvent = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/events/${eventId}`);
      setEvent(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setMessage({ type: 'error', text: 'Failed to load event details' });
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    setRegistering(true);
    setMessage({ type: '', text: '' });

    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };

      await axios.post('http://localhost:5000/api/registrations', 
        { event_id: eventId },
        config
      );

      setMessage({ type: 'success', text: 'Successfully registered for the event!' });
      setTimeout(() => {
        navigate('/student/dashboard');
      }, 2000);
    } catch (err) {
      setMessage({ 
        type: 'error', 
        text: err.response?.data?.message || 'Registration failed' 
      });
    } finally {
      setRegistering(false);
    }
  };

  if (loading) {
    return (
      <Container sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  if (!event) {
    return (
      <Container sx={{ mt: 4 }}>
        <Typography variant="h5">Event not found</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          Event Registration
        </Typography>

        {message.text && (
          <Alert severity={message.type} sx={{ mb: 3 }}>
            {message.text}
          </Alert>
        )}

        <Card sx={{ mb: 3 }}>
          <CardMedia
            component="img"
            height="300"
            image={event.image_url || 'https://via.placeholder.com/800x300?text=Event'}
            alt={event.title}
          />
          <CardContent>
            <Box sx={{ mb: 2 }}>
              <Chip label={event.category} color="primary" sx={{ mr: 1 }} />
              <Chip label={event.status} />
            </Box>
            
            <Typography variant="h5" gutterBottom>
              {event.title}
            </Typography>
            
            <Typography variant="body1" paragraph color="text.secondary">
              {event.description}
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mt: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <EventIcon color="action" />
                <Typography variant="body1">
                  <strong>Date:</strong> {new Date(event.event_date).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </Typography>
              </Box>

              {event.event_time && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <AccessTimeIcon color="action" />
                  <Typography variant="body1">
                    <strong>Time:</strong> {event.event_time}
                  </Typography>
                </Box>
              )}

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <LocationOnIcon color="action" />
                <Typography variant="body1">
                  <strong>Venue:</strong> {event.venue}
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <PeopleIcon color="action" />
                <Typography variant="body1">
                  <strong>Participants:</strong> {event.current_participants || 0} / {event.max_participants}
                </Typography>
              </Box>

              {event.coordinator_name && (
                <Typography variant="body1">
                  <strong>Coordinator:</strong> {event.coordinator_name}
                </Typography>
              )}
            </Box>
          </CardContent>
        </Card>

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button 
            variant="outlined" 
            onClick={() => navigate('/events')}
          >
            Back to Events
          </Button>
          <Button 
            variant="contained" 
            onClick={handleRegister}
            disabled={
              registering || 
              event.current_participants >= event.max_participants || 
              event.status !== 'upcoming'
            }
          >
            {registering ? 'Registering...' : 
             event.current_participants >= event.max_participants ? 'Event Full' :
             event.status !== 'upcoming' ? 'Registration Closed' : 'Confirm Registration'}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}