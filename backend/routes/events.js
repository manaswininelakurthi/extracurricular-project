const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const db = require('../config/db');
const { auth, isAdmin } = require('../middleware/auth');

// @route   GET /api/events
// @desc    Get all events with optional filters
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { category, status, search } = req.query;
    let query = `
      SELECT e.*, u.name as coordinator_name 
      FROM events e 
      LEFT JOIN users u ON e.coordinator_id = u.id
      WHERE 1=1
    `;
    const params = [];

    if (category) {
      query += ' AND e.category = ?';
      params.push(category);
    }

    if (status) {
      query += ' AND e.status = ?';
      params.push(status);
    }

    if (search) {
      query += ' AND (e.title LIKE ? OR e.description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ' ORDER BY e.event_date ASC';

    const [events] = await db.query(query, params);
    res.json(events);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/events/:id
// @desc    Get single event by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const [events] = await db.query(
      `SELECT e.*, u.name as coordinator_name 
       FROM events e 
       LEFT JOIN users u ON e.coordinator_id = u.id 
       WHERE e.id = ?`,
      [req.params.id]
    );

    if (events.length === 0) {
      return res.status(404).json({ message: 'Event not found' });
    }

    res.json(events[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/events
// @desc    Create new event (Admin only)
// @access  Private/Admin
router.post('/', [auth, isAdmin, [
  body('title').notEmpty().withMessage('Title is required'),
  body('category').isIn(['club', 'sport', 'cultural', 'technical', 'social', 'other']).withMessage('Invalid category'),
  body('event_date').isDate().withMessage('Valid date is required'),
  body('max_participants').isInt({ min: 1 }).withMessage('Max participants must be a positive number')
]], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, category, event_date, event_time, venue, max_participants, image_url } = req.body;

    const [result] = await db.query(
      `INSERT INTO events (title, description, category, event_date, event_time, venue, max_participants, coordinator_id, image_url) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, description, category, event_date, event_time, venue, max_participants, req.user.id, image_url]
    );

    const [newEvent] = await db.query('SELECT * FROM events WHERE id = ?', [result.insertId]);
    res.status(201).json(newEvent[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/events/:id
// @desc    Update event (Admin only)
// @access  Private/Admin
router.put('/:id', [auth, isAdmin], async (req, res) => {
  try {
    const { title, description, category, event_date, event_time, venue, max_participants, status, image_url } = req.body;

    const [result] = await db.query(
      `UPDATE events 
       SET title = ?, description = ?, category = ?, event_date = ?, event_time = ?, 
           venue = ?, max_participants = ?, status = ?, image_url = ?
       WHERE id = ?`,
      [title, description, category, event_date, event_time, venue, max_participants, status, image_url, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Event not found' });
    }

    const [updatedEvent] = await db.query('SELECT * FROM events WHERE id = ?', [req.params.id]);
    res.json(updatedEvent[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/events/:id
// @desc    Delete event (Admin only)
// @access  Private/Admin
router.delete('/:id', [auth, isAdmin], async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM events WHERE id = ?', [req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Event not found' });
    }

    res.json({ message: 'Event deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
