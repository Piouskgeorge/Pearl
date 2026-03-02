const express = require('express');
const router = express.Router();
const { body, param, validationResult } = require('express-validator');
const ContactSubmission = require('../models/ContactSubmission');
const rateLimit = require('express-rate-limit');

// ── Contact form rate limiter (only for POST) ────────────────────
const contactLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 10,
    message: { error: 'Too many contact submissions. Please try again in an hour.' }
});

// ── Validation helper ────────────────────────────────────────────
const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });
    next();
};

// ── POST /api/contact ─────────────────────────────────────────────
router.post(
    '/',
    contactLimiter,
    [
        body('fullName').trim().notEmpty().withMessage('Full name is required').isLength({ max: 100 }),
        body('email').trim().isEmail().withMessage('Valid email is required').normalizeEmail(),
        body('details').trim().notEmpty().withMessage('Project details are required').isLength({ max: 3000 }),
        body('phone').optional().trim().isLength({ max: 20 }),
        body('company').optional().trim().isLength({ max: 100 }),
        body('countryCode').optional().trim().isLength({ max: 20 }),
        body('buildType').optional().trim().isLength({ max: 100 }),
        body('budget').optional().trim().isLength({ max: 100 }),
        body('timeline').optional().trim().isLength({ max: 50 }),
    ],
    validate,
    async (req, res) => {
        try {
            const { fullName, email, countryCode, phone, company, buildType, budget, timeline, details } = req.body;
            const submission = new ContactSubmission({ fullName, email, countryCode, phone, company, buildType, budget, timeline, details });
            const saved = await submission.save();
            res.status(201).json({ message: 'Submission received successfully', id: saved._id });
        } catch (err) {
            res.status(400).json({ error: 'Could not save submission' });
        }
    }
);

// ── GET /api/contact (admin — protect with auth middleware in production) ──
router.get('/', async (req, res) => {
    try {
        const submissions = await ContactSubmission.find().sort({ createdAt: -1 });
        res.json(submissions);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch submissions' });
    }
});

// ── PATCH /api/contact/:id/status ─────────────────────────────────
router.patch(
    '/:id/status',
    [
        param('id').isMongoId().withMessage('Invalid submission ID'),
        body('status').isIn(['new', 'read', 'replied']).withMessage('Invalid status value'),
    ],
    validate,
    async (req, res) => {
        try {
            const updated = await ContactSubmission.findByIdAndUpdate(
                req.params.id,
                { status: req.body.status },
                { new: true, runValidators: true }
            );
            if (!updated) return res.status(404).json({ error: 'Submission not found' });
            res.json(updated);
        } catch (err) {
            res.status(400).json({ error: 'Could not update status' });
        }
    }
);

// ── DELETE /api/contact/:id ───────────────────────────────────────
router.delete(
    '/:id',
    [param('id').isMongoId().withMessage('Invalid submission ID')],
    validate,
    async (req, res) => {
        try {
            const deleted = await ContactSubmission.findByIdAndDelete(req.params.id);
            if (!deleted) return res.status(404).json({ error: 'Submission not found' });
            res.json({ message: 'Submission deleted successfully' });
        } catch (err) {
            res.status(500).json({ error: 'Could not delete submission' });
        }
    }
);

module.exports = router;
