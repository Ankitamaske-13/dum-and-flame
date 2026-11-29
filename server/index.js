import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, 'data', 'reservations.json');

const PORT = Number(process.env.PORT) || 4000;
const MAX_COVERS_PER_SLOT = Number(process.env.MAX_COVERS_PER_SLOT) || 24;
const TIME_SLOTS = ['12:30 PM', '1:30 PM', '7:00 PM', '8:00 PM', '9:00 PM', '10:00 PM'];

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());

function readReservations() {
  try {
    if (!fs.existsSync(DATA_FILE)) return [];
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function writeReservations(list) {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2));
}

function generateReference() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = 'DF-';
  for (let i = 0; i < 6; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'dum-and-flame-reservations' });
});

app.get('/api/availability', (req, res) => {
  const date = String(req.query.date || '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return res.status(400).json({ error: 'Valid YYYY-MM-DD date query parameter is required.' });
  }

  const all = readReservations().filter((r) => r.date === date && r.status !== 'cancelled');
  const slots = TIME_SLOTS.map((time) => {
    const bookedSeats = all
      .filter((r) => r.timeSlot === time)
      .reduce((sum, r) => sum + Number(r.guests || 0), 0);
    const remainingSeats = Math.max(0, MAX_COVERS_PER_SLOT - bookedSeats);
    return {
      time,
      remainingSeats,
      available: remainingSeats > 0,
    };
  });

  res.json({ date, maxCoversPerSlot: MAX_COVERS_PER_SLOT, slots });
});

app.post('/api/reservations', (req, res) => {
  const { fullName, phone, email, date, timeSlot, guests, occasion, specialRequests } = req.body || {};

  if (!fullName || !phone || !email || !date || !timeSlot || !guests) {
    return res.status(400).json({ error: 'All required reservation fields must be provided.' });
  }

  // The restaurant's date in India (UTC+5:30), whatever timezone the host runs in
  const today = new Date(Date.now() + 330 * 60_000).toISOString().split('T')[0];
  if (date < today) {
    return res.status(400).json({ error: 'Cannot book a reservation for a past date.' });
  }

  if (!TIME_SLOTS.includes(timeSlot)) {
    return res.status(400).json({ error: 'Invalid time slot selected.' });
  }

  const partySize = Number(guests);
  if (Number.isNaN(partySize) || partySize < 1 || partySize > 12) {
    return res.status(400).json({ error: 'Party size must be between 1 and 12 guests.' });
  }

  const reservations = readReservations();
  const bookedSeats = reservations
    .filter((r) => r.date === date && r.timeSlot === timeSlot && r.status !== 'cancelled')
    .reduce((sum, r) => sum + Number(r.guests || 0), 0);

  if (bookedSeats + partySize > MAX_COVERS_PER_SLOT) {
    return res.status(409).json({
      error: `Selected slot (${timeSlot}) does not have ${partySize} seats remaining.`,
    });
  }

  const reservation = {
    reference: generateReference(),
    fullName: String(fullName).trim(),
    phone: String(phone).trim(),
    email: String(email).trim(),
    date,
    timeSlot,
    guests: partySize,
    occasion: occasion || 'None',
    specialRequests: specialRequests || '',
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  };

  reservations.push(reservation);
  writeReservations(reservations);

  res.status(201).json({ reservation });
});

app.get('/api/reservations/:reference', (req, res) => {
  const ref = req.params.reference.toUpperCase();
  const found = readReservations().find((r) => r.reference === ref);
  if (!found) {
    return res.status(404).json({ error: 'Reservation reference not found.' });
  }
  res.json({ reservation: found });
});

app.delete('/api/reservations/:reference', (req, res) => {
  const ref = req.params.reference.toUpperCase();
  const reservations = readReservations();
  const idx = reservations.findIndex((r) => r.reference === ref);
  if (idx === -1) {
    return res.status(404).json({ error: 'Reservation reference not found.' });
  }
  reservations[idx].status = 'cancelled';
  reservations[idx].cancelledAt = new Date().toISOString();
  writeReservations(reservations);
  res.json({ message: 'Reservation cancelled.', reservation: reservations[idx] });
});

app.listen(PORT, () => {
  console.log(`DUM & FLAME Reservation API listening on http://localhost:${PORT}`);
});
