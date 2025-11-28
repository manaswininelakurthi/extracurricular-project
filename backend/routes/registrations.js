const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { auth, isStudent } = require('../middleware/auth');

// @route   POST /api/registrations
// @desc    Register for an event
// @access  Private/Student
router.post('/', [auth, isStudent], async (req, res) => {
  try {
    const { event_id } = req.body;
    const student_id = req.user.id;

    // Check if event exists
    const [events] = await db.query('SELECT * FROM events WHERE id = ?', [event_id]);
    if (events.length === 0) {
      return res.status(404).json({ message: 'Event not found' });
    }

    const event = events[0];

    // Check if event is full
    if (event.current_participants >= event.max_participants) {
      return res.status(400).json({ message: 'Event is full' });
    }

    // Check if already registered
    const [existing] = await db.query(
      'SELECT * FROM registrations WHERE event_id = ? AND student_id = ?',
      [event_id, student_id]
    );

    if (existing.length > 0) {
      return res.status(400).json({ message: 'Already registered for this event' });
    }

    // Register student
    await db.query(
      'INSERT INTO registrations (event_id, student_id) VALUES (?, ?)',
      [event_id, student_id]
    );

    // Update participant count
    await db.query(
      'UPDATE events SET current_participants = current_participants + 1 WHERE id = ?',
      [event_id]
    );

    // Create notification
    await db.query(
      'INSERT INTO notifications (user_id, title, message, type) VALUES (?, ?, ?, ?)',
      [student_id, 'Registration Confirmed', `You have successfully registered for ${event.title}`, 'registration_confirm']
    );

    res.status(201).json({ message: 'Successfully registered for event' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/registrations/my
// @desc    Get current student's registrations
// @access  Private/Student
router.get('/my', [auth, isStudent], async (req, res) => {
  try {
    const [registrations] = await db.query(
      `SELECT r.*, e.title, e.description, e.category, e.event_date, e.event_time, e.venue, e.status as event_status, e.image_url
       FROM registrations r
       JOIN events e ON r.event_id = e.id
       WHERE r.student_id = ?
       ORDER BY e.event_date DESC`,
      [req.user.id]
    );

    res.json(registrations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/registrations/event/:eventId
// @desc    Get all registrations for an event (Admin)
// @access  Private/Admin
router.get('/event/:eventId', auth, async (req, res) => {
  try {
    const [registrations] = await db.query(
      `SELECT r.*, u.name, u.email, u.student_id, u.department, u.year, u.phone
       FROM registrations r
       JOIN users u ON r.student_id = u.id
       WHERE r.event_id = ?
       ORDER BY r.registration_date DESC`,
      [req.params.eventId]
    );

    res.json(registrations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/registrations/:id/attendance
// @desc    Mark attendance for a registration (Admin)
// @access  Private/Admin
router.put('/:id/attendance', auth, async (req, res) => {
  try {
    const { status } = req.body; // 'attended' or 'absent'

    await db.query(
      'UPDATE registrations SET status = ?, attendance_marked = TRUE WHERE id = ?',
      [status, req.params.id]
    );

    // If attended, award participation points
    if (status === 'attended') {
      const [registration] = await db.query(
        'SELECT student_id, event_id FROM registrations WHERE id = ?',
        [req.params.id]
      );

      if (registration.length > 0) {
        await db.query(
          'INSERT INTO participation_points (student_id, event_id, points) VALUES (?, ?, ?)',
          [registration[0].student_id, registration[0].event_id, 10]
        );
      }
    }

    res.json({ message: 'Attendance marked successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/registrations/:id
// @desc    Cancel registration
// @access  Private/Student
router.delete('/:id', [auth, isStudent], async (req, res) => {
  try {
    const [registration] = await db.query(
      'SELECT * FROM registrations WHERE id = ? AND student_id = ?',
      [req.params.id, req.user.id]
    );

    if (registration.length === 0) {
      return res.status(404).json({ message: 'Registration not found' });
    }

    await db.query('UPDATE registrations SET status = ? WHERE id = ?', ['cancelled', req.params.id]);

    // Update participant count
    await db.query(
      'UPDATE events SET current_participants = current_participants - 1 WHERE id = ?',
      [registration[0].event_id]
    );

    res.json({ message: 'Registration cancelled successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
