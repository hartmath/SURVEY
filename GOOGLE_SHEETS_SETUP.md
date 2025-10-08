# Google Sheets Integration Setup Guide

This guide will help you connect your WV Adventure Rides survey to Google Sheets so all submissions are automatically saved.

## 📋 Overview

When complete, your survey will:
- Save survey responses to a "Survey Responses" sheet
- Save newsletter subscriptions to a "Newsletter" sheet
- Work in real-time with automatic data sync
- Continue saving locally if offline

---

## 🚀 Step-by-Step Setup

### Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a **New Blank Spreadsheet**
3. Name it: **"WV Adventure Rides - Survey Data"** (or any name you prefer)
4. **Copy the Sheet ID** from the URL:
   ```
   https://docs.google.com/spreadsheets/d/SHEET_ID_HERE/edit
   ```
   Example: If your URL is `https://docs.google.com/spreadsheets/d/1a2b3c4d5e6f/edit`
   Your Sheet ID is: `1a2b3c4d5e6f`

### Step 2: Set Up Google Apps Script

1. In your Google Sheet, click **Extensions** → **Apps Script**
2. Delete any default code in the editor
3. Open the file `google-apps-script.js` from this project
4. **Copy ALL the code** from that file
5. **Paste it** into the Apps Script editor
6. Find this line near the top:
   ```javascript
   const SHEET_ID = 'YOUR_SHEET_ID_HERE';
   ```
7. **Replace** `'YOUR_SHEET_ID_HERE'` with your actual Sheet ID from Step 1
   ```javascript
   const SHEET_ID = '1a2b3c4d5e6f'; // Your actual ID
   ```

### Step 3: Deploy as Web App

1. In the Apps Script editor, click the **Save** icon (💾)
2. Click **Deploy** → **New deployment**
3. Click the ⚙️ gear icon next to "Select type"
4. Choose **Web app**
5. Configure settings:
   - **Description**: `Survey & Newsletter Submission`
   - **Execute as**: **Me** (your email)
   - **Who has access**: **Anyone**
6. Click **Deploy**
7. You may need to **Authorize** the script:
   - Click "Authorize access"
   - Choose your Google account
   - Click "Advanced" → "Go to [Project Name] (unsafe)"
   - Click "Allow"
8. **Copy the Web App URL** that appears (it looks like):
   ```
   https://script.google.com/macros/s/AKfycby.../exec
   ```

### Step 4: Update Your Survey Code

1. Open `script.js` in this project
2. Find this line at the top:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE';
   ```
3. **Replace** with your Web App URL from Step 3:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby.../exec';
   ```
4. **Save** the file

### Step 5: Test the Integration (Optional)

Before deploying, you can test the Google Apps Script:

1. Go back to your Apps Script editor
2. Select the function: `testSetup` from the dropdown (top toolbar)
3. Click **Run** (▶️ icon)
4. Check your Google Sheet - you should see:
   - A "Survey Responses" tab with test data
   - A "Newsletter" tab with test data
5. Delete the test rows if desired

---

## ✅ Verification

After setup, test your survey:

1. Open `index.html` in a browser
2. Complete the survey questions
3. Subscribe to the newsletter
4. Check your Google Sheet - you should see:
   - **Survey Responses** tab with all 7 survey answers
   - **Newsletter** tab with the subscription info

---

## 📊 Google Sheet Structure

### Survey Responses Sheet
| Timestamp | Ride State | Trail Preference | Bike Type | Rescue Value | Events Interest | Venue Interest | Development Interest | Submitted At |
|-----------|------------|------------------|-----------|--------------|-----------------|----------------|---------------------|--------------|
| Auto      | User data  | User data        | User data | User data    | User data       | User data      | User data           | ISO date     |

### Newsletter Sheet
| Timestamp | First Name | Last Name | Email | State | Submitted At |
|-----------|------------|-----------|-------|-------|--------------|
| Auto      | User data  | User data | Email | State | ISO date     |

---

## 🔧 Troubleshooting

### Issue: Data not appearing in Google Sheets
- **Check** that the Web App URL is correct in `script.js`
- **Verify** the Sheet ID is correct in `google-apps-script.js`
- **Re-deploy** the Apps Script if you made changes
- **Check** browser console (F12) for error messages

### Issue: "Authorization required" error
- Go back to Apps Script
- Click Deploy → Manage deployments
- Click Edit (pencil icon)
- Re-authorize the app

### Issue: CORS errors in browser console
- This is **normal** when using `mode: 'no-cors'`
- The data is still being sent successfully
- Google Apps Script doesn't allow CORS for security

### Issue: Need to redeploy after changes
1. Go to Apps Script editor
2. Click **Deploy** → **Manage deployments**
3. Click the **Edit** icon (✏️) on your deployment
4. Under "Version", select **New version**
5. Click **Deploy**

---

## 🔒 Security Notes

- The Web App is accessible by **anyone** with the URL
- Consider adding rate limiting if needed
- Survey responses are stored in **your** Google account
- Only you can access the Sheet (unless you share it)

---

## 📱 Deployment to Production

Once everything is working locally:

1. **Commit your changes** to Git:
   ```bash
   git add script.js
   git commit -m "Add Google Sheets integration"
   git push
   ```

2. If using **Vercel** (or similar):
   - The site will auto-deploy with the new changes
   - Test the live site to ensure it works

3. **Monitor your Google Sheet** for incoming responses!

---

## 🎉 You're Done!

Your survey is now connected to Google Sheets. Every submission will automatically appear in your spreadsheet in real-time!

For questions or issues, check the browser console for error messages.

