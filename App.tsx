import React from 'react';
import RootNavigator from './src/navigation/RootNavigator';
import { NotificationProvider } from './src/context/NotificationContext';

export default function App() {
  return (
    <NotificationProvider>
      <RootNavigator />
    </NotificationProvider>
  );
}
