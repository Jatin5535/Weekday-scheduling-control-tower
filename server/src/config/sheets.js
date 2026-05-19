import { google } from 'googleapis';

let sheetsClient = null;

/**
 * Initialize and return a cached Google Sheets API client.
 * Supports two auth methods:
 *   1. Service-account JSON key file  (GOOGLE_SERVICE_ACCOUNT_KEY_FILE)
 *   2. Inline credentials              (GOOGLE_CLIENT_EMAIL + GOOGLE_PRIVATE_KEY)
 */
export async function getSheetsClient() {
  if (sheetsClient) return sheetsClient;

  let auth;

  if (process.env.GOOGLE_SERVICE_ACCOUNT_KEY_FILE) {
    auth = new google.auth.GoogleAuth({
      keyFile: process.env.GOOGLE_SERVICE_ACCOUNT_KEY_FILE,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });
  } else if (process.env.GOOGLE_CLIENT_EMAIL && process.env.GOOGLE_PRIVATE_KEY) {
    auth = new google.auth.JWT(
      process.env.GOOGLE_CLIENT_EMAIL,
      null,
      process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
      ['https://www.googleapis.com/auth/spreadsheets']
    );
  } else {
    // Fallback to Application Default Credentials (for App Engine / Cloud Run)
    auth = new google.auth.GoogleAuth({
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });
  }

  sheetsClient = google.sheets({ version: 'v4', auth });
  return sheetsClient;
}

/**
 * Quick connectivity check — tries to read sheet metadata.
 */
export async function connectSheets() {
  const sheetId = process.env.GOOGLE_SHEET_ID;
  if (!sheetId) {
    console.log('GOOGLE_SHEET_ID not set. Sheets integration disabled.');
    return false;
  }

  try {
    const client = await getSheetsClient();
    if (!client) {
      console.log('Google Sheets credentials not configured. Sheets integration disabled.');
      return false;
    }

    const meta = await client.spreadsheets.get({
      spreadsheetId: sheetId,
      fields: 'properties.title,sheets.properties.title',
    });

    const sheetNames = meta.data.sheets.map(s => s.properties.title);
    console.log(`✓ Google Sheets connected: "${meta.data.properties.title}"`);
    console.log(`  Sheets: ${sheetNames.join(', ')}`);
    return true;
  } catch (error) {
    console.warn('Google Sheets connection failed:', error.message);
    return false;
  }
}
