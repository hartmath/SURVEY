# 🚀 Quick Start - Google Sheets Integration

## What You Need to Do

Follow these steps to connect your survey to Google Sheets:

### ⚡ Quick Setup (5 minutes)

1. **Create Google Sheet**
   - Go to [sheets.google.com](https://sheets.google.com)
   - Create new spreadsheet
   - Copy the Sheet ID from URL

2. **Deploy Apps Script**
   - In sheet: Extensions → Apps Script
   - Copy code from `google-apps-script.js`
   - Replace `YOUR_SHEET_ID_HERE` with your Sheet ID
   - Deploy → New deployment → Web app
   - Copy the Web App URL

3. **Update Survey Code**
   - Open `script.js`
   - Replace `YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` with Web App URL
   - Save

4. **Test It!**
   - Open `index.html`
   - Fill out survey
   - Check Google Sheet for responses

---

## 📁 Files Overview

- **`google-apps-script.js`** - Copy this to Google Apps Script
- **`script.js`** - Already updated, just add your Web App URL
- **`GOOGLE_SHEETS_SETUP.md`** - Detailed instructions

---

## ✅ What Works Now

- ✅ Survey responses saved to Google Sheets
- ✅ Newsletter subscriptions saved to Google Sheets
- ✅ Automatic sheet creation with headers
- ✅ Real-time data sync
- ✅ Offline fallback (saves locally)
- ✅ Error handling and retry logic

---

## 🆘 Need Help?

See **`GOOGLE_SHEETS_SETUP.md`** for:
- Step-by-step instructions with screenshots descriptions
- Troubleshooting guide
- Security notes
- Deployment instructions

---

**Estimated Setup Time:** 5-10 minutes

