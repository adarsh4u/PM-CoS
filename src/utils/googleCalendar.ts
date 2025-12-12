
// Types for Google Identity Services and GAPI
// We need to declare these since we are loading them via script headers or dynamically
declare global {
  interface Window {
    google: any;
    gapi: any;
  }
}

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || ''; 
const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY || ''; // Optional if using just OAuth for some things, but usually needed for discovery. 
// Actually for Calendar API with OAuth, Client ID is key. API Key is sometimes needed for quota.
// Let's assume just Client ID and OAuth token for now.

const DISCOVERY_DOC = 'https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest';
const SCOPES = 'https://www.googleapis.com/auth/calendar.events.readonly'; 
// Use readonly for now as per "Connect App" usually implying reading. 
// If we need to write (schedule), we might need 'https://www.googleapis.com/auth/calendar.events'.
// The plan said "Implement Google Calendar Auth/Integration". The mock had "fixSchedule" which implies writing? 
// The mock said "Removed 2 conflicting events", so yes, likely write access. 
// But "Connect" usually starts with Read. The user prompt was generic. 
// Let's ask for 'https://www.googleapis.com/auth/calendar.events' to be safe for "fixing" schedules.

export interface GoogleEvent {
  id: string;
  summary: string;
  description?: string;
  start: { dateTime?: string; date?: string };
  end: { dateTime?: string; date?: string };
}

let tokenClient: any;
let gapiInited = false;
let gisInited = false;

export const initGoogleClient = (onInitComplete: () => void) => {
  // Load GAPI
  const script1 = document.createElement('script');
  script1.src = 'https://apis.google.com/js/api.js';
  script1.async = true;
  script1.defer = true;
  script1.onload = () => {
    window.gapi.load('client', async () => {
      await window.gapi.client.init({
        // apiKey: API_KEY, // Optional for some authenticated calls?
        discoveryDocs: [DISCOVERY_DOC],
      });
      gapiInited = true;
      if (gisInited) onInitComplete();
    });
  };
  document.body.appendChild(script1);

  // Load GIS
  const script2 = document.createElement('script');
  script2.src = 'https://accounts.google.com/gsi/client';
  script2.async = true;
  script2.defer = true;
  script2.onload = () => {
    tokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: CLIENT_ID,
      scope: SCOPES,
      callback: '', // defined at request time
    });
    gisInited = true;
    if (gapiInited) onInitComplete();
  };
  document.body.appendChild(script2);
};

export const loginToGoogle = (): Promise<string> => {
  return new Promise((resolve, reject) => {
    if (!tokenClient) {
      reject(new Error('Google Client not initialized'));
      return;
    }

    tokenClient.callback = async (resp: any) => {
      if (resp.error !== undefined) {
        reject(resp);
      }
      resolve(resp.access_token);
    };

    if (window.gapi.client.getToken() === null) {
      // Prompt the user to select a Google Account and ask for consent to share their data
      // when establishing a new session.
      tokenClient.requestAccessToken({ prompt: 'consent' });
    } else {
      // Skip display of account chooser and consent dialog for an existing session.
      tokenClient.requestAccessToken({ prompt: '' });
    }
  });
};

export const fetchUpcomingEvents = async (): Promise<GoogleEvent[]> => {
  try {
    const response = await window.gapi.client.calendar.events.list({
      'calendarId': 'primary',
      'timeMin': (new Date()).toISOString(),
      'showDeleted': false,
      'singleEvents': true,
      'maxResults': 20,
      'orderBy': 'startTime',
    });
    return response.result.items;
  } catch (error) {
    console.error('Error fetching events', error);
    throw error;
  }
};
