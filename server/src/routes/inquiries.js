import { Router } from 'express';
import { Booking, Lead, Subscriber } from '../models/index.js';
import { config } from '../config.js';
import { email, hasHoneypot, text } from '../validation.js';

export const inquiryRouter = Router();

function databaseRequired(res) {
  return res.status(503).json({ code: 'DATABASE_WAKING', message: 'The server is waking up. Please try again in a moment.' });
}

export function registerInquiryRoutes({ databaseReady }) {
  inquiryRouter.post('/leads', async (req, res, next) => {
    if (hasHoneypot(req.body)) return res.status(200).json({ ok: true, message: 'Thanks — your note is in.' });
    const payload = { need: text(req.body?.need, 80), budget: text(req.body?.budget, 80), details: text(req.body?.details, 4000), name: text(req.body?.name, 120), email: email(req.body?.email) };
    if (!payload.need || !payload.budget || !payload.details || !payload.name || !payload.email) return res.status(400).json({ code: 'INVALID_LEAD', message: 'Please complete each required field.' });
    if (!databaseReady()) return databaseRequired(res);
    try {
      await Lead.create(payload);
      let emailSent = false;
      if (config.emailApiUrl && config.emailApiKey) {
        const response = await fetch(config.emailApiUrl, { method: 'POST', headers: { Authorization: `Bearer ${config.emailApiKey}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ to: payload.email, subject: 'Your V4 Softronic inquiry', text: 'Thanks for reaching out. We received your project note.' }) });
        emailSent = response.ok;
      }
      return res.status(201).json({ ok: true, message: emailSent ? 'Thanks — your note is in. A confirmation email was requested.' : 'Thanks — your note is in. We will reply from the studio.' });
    } catch (error) { return next(error); }
  });

  inquiryRouter.get('/slots', async (_req, res) => {
    if (!databaseReady()) return databaseRequired(res);
    const slots = [
      { day: 'Tomorrow', time: '10:30', timezone: 'Asia/Karachi' },
      { day: 'Tomorrow', time: '12:00', timezone: 'Asia/Karachi' },
      { day: 'Friday', time: '15:30', timezone: 'Asia/Karachi' }
    ];
    return res.json({ slots, source: 'sample-until-calendar-provider-is-configured' });
  });

  inquiryRouter.post('/bookings', async (req, res, next) => {
    const dayLabel = text(req.body?.day, 80);
    const timeLabel = text(req.body?.time, 20);
    const timezone = text(req.body?.timezone, 80) || 'UTC';
    if (!dayLabel || !timeLabel) return res.status(400).json({ code: 'INVALID_BOOKING', message: 'Choose a day and time.' });
    if (!databaseReady()) return databaseRequired(res);
    const slotUtc = new Date(req.body?.slotUtc);
    if (Number.isNaN(slotUtc.getTime())) return res.status(400).json({ code: 'INVALID_BOOKING_SLOT', message: 'The selected slot could not be converted to UTC.' });
    try {
      await Booking.create({ slotUtc, dayLabel, timeLabel, timezone, name: text(req.body?.name, 120), email: email(req.body?.email) || undefined });
      return res.status(201).json({ ok: true, message: 'Slot requested. We will confirm it shortly.' });
    } catch (error) {
      if (error?.code === 11000) return res.status(409).json({ code: 'SLOT_TAKEN', message: 'That slot was just taken. Please choose another.' });
      return next(error);
    }
  });

  inquiryRouter.post('/subscribe', async (req, res, next) => {
    const value = email(req.body?.email);
    if (!value) return res.status(400).json({ code: 'INVALID_EMAIL', message: 'Add a valid email address.' });
    if (!databaseReady()) return databaseRequired(res);
    try { await Subscriber.updateOne({ email: value }, { $set: { email: value } }, { upsert: true }); return res.status(201).json({ ok: true, message: 'You are on the list.' }); } catch (error) { return next(error); }
  });
}
