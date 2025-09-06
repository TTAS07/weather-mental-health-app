export const msalConfig = {
  auth: {
    clientId: '719e7a63-b062-485a-8611-dacab3a9f35e', // Replace with your client ID
    authority: 'https://login.microsoftonline.com/common',
    redirectUri: window.location.origin, // Make sure this matches your Azure AD registration
  },
  cache: {
    cacheLocation: 'sessionStorage',
    storeAuthStateInCookie: false,
  }
};

export const authConfig = {
  request: {
    scopes: [
      'User.Read',
      'Calendars.Read'
    ]
  }
};