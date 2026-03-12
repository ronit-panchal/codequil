// Helper to send lead data to Google Sheets via Apps Script
// 1. Create a Google Sheet
// 2. Tools → Script editor (Apps Script)
// 3. Use the sample code from the README / instructions
// 4. Deploy as Web App and copy the "Current web app URL"
// 5. Replace the URL below with your own

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx1T_qnaVnuE4hnrYx47xDd3QbOEOh2KZzaB7wPe7b2s7hqovlc-W92tHiJsSG_FW8/exec"; // TODO: replace with your deployed Apps Script URL

export type LeadPayload = {
  name: string;
  phone: string;
  source: "contact" | "popup";
};

export async function submitLeadToGoogleSheet(payload: LeadPayload): Promise<void> {
  if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL.includes("1Qwq37U6xXY5Yi_Hooyx6gtEN_fnYdBettDt5_HM7tUGjRG76lXX48SPp")) {
    console.warn("Google Script URL is not configured. Please update GOOGLE_SCRIPT_URL in src/lib/googleSheets.ts");
    return;
  }

  const response = await fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors", // Apps Script usually needs this from the browser
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  // With mode: "no-cors", we can't reliably read response status/body.
  // Assume success if no network error was thrown.
  return;
}

