import express from 'express';
import { body, validationResult } from 'express-validator';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { authenticate } from '../middleware/auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Import the legal mapper logic (we'll adapt it for backend)
const router = express.Router();

// Load laws data - fallback to empty arrays if files don't exist
let laws = [];
let portals = [
  { name: "National Commission for Women", url: "https://ncw.nic.in/" },
  { name: "National Cyber Crime Portal", url: "https://cybercrime.gov.in/" }
];

try {
  // Try to load from backend/data directory first
  const lawsPath = path.join(__dirname, '../data/laws.json');
  const portalsPath = path.join(__dirname, '../data/portals.json');
  
  if (fs.existsSync(lawsPath)) {
    const lawsData = fs.readFileSync(lawsPath, 'utf8');
    laws = JSON.parse(lawsData);
  } else {
    // Fallback: try to load from frontend assets (for development)
    const frontendLawsPath = path.join(__dirname, '../../app/src/assets/data/laws.json');
    if (fs.existsSync(frontendLawsPath)) {
      const lawsData = fs.readFileSync(frontendLawsPath, 'utf8');
      laws = JSON.parse(lawsData);
    }
  }
  
  if (fs.existsSync(portalsPath)) {
    const portalsData = fs.readFileSync(portalsPath, 'utf8');
    portals = JSON.parse(portalsData);
  }
} catch (error) {
  console.error('Error loading laws/portals data:', error);
  console.log('Using default/empty data. Make sure laws.json and portals.json exist in backend/data/');
}

// Helper functions from legalMapper
function tokenize(text) {
  return (text || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

function lawMatchScore(law, normalized, tokensSet) {
  const keywords = Array.isArray(law.keywords) ? law.keywords : [];
  let score = 0;
  for (const kw of keywords) {
    const k = (kw || '').toLowerCase();
    if (!k) continue;
    if (normalized.includes(k)) {
      score += 2;
      continue;
    }
    const kwTokens = tokenize(k);
    if (kwTokens.length && kwTokens.every(t => tokensSet.has(t))) {
      score += kwTokens.length;
    } else if (kwTokens.some(t => tokensSet.has(t))) {
      score += 1;
    }
  }
  return score;
}

async function analyzeComplaint(text) {
  const normalized = (text || '').toLowerCase();
  const tokens = tokenize(text);
  const tokensSet = new Set(tokens);

  const scored = laws.map(law => ({ law, score: lawMatchScore(law, normalized, tokensSet) }));
  const maxScore = scored.reduce((m, s) => Math.max(m, s.score), 0);
  let matched = scored.filter(s => s.score > 0 && s.score >= Math.max(1, maxScore * 0.5)).map(s => s.law);

  // Heuristics for common cues
  const hasWorkplaceCue = ['work', 'office', 'manager', 'supervisor', 'boss', 'hr'].some(w => tokensSet.has(w));
  const hasSexualCue = ['sexual', 'lewd', 'comments', 'touch', 'touched', 'unwanted', 'harass', 'harassment'].some(w => normalized.includes(w));
  const hasDomesticCue = ['husband', 'in-laws', 'home', 'violence', 'abuse', 'dowry'].some(w => normalized.includes(w));
  const hasCyberCue = ['photo', 'video', 'online', 'posted', 'blackmail', 'internet', 'instagram', 'facebook'].some(w => normalized.includes(w));
  const hasStalkCue = ['stalk', 'follow', 'following', 'messages', 'calls'].some(w => normalized.includes(w));

  if (matched.length === 0) {
    const bySection = (sec) => laws.find(l => (l.section || '').toLowerCase().includes(sec.toLowerCase()));
    if (hasWorkplaceCue && hasSexualCue) {
      const posh = bySection('posh 2(n)');
      const ipc354a = bySection('ipc 354a');
      if (posh) matched.push(posh);
      if (ipc354a) matched.push(ipc354a);
    }
    if (hasSexualCue && !hasWorkplaceCue) {
      const ipc354 = bySection('ipc 354');
      const ipc354a = bySection('ipc 354a');
      if (ipc354a) matched.push(ipc354a);
      if (ipc354) matched.push(ipc354);
    }
    if (hasDomesticCue) {
      const ipc498a = bySection('498a');
      const dv = laws.find(l => (l.title || '').toLowerCase().includes('domestic violence'));
      if (ipc498a) matched.push(ipc498a);
      if (dv) matched.push(dv);
    }
    if (hasCyberCue) {
      const it66e = bySection('66e');
      const it67 = bySection('67');
      const ipc354c = bySection('354c');
      if (it66e) matched.push(it66e);
      if (it67) matched.push(it67);
      if (ipc354c) matched.push(ipc354c);
    }
    if (hasStalkCue) {
      const ipc354d = bySection('354d');
      if (ipc354d) matched.push(ipc354d);
    }
    
    const seen = new Set();
    matched = matched.filter(l => {
      const key = `${l.act}|${l.section}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  const hasWorkplace = matched.some(s => (s.section || '').toLowerCase().includes('posh'));
  const hasViolence = matched.some(s => (s.section || '').toLowerCase().includes('498a') || (s.title || '').toLowerCase().includes('domestic'));
  const hasCyber = matched.some(s => (s.section || '').toLowerCase().includes('66e') || (s.section || '').toLowerCase().includes('67') || (s.title || '').toLowerCase().includes('voyeurism'));
  const hasStalking = matched.some(s => (s.section || '').toLowerCase().includes('354d'));

  const support = [
    'Thank you for sharing this — that takes courage. You deserve to feel safe and respected.',
    'Your feelings are valid. If you are in immediate danger, call 112. If not urgent, consider reaching out to someone you trust today.',
    'Keep evidence safe: screenshots, messages, emails, call logs, medical notes. Back them up to a secure place.',
  ];

  if (hasWorkplace) {
    support.push("At work, you have the right to a safe environment. Note dates/times, save chats/emails, and approach the Internal Committee (IC). If your employer hasn't formed an IC or it isn't responsive, you can escalate to authorities.");
  }
  if (hasViolence) {
    support.push("For domestic violence, consider a safety plan: spare phone, emergency contacts, copies of documents, and a safe place you can go. You can seek a Protection Order and support via the DV Act and DLSA.");
  }
  if (hasCyber) {
    support.push("For online abuse, take timestamped screenshots with links and report for takedown. File a complaint on the National Cyber Crime Portal and at the police station.");
  }
  if (hasStalking) {
    support.push("If you are being stalked, keep a log of incidents, vary your routine if needed, and share routes/timings with a trusted person until the situation is handled.");
  }

  support.push('Whatever you decide next, you are not alone. Help is available and you have options.');

  const helplines = [
    { name: 'Emergency', value: '112' },
    { name: 'Women Helpline', value: '181' },
    { name: 'Childline', value: '1098' },
  ];

  return {
    interpretation: matched.length
      ? 'This may relate to women-safety protections under Indian law.'
      : 'No direct match found. Consider contacting authorities or a legal professional.',
    sections: matched.map(s => ({
      section: s.section,
      act: s.act,
      title: s.title,
      description: s.description,
      penalties: s.penalties,
      procedure: s.procedure,
      keywords: s.keywords,
      sources: s.sources,
    })),
    portals: portals || [],
    support,
    helplines,
  };
}

// @route   POST /api/analysis
// @desc    Analyze a complaint and get legal guidance
// @access  Public (can be made private if needed)
router.post('/', [
  body('text').trim().notEmpty().withMessage('Complaint text is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        message: 'Validation failed', 
        errors: errors.array() 
      });
    }

    const { text } = req.body;

    const analysis = await analyzeComplaint(text);

    res.json({
      success: true,
      analysis
    });
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to analyze complaint', 
      error: error.message 
    });
  }
});

export default router;

