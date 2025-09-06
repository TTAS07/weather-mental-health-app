import { Client } from '@microsoft/microsoft-graph-client';
import { authConfig } from '../config/authConfig';

/**
 * Creates an authenticated Microsoft Graph client
 * @param {Object} instance - MSAL instance for authentication
 * @returns {Object} - Authenticated Graph client
 */

export async function getAuthenticatedClient(instance) {
  // Check if there's an active account
  let account = instance.getActiveAccount();
  
  // If no active account, try to get the first account from the list
  if (!account && instance.getAllAccounts().length > 0) {
    account = instance.getAllAccounts()[0];
    // Set this account as active for future requests
    instance.setActiveAccount(account);
  }
  
  // If still no account, throw an error - user needs to sign in
  if (!account) {
    throw new Error('No active account! Please sign in.');
  }

  try {
    // Attempt to acquire an access token silently (from cache if possible)
    const token = await instance.acquireTokenSilent({
      ...authConfig.request,  // Use scopes from auth config
      account: account        // Use the active account
    });

    // Initialize and return a Graph client with the token
    return Client.init({
      authProvider: (done) => {
        done(null, token.accessToken);  // Provide the access token to the client
      }
    });
  } catch (error) {
    console.error("Token acquisition failed:", error);
    throw new Error('Failed to acquire token. Please sign in again.');
  }
}

/**
 * Fetches calendar events for the current user
 * @param {Object} instance - MSAL instance for authentication
 * @returns {Array} - List of calendar events
 */
export async function getEvents(instance) {
  try {
    // Check if user is logged in first
    if (!instance.getAllAccounts().length) {
      console.log("No accounts found - user needs to login");
      return [];  // Return empty array if not logged in
    }
    
    // Get authenticated Graph client
    const client = await getAuthenticatedClient(instance);
    
    // Set up date range for calendar query
    const now = new Date();
    const twoWeeksLater = new Date();
    twoWeeksLater.setDate(now.getDate() + 14);  // Get events for next 2 weeks

    // Query the Microsoft Graph API for calendar events
    const response = await client
      .api('/me/calendarview')// Calendar view endpoint
      .query({
        startDateTime: now.toISOString(),// Start from current time
        endDateTime: twoWeeksLater.toISOString() // End 2 weeks from now
      })
      .select('subject,start,end,categories,location,bodyPreview')  // Select fields to return
      .orderBy('start/dateTime')// Order by start time
      .top(50)// Limit to 50 events
      .get();

    // Return the events array
    return response.value;
  } catch (error) {
    console.error('Error getting events:', error);
    return [];  // Return empty array on error
  }
}