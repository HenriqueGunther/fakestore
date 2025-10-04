import React from 'react';

import { AuthProvider } from './Context/AuthContext.js';

import AppNavigator from './Navigation/AppNavigator.js';


export default function App() {
  return (
    
    <AuthProvider>
      <AppNavigator />
    </AuthProvider>
  );
}