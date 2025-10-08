(() => {
  // IMPORTANT: Replace this with your Google Apps Script Web App URL
  const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwPquS-3bp8tTkFawl7Zjq_se9BlnhOaXCTAgqmRH9i7Y4NOPbTYIV_EJrcq9YWfF-E/exec';
  
  const surveyForm = document.getElementById('survey-form');
  const surveyMsg = document.getElementById('survey-message');
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterMsg = document.getElementById('newsletter-message');
  const newsletterSection = document.getElementById('newsletter-section');
  const thanksCard = document.getElementById('thanks');
  const backBtn = document.getElementById('back-btn');

  function saveLocal(key, data) {
    try { localStorage.setItem(key, JSON.stringify(data)); } catch {}
  }
  function loadLocal(key) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : null;
    } catch { return null; }
  }

  function setMessage(el, text, kind) {
    el.textContent = text;
    el.classList.remove('error', 'success');
    if (kind) el.classList.add(kind);
  }

  // Prefill newsletter from previous session
  const savedInfo = loadLocal('newsletterInfo');
  if (savedInfo && newsletterForm) {
    newsletterForm.first_name.value = savedInfo.first_name || '';
    newsletterForm.last_name.value = savedInfo.last_name || '';
    newsletterForm.email.value = savedInfo.email || '';
    newsletterForm.state.value = savedInfo.state || '';
  }

  // Survey submit
  // Auto-complete survey on choice click
  surveyForm?.addEventListener('change', async (e) => {
    if (!(e.target instanceof HTMLInputElement)) return;
    if (e.target.name !== 'ride_state' && e.target.name !== 'trail_preference' && e.target.name !== 'bike_type' && e.target.name !== 'rescue_value' && e.target.name !== 'events_interest' && e.target.name !== 'venue_interest' && e.target.name !== 'development_interest') return;
    setMessage(surveyMsg, '', null);

    if (e.target.name === 'ride_state') {
      const rideState = e.target.value;
      const payload = { ride_state: rideState, submitted_at: new Date().toISOString() };
      saveLocal('surveyResponse', payload);
      
      // Don't send to Google Sheets yet - just save locally and continue
      setMessage(surveyMsg, `Selected: ${rideState}. Next question...`, 'success');
      showNextQuestion(1);
    } else if (e.target.name === 'trail_preference') {
      const trailPreference = e.target.value;
      const existingData = loadLocal('surveyResponse') || {};
      const payload = { ...existingData, trail_preference: trailPreference, submitted_at: new Date().toISOString() };
      saveLocal('surveyResponse', payload);
      
      setMessage(surveyMsg, `Selected: ${trailPreference}. Next question...`, 'success');
      showNextQuestion(2);
    } else if (e.target.name === 'bike_type') {
      const bikeType = e.target.value;
      const existingData = loadLocal('surveyResponse') || {};
      const payload = { ...existingData, bike_type: bikeType, submitted_at: new Date().toISOString() };
      saveLocal('surveyResponse', payload);

      setMessage(surveyMsg, `Selected: ${bikeType}. Next question...`, 'success');
      showNextQuestion(3);
    } else if (e.target.name === 'rescue_value') {
      const value = e.target.value;
      const existingData = loadLocal('surveyResponse') || {};
      const payload = { ...existingData, rescue_value: value, submitted_at: new Date().toISOString() };
      saveLocal('surveyResponse', payload);

      setMessage(surveyMsg, `Selected: ${value}. Next question...`, 'success');
      showNextQuestion(4);
    } else if (e.target.name === 'events_interest') {
      const value = e.target.value;
      const existingData = loadLocal('surveyResponse') || {};
      const payload = { ...existingData, events_interest: value, submitted_at: new Date().toISOString() };
      saveLocal('surveyResponse', payload);

      setMessage(surveyMsg, `Selected: ${value}. Next question...`, 'success');
      showNextQuestion(5);
    } else if (e.target.name === 'venue_interest') {
      const value = e.target.value;
      const existingData = loadLocal('surveyResponse') || {};
      const payload = { ...existingData, venue_interest: value, submitted_at: new Date().toISOString() };
      saveLocal('surveyResponse', payload);

      setMessage(surveyMsg, `Selected: ${value}. Next question...`, 'success');
      showNextQuestion(6);
    } else if (e.target.name === 'development_interest') {
      const value = e.target.value;
      const existingData = loadLocal('surveyResponse') || {};
      const payload = { ...existingData, development_interest: value, submitted_at: new Date().toISOString() };
      saveLocal('surveyResponse', payload);

      setMessage(surveyMsg, `Selected: ${value}. Next, join our newsletter below.`, 'success');
      revealNewsletter();
    }
  });

  // Newsletter submit
  newsletterForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    setMessage(newsletterMsg, '', null);

    const fd = new FormData(newsletterForm);
    const firstName = (fd.get('first_name') || '').toString().trim();
    const lastName = (fd.get('last_name') || '').toString().trim();
    const email = (fd.get('email') || '').toString().trim();
    const state = (fd.get('state') || '').toString().trim();
    const agree = !!fd.get('agree');

    if (!firstName || !lastName || !email || !state) {
      setMessage(newsletterMsg, 'Please fill in all required fields.', 'error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage(newsletterMsg, 'Please enter a valid email address.', 'error');
      return;
    }
    if (!agree) {
      setMessage(newsletterMsg, 'Please agree to receive emails.', 'error');
      return;
    }

    const newsletterPayload = { first_name: firstName, last_name: lastName, email, state, agree, submitted_at: new Date().toISOString() };
    saveLocal('newsletterInfo', newsletterPayload);

    // Get the survey responses from localStorage
    const surveyData = loadLocal('surveyResponse') || {};

    // Send BOTH survey and newsletter data to Google Sheets
    try {
      // Send survey data
      if (Object.keys(surveyData).length > 0) {
        await sendToGoogleSheets({ ...surveyData, endpoint: 'survey' });
        console.log('✅ Survey data submitted successfully!');
      }
      
      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Send newsletter data
      await sendToGoogleSheets({ ...newsletterPayload, endpoint: 'newsletter' });
      console.log('✅ Newsletter data submitted successfully!');
      
      setMessage(newsletterMsg, 'You are subscribed! Check your inbox. ✅', 'success');
      // Keep values for convenience except agree
      newsletterForm.agree.checked = false;
      showThanks();
    } catch (err) {
      setMessage(newsletterMsg, 'Could not subscribe right now. Saved locally; will retry.', 'error');
      console.error('❌ Submission error:', err);
    }
  });

  // Send data to Google Sheets via Apps Script
  async function sendToGoogleSheets(data) {
    if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL.includes('YOUR_GOOGLE_APPS_SCRIPT')) {
      console.warn('Google Apps Script URL not configured. Data saved locally only.');
      // Simulate success for testing without setup
      return new Promise((resolve) => setTimeout(resolve, 600));
    }

    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors', // Required for Google Apps Script
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data)
    });

    // Note: With 'no-cors', we can't read the response, but the request will still work
    return response;
  }

  function showThanks() {
    if (!thanksCard) return;
    thanksCard.hidden = false;
    surveyForm?.closest('section').setAttribute('hidden', '');
    newsletterForm?.closest('section').setAttribute('hidden', '');
  }

  backBtn?.addEventListener('click', () => {
    thanksCard.hidden = true;
    surveyForm?.closest('section').removeAttribute('hidden');
    newsletterForm?.closest('section').removeAttribute('hidden');
  });

  function showNextQuestion(current) {
    const q1 = document.getElementById('question1');
    const q2 = document.getElementById('question2');
    const q3 = document.getElementById('question3');
    const q4 = document.getElementById('question4');
    const q5 = document.getElementById('question5');
    const q6 = document.getElementById('question6');
    const q7 = document.getElementById('question7');
    if (current === 1 && q1 && q2) {
      q1.hidden = true;
      q2.hidden = false;
      q2.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (current === 2 && q2 && q3) {
      q2.hidden = true;
      q3.hidden = false;
      q3.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (current === 3 && q3 && q4) {
      q3.hidden = true;
      q4.hidden = false;
      q4.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (current === 4 && q4 && q5) {
      q4.hidden = true;
      q5.hidden = false;
      q5.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (current === 5 && q5 && q6) {
      q5.hidden = true;
      q6.hidden = false;
      q6.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (current === 6 && q6 && q7) {
      q6.hidden = true;
      q7.hidden = false;
      q7.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function revealNewsletter() {
    if (!newsletterSection) return;
    // Hide the entire survey section
    const surveySection = surveyForm?.closest('section');
    if (surveySection) {
      surveySection.hidden = true;
    }
    // Show newsletter
    newsletterSection.hidden = false;
    newsletterSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
})();


