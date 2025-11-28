const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { auth, isAdmin } = require('../middleware/auth');

// @route   GET /api/admin/stats
// @desc    Get dashboard statistics
// @access  Private/Admin
router.get('/stats', [auth, isAdmin], async (req, res) => {
  try {
    // Total events
    const [totalEvents] = await db.query('SELECT COUNT(*) as count FROM events');
    
    // Total students
    const [totalStudents] = await db.query("SELECT COUNT(*) as count FROM users WHERE role = 'student'");
    
    // Total registrations
    const [totalRegistrations] = await db.query('SELECT COUNT(*) as count FROM registrations');
    
    // Upcoming events
    const [upcomingEvents] = await db.query(
      "SELECT COUNT(*) as count FROM events WHERE status = 'upcoming'"
    );

    // Events by category
    const [eventsByCategory] = await db.query(
      'SELECT category, COUNT(*) as count FROM events GROUP BY category'
    );

    // Recent registrations
    const [recentRegistrations] = await db.query(
      `SELECT r.*, e.title as event_title, u.name as student_name
       FROM registrations r
       JOIN events e ON r.event_id = e.id
       JOIN users u ON r.student_id = u.id
       ORDER BY r.registration_date DESC
       LIMIT 10`
    );

    // Top events by participation
    const [topEvents] = await db.query(
      `SELECT e.id, e.title, e.category, e.current_participants, e.max_participants
       FROM events e
       ORDER BY e.current_participants DESC
       LIMIT 5`
    );

    // Monthly registration trends
    const [monthlyTrends] = await db.query(
      `SELECT 
        DATE_FORMAT(registration_date, '%Y-%m') as month,
        COUNT(*) as registrations
       FROM registrations
       WHERE registration_date >= DATE_SUB(NOW(), INTERVAL 6 MONTH)
       GROUP BY month
       ORDER BY month ASC`
    );

    res.json({
      totalEvents: totalEvents[0].count,
      totalStudents: totalStudents[0].count,
      totalRegistrations: totalRegistrations[0].count,
      upcomingEvents: upcomingEvents[0].count,
      eventsByCategory,
      recentRegistrations,
      topEvents,
      monthlyTrends
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/admin/students
// @desc    Get all students with participation details
// @access  Private/Admin
router.get('/students', [auth, isAdmin], async (req, res) => {
  try {
    const [students] = await db.query(
      `SELECT 
        u.id, u.name, u.email, u.student_id, u.department, u.year, u.phone,
        COUNT(DISTINCT r.id) as total_registrations,
        COUNT(DISTINCT CASE WHEN r.status = 'attended' THEN r.id END) as events_attended,
        COALESCE(SUM(pp.points), 0) as total_points
       FROM users u
       LEFT JOIN registrations r ON u.id = r.student_id
       LEFT JOIN participation_points pp ON u.id = pp.student_id
       WHERE u.role = 'student'
       GROUP BY u.id
       ORDER BY total_points DESC`
    );

    res.json(students);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
