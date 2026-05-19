import { getSheetsClient } from '../config/sheets.js';

const SPREADSHEET_ID = () => process.env.GOOGLE_SHEET_ID;
const SHEET_MASTER = 'Master Tracker';
const SHEET_INPUT = 'Input Requests';

/* ─── Master Tracker column indices (0-based) ─── */
const MT = {
  caseId: 0,            // A – formula
  requestId: 1,         // B – formula
  company: 2,           // C
  interviewer: 3,       // D
  interviewerEmail: 4,  // E
  candidate: 5,         // F
  candidateEmail: 6,    // G
  candidatePhone: 7,    // H
  schedulingMethod: 8,  // I
  round: 9,             // J
  addedOn: 10,          // K
  slaDeadline: 11,      // L – formula
  owner: 12,            // M – formula
  slaRisk: 13,          // N – formula
  currentStatus: 14,    // O – editable
  nextBestAction: 15,   // P – formula
  nextActionTime: 16,   // Q – editable
  attempts: 17,         // R – editable
  intentCategory: 18,   // S – editable
  proofStatus: 19,      // T – editable
  proofType: 20,        // U – editable
  proofNote: 21,        // V – editable
  scheduledAt: 22,      // W – editable
  exceptionFlag: 23,    // X – formula
  exceptionType: 24,    // Y – editable
  finalReasonCode: 25,  // Z – editable
  faultCategory: 26,    // AA – editable
  controllableSla: 27,  // AB – formula
  scheduledWithin24h: 28, // AC – formula
  notes: 29,            // AD – editable
};

/* Total columns in Master Tracker */
const MT_TOTAL_COLS = 30;

/* ─── Date helpers ─── */

function parseSheetDate(val) {
  if (!val) return null;
  // "19-05-2026 03:20" → Date
  const m = val.match(/^(\d{2})-(\d{2})-(\d{4})\s+(\d{2}):(\d{2})$/);
  if (m) return new Date(+m[3], m[2] - 1, +m[1], +m[4], +m[5]);
  const d = new Date(val);
  return isNaN(d.getTime()) ? null : d;
}

function fmtDate(date) {
  if (!date) return '';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '';
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  const hh = String(d.getHours()).padStart(2, '0');
  const mi = String(d.getMinutes()).padStart(2, '0');
  return `${dd}-${mm}-${yyyy} ${hh}:${mi}`;
}

function colLetter(idx) {
  if (idx < 26) return String.fromCharCode(65 + idx);
  return String.fromCharCode(64 + Math.floor(idx / 26)) + String.fromCharCode(65 + (idx % 26));
}

/* ─── Row → Case object ─── */

function rowToCase(row, arrayIndex) {
  const g = (col) => (row[col] ?? '').toString().trim();
  const reqId = parseInt(g(MT.requestId)) || (arrayIndex + 1);

  return {
    _id: `sheet-${reqId}`,
    _sheetRow: arrayIndex + 2,   // 1-indexed header row = 1
    requestId: reqId,
    caseId: g(MT.caseId),
    company: g(MT.company),
    interviewer: g(MT.interviewer),
    interviewerEmail: g(MT.interviewerEmail),
    candidate: g(MT.candidate),
    candidateEmail: g(MT.candidateEmail),
    candidatePhone: g(MT.candidatePhone),
    schedulingMethod: g(MT.schedulingMethod),
    round: g(MT.round),
    calendlyLink: g(MT.schedulingMethod),
    addedOn: parseSheetDate(g(MT.addedOn)) || new Date(),
    owner: g(MT.owner) || 'Unassigned',
    currentStatus: g(MT.currentStatus) || 'New',
    intentCategory: g(MT.intentCategory) || 'Unknown',
    proofStatus: g(MT.proofStatus) || 'Not Required Yet',
    proofType: g(MT.proofType) || 'Not Available',
    proofNote: g(MT.proofNote),
    scheduledAt: parseSheetDate(g(MT.scheduledAt)),
    exceptionFlag: g(MT.exceptionFlag).toLowerCase() === 'yes',
    exceptionType: g(MT.exceptionType),
    finalReasonCode: g(MT.finalReasonCode),
    faultCategory: g(MT.faultCategory),
    notes: g(MT.notes),
    attempts: parseInt(g(MT.attempts)) || 0,
    lastActionAt: parseSheetDate(g(MT.nextActionTime)),
    auditTrail: [],
    createdAt: parseSheetDate(g(MT.addedOn)) || new Date(),
    updatedAt: new Date(),
  };
}

/* ─── In-memory cache (avoids hammering the API on every request) ─── */

let _cache = null;
let _cacheExp = 0;
const CACHE_TTL_MS = 10_000; // 10 seconds

function invalidateCache() {
  _cache = null;
  _cacheExp = 0;
}

/* ─── Filter helper (mirrors memoryStore logic) ─── */

function filterCases(cases, query = {}) {
  let result = [...cases];
  if (query.owner) result = result.filter(c => c.owner === query.owner);
  if (query.exception === 'true') result = result.filter(c => c.exceptionFlag);
  if (query.status) result = result.filter(c => c.currentStatus === query.status);
  if (query.search) {
    const s = query.search.toLowerCase();
    result = result.filter(c =>
      c.company.toLowerCase().includes(s) ||
      c.candidate.toLowerCase().includes(s) ||
      c.round.toLowerCase().includes(s)
    );
  }
  return result;
}

/* ─── Exported store (same interface as memoryStore) ─── */

export const googleSheetsStore = {

  /* ── LIST ── */
  async list(query = {}) {
    if (_cache && Date.now() < _cacheExp) return filterCases(_cache, query);

    const sheets = await getSheetsClient();
    const res = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID(),
      range: `'${SHEET_MASTER}'!A2:AD`,
      valueRenderOption: 'FORMATTED_VALUE',
    });

    const rows = res.data.values || [];
    _cache = rows
      .map((row, idx) => rowToCase(row, idx))
      .filter(c => c.candidate || c.company);
    _cacheExp = Date.now() + CACHE_TTL_MS;

    return filterCases(_cache, query);
  },

  /* ── GET ── */
  async get(id) {
    const cases = await this.list({});
    return cases.find(c => c._id === id) || null;
  },

  /* ── CREATE ── */
  async create(payload) {
    const sheets = await getSheetsClient();
    const addedOn = payload.addedOn ? new Date(payload.addedOn) : new Date();

    // 1. Append to Input Requests (preserves company intake format)
    await sheets.spreadsheets.values.append({
      spreadsheetId: SPREADSHEET_ID(),
      range: `'${SHEET_INPUT}'!A:I`,
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[
          payload.company || '',
          payload.interviewer || '',
          payload.interviewerEmail || '',
          payload.candidate || '',
          payload.candidateEmail || '',
          payload.candidatePhone || '',
          payload.schedulingMethod || '',
          payload.round || '',
          fmtDate(addedOn),
        ]],
      },
    });

    // 2. Determine next request ID
    const allCases = await this.list({});
    const nextId = allCases.length > 0
      ? Math.max(...allCases.map(c => c.requestId)) + 1
      : 1;

    const owner = nextId % 2 === 1 ? 'Ram' : 'Shyam';
    const dateStr = fmtDate(addedOn).replace(/[- :]/g, '').slice(0, 8);
    const caseIdStr = `SCH-${dateStr}-${String(nextId).padStart(4, '0')}`;
    const slaDeadline = new Date(addedOn.getTime() + 24 * 3600 * 1000);

    // 3. Append to Master Tracker with actual values (not formulas)
    const masterRow = new Array(MT_TOTAL_COLS).fill('');
    masterRow[MT.caseId] = caseIdStr;
    masterRow[MT.requestId] = nextId;
    masterRow[MT.company] = payload.company || '';
    masterRow[MT.interviewer] = payload.interviewer || '';
    masterRow[MT.interviewerEmail] = payload.interviewerEmail || '';
    masterRow[MT.candidate] = payload.candidate || '';
    masterRow[MT.candidateEmail] = payload.candidateEmail || '';
    masterRow[MT.candidatePhone] = payload.candidatePhone || '';
    masterRow[MT.schedulingMethod] = payload.schedulingMethod || '';
    masterRow[MT.round] = payload.round || '';
    masterRow[MT.addedOn] = fmtDate(addedOn);
    masterRow[MT.slaDeadline] = fmtDate(slaDeadline);
    masterRow[MT.owner] = owner;
    masterRow[MT.slaRisk] = 'Green';
    masterRow[MT.currentStatus] = 'New';
    masterRow[MT.nextBestAction] = 'Validate and send Email + WhatsApp';
    masterRow[MT.nextActionTime] = fmtDate(new Date());
    masterRow[MT.attempts] = 0;
    masterRow[MT.intentCategory] = 'Unknown';
    masterRow[MT.proofStatus] = 'Not Required Yet';
    masterRow[MT.proofType] = 'Not Available';
    masterRow[MT.exceptionFlag] = 'No';
    masterRow[MT.controllableSla] = 'Yes';
    masterRow[MT.scheduledWithin24h] = 'No';

    await sheets.spreadsheets.values.append({
      spreadsheetId: SPREADSHEET_ID(),
      range: `'${SHEET_MASTER}'!A:AD`,
      valueInputOption: 'USER_ENTERED',
      requestBody: { values: [masterRow] },
    });

    invalidateCache();

    return {
      _id: `sheet-${nextId}`,
      requestId: nextId,
      caseId: caseIdStr,
      company: payload.company,
      interviewer: payload.interviewer,
      interviewerEmail: payload.interviewerEmail,
      candidate: payload.candidate,
      candidateEmail: payload.candidateEmail,
      candidatePhone: payload.candidatePhone,
      schedulingMethod: payload.schedulingMethod,
      calendlyLink: payload.schedulingMethod,
      round: payload.round,
      addedOn,
      owner,
      currentStatus: 'New',
      intentCategory: 'Unknown',
      proofStatus: 'Not Required Yet',
      proofType: 'Not Available',
      attempts: 0,
      exceptionFlag: false,
      auditTrail: [],
      createdAt: addedOn,
      updatedAt: new Date(),
    };
  },

  /* ── UPDATE ── */
  async update(id, patch) {
    const existing = await this.get(id);
    if (!existing) return null;

    const sheets = await getSheetsClient();
    const row = existing._sheetRow;

    // Map case fields → sheet columns
    const fieldMap = {
      currentStatus: MT.currentStatus,
      nextActionTime: MT.nextActionTime,
      attempts: MT.attempts,
      intentCategory: MT.intentCategory,
      proofStatus: MT.proofStatus,
      proofType: MT.proofType,
      proofNote: MT.proofNote,
      scheduledAt: MT.scheduledAt,
      exceptionFlag: MT.exceptionFlag,
      exceptionType: MT.exceptionType,
      finalReasonCode: MT.finalReasonCode,
      faultCategory: MT.faultCategory,
      notes: MT.notes,
      owner: MT.owner,
      slaRisk: MT.slaRisk,
      nextBestAction: MT.nextBestAction,
    };

    const batchData = [];

    for (const [field, col] of Object.entries(fieldMap)) {
      if (patch[field] === undefined) continue;

      let value = patch[field];
      // Boolean → Yes/No for sheet display
      if (field === 'exceptionFlag') value = value ? 'Yes' : 'No';
      // Dates → formatted string
      if (value instanceof Date) value = fmtDate(value);
      if (field === 'scheduledAt' && value && !(value instanceof Date)) {
        value = fmtDate(new Date(value));
      }

      const letter = colLetter(col);
      batchData.push({
        range: `'${SHEET_MASTER}'!${letter}${row}`,
        values: [[value]],
      });
    }

    // Also update computed columns when relevant data changes
    if (patch.scheduledAt && existing.addedOn) {
      const diffH = (new Date(patch.scheduledAt).getTime() - new Date(existing.addedOn).getTime()) / 3600000;
      batchData.push({
        range: `'${SHEET_MASTER}'!${colLetter(MT.scheduledWithin24h)}${row}`,
        values: [[diffH <= 24 ? 'Yes' : 'No']],
      });
    }

    if (patch.finalReasonCode !== undefined) {
      const uncontrollable = new Set([
        'Calendly Link Broken', 'Calendly No Slots', 'Wrong Contact Details',
        'Duplicate Request', 'Candidate Deferred - Genuine Reason',
        'Candidate No Longer Interested', 'Company Delayed Response',
      ]);
      batchData.push({
        range: `'${SHEET_MASTER}'!${colLetter(MT.controllableSla)}${row}`,
        values: [[uncontrollable.has(patch.finalReasonCode) ? 'No' : 'Yes']],
      });
    }

    if (batchData.length > 0) {
      await sheets.spreadsheets.values.batchUpdate({
        spreadsheetId: SPREADSHEET_ID(),
        requestBody: { valueInputOption: 'USER_ENTERED', data: batchData },
      });
    }

    invalidateCache();

    // Return merged object
    const merged = { ...existing };
    for (const [k, v] of Object.entries(patch)) {
      merged[k] = v;
    }
    merged.updatedAt = new Date();
    return merged;
  },
};
