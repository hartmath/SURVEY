// WV Adventure Rides - Google Apps Script for Survey & Newsletter
// 
// SETUP INSTRUCTIONS:
// 1. Create a new Google Sheet with two tabs: "Survey Responses" and "Newsletter"
// 2. Open Extensions > Apps Script
// 3. Copy this entire code into the script editor
// 4. Replace 'YOUR_SHEET_ID_HERE' with your actual Google Sheet ID (from the URL)
// 5. Click Deploy > New Deployment > Select type: Web App
//    - Description: Survey & Newsletter Submission
//    - Execute as: Me
//    - Who has access: Anyone
// 6. Click Deploy and authorize the app
// 7. Copy the Web App URL and update it in script.js (replace SCRIPT_URL variable)

const SHEET_ID = '1lZN8Z1OwlZPKSf4WHbsN3MCg7-r4xfWM0TtmSL0alfc'; // Replace with your Google Sheet ID

function doPost(e) {
  try {
    Logger.log('Received POST request');
    Logger.log('Raw data: ' + e.postData.contents);
    
    const data = JSON.parse(e.postData.contents);
    Logger.log('Parsed data: ' + JSON.stringify(data));
    
    const endpoint = data.endpoint; // 'survey' or 'newsletter'
    Logger.log('Endpoint: ' + endpoint);
    
    const ss = SpreadsheetApp.openById(SHEET_ID);
    Logger.log('Sheet opened: ' + ss.getName());
    
    if (endpoint === 'survey') {
      Logger.log('Saving survey response...');
      saveSurveyResponse(ss, data);
      Logger.log('Survey saved!');
    } else if (endpoint === 'newsletter') {
      Logger.log('Saving newsletter subscription...');
      saveNewsletterSubscription(ss, data);
      Logger.log('Newsletter saved!');
    } else {
      Logger.log('ERROR: Unknown endpoint: ' + endpoint);
    }
    
    return ContentService.createTextOutput(JSON.stringify({ 
      success: true, 
      message: 'Data saved successfully' 
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    Logger.log('ERROR in doPost: ' + error.toString());
    Logger.log('Stack: ' + error.stack);
    return ContentService.createTextOutput(JSON.stringify({ 
      success: false, 
      error: error.toString() 
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function saveSurveyResponse(ss, data) {
  let sheet = ss.getSheetByName('Survey Responses');
  
  // Create sheet if it doesn't exist
  if (!sheet) {
    sheet = ss.insertSheet('Survey Responses');
    // Add headers
    sheet.getRange(1, 1, 1, 9).setValues([[
      'Timestamp',
      'Ride State',
      'Trail Preference',
      'Bike Type',
      'Rescue Value',
      'Events Interest',
      'Venue Interest',
      'Development Interest',
      'Submitted At'
    ]]);
    sheet.getRange(1, 1, 1, 9).setFontWeight('bold').setBackground('#4285f4').setFontColor('#ffffff');
  }
  
  // Add new row
  sheet.appendRow([
    new Date(),
    data.ride_state || '',
    data.trail_preference || '',
    data.bike_type || '',
    data.rescue_value || '',
    data.events_interest || '',
    data.venue_interest || '',
    data.development_interest || '',
    data.submitted_at || ''
  ]);
}

function saveNewsletterSubscription(ss, data) {
  let sheet = ss.getSheetByName('Newsletter');
  
  // Create sheet if it doesn't exist
  if (!sheet) {
    sheet = ss.insertSheet('Newsletter');
    // Add headers
    sheet.getRange(1, 1, 1, 6).setValues([[
      'Timestamp',
      'First Name',
      'Last Name',
      'Email',
      'State',
      'Submitted At'
    ]]);
    sheet.getRange(1, 1, 1, 6).setFontWeight('bold').setBackground('#34a853').setFontColor('#ffffff');
  }
  
  // Add new row
  sheet.appendRow([
    new Date(),
    data.first_name || '',
    data.last_name || '',
    data.email || '',
    data.state || '',
    data.submitted_at || ''
  ]);
}

// Test function - you can run this to verify setup
function testSetup() {
  try {
    Logger.log('Starting test...');
    Logger.log('Sheet ID: ' + SHEET_ID);
    
    const ss = SpreadsheetApp.openById(SHEET_ID);
    Logger.log('Sheet found: ' + ss.getName());
    Logger.log('Sheet URL: ' + ss.getUrl());
    
    // Test survey save
    Logger.log('Testing survey save...');
    saveSurveyResponse(ss, {
      ride_state: 'West Virginia',
      trail_preference: 'Mostly dirt trails',
      bike_type: 'Adventure',
      rescue_value: 'Yes, absolutely',
      events_interest: 'Yes, definitely',
      venue_interest: 'Yes, very much',
      development_interest: 'Yes - I would love to help',
      submitted_at: new Date().toISOString()
    });
    Logger.log('Survey data saved!');
    
    // Test newsletter save
    Logger.log('Testing newsletter save...');
    saveNewsletterSubscription(ss, {
      first_name: 'Test',
      last_name: 'User',
      email: 'test@example.com',
      state: 'WV',
      submitted_at: new Date().toISOString()
    });
    Logger.log('Newsletter data saved!');
    
    Logger.log('Test completed successfully!');
    Logger.log('Check your sheet at: ' + ss.getUrl());
  } catch (error) {
    Logger.log('ERROR: ' + error.toString());
  }
}

// Quick test to verify sheet connection
function quickTest() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  const sheet = ss.insertSheet('TEST_TAB');
  sheet.getRange('A1').setValue('IT WORKS!');
  Browser.msgBox('Done! Check your sheet for a new tab called TEST_TAB');
}
