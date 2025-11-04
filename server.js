const express = require("express");
const app = express();
app.use(express.json());

// 🧩 Temporary in-memory data
let events = [];
let bookings = [];

// ------------------- EVENT ROUTES -------------------

// ✅ 1. GET /events - Get all events
app.get("/events", (req, res) => {
  res.json(events);
});

// ✅ 2. POST /events/add - Add a new event
app.post("/events/add", (req, res) => {
  const { name, date, location } = req.body;
  if (!name || !date || !location) {
    return res.status(400).json({ message: "All fields required" });
  }
  const newEvent = {
    id: events.length + 1,
    name,
    date,
    location,
  };
  events.push(newEvent);
  res.status(201).json({ message: "Event created", event: newEvent });
});

// ✅ 3. GET /event/:id - Get event by ID
app.get("/event/:id", (req, res) => {
  const event = events.find((e) => e.id === parseInt(req.params.id));
  if (!event) return res.status(404).json({ message: "Event not found" });
  res.json(event);
});

// ✅ 4. PUT /event/:id - Update event details
app.put("/event/:id", (req, res) => {
  const event = events.find((e) => e.id === parseInt(req.params.id));
  if (!event) return res.status(404).json({ message: "Event not found" });

  const { name, date, location } = req.body;
  if (name) event.name = name;
  if (date) event.date = date;
  if (location) event.location = location;

  res.json({ message: "Event updated", event });
});

// ✅ 5. DELETE /event/:id - Delete event
app.delete("/event/:id", (req, res) => {
  const index = events.findIndex((e) => e.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Event not found" });

  events.splice(index, 1);
  res.json({ message: "Event deleted successfully" });
});

// ------------------- BOOKING ROUTES -------------------

// ✅ 1. GET /api/bookings - Get all bookings
app.get("/api/bookings", (req, res) => {
  res.json(bookings);
});

// ✅ 2. POST /api/bookings - Create new booking
app.post("/api/bookings", (req, res) => {
  const { name, email, eventId } = req.body;
  if (!name || !email || !eventId) {
    return res.status(400).json({ message: "All fields required" });
  }

  const eventExists = events.find((e) => e.id === eventId);
  if (!eventExists) {
    return res.status(404).json({ message: "Event not found" });
  }

  const newBooking = {
    id: bookings.length + 1,
    name,
    email,
    eventId,
  };
  bookings.push(newBooking);
  res.status(201).json({ message: "Booking created", booking: newBooking });
});

// ✅ 3. GET /api/bookings/:id - Get booking by ID
app.get("/api/bookings/:id", (req, res) => {
  const booking = bookings.find((b) => b.id === parseInt(req.params.id));
  if (!booking) return res.status(404).json({ message: "Booking not found" });
  res.json(booking);
});

// ✅ 4. PUT /api/bookings/:id - Update booking details
app.put("/api/bookings/:id", (req, res) => {
  const booking = bookings.find((b) => b.id === parseInt(req.params.id));
  if (!booking) return res.status(404).json({ message: "Booking not found" });

  const { name, email } = req.body;
  if (name) booking.name = name;
  if (email) booking.email = email;

  res.json({ message: "Booking updated", booking });
});

// ✅ 5. DELETE /api/bookings/:id - Cancel booking
app.delete("/api/bookings/:id", (req, res) => {
  const index = bookings.findIndex((b) => b.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Booking not found" });

  bookings.splice(index, 1);
  res.json({ message: "Booking cancelled successfully" });
});

// ------------------- SERVER -------------------
const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
