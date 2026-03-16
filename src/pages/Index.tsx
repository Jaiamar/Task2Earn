import React from 'react';
import { useApp } from '@/context/AppContext';
import Landing from './Landing';
import Home from './Home';

const Index: React.FC = () => {
  const { isLoggedIn } = useApp();

  return isLoggedIn ? <Home /> : <Landing />;
};

export default Index;
