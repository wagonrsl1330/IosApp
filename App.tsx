
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { App as CapacitorApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import HomePage from './pages/HomePage';
import SettingsPage from './pages/SettingsPage';
import WealthPage from './pages/WealthPage';
import AnalysisPage from './pages/ChartsPage';
import CustomizeCategoriesPage from './pages/CustomizeCategoriesPage';
import BudgetGoalsPage from './pages/BudgetGoalsPage';
import GoalsPage from './pages/GoalsPage';
import GoalDetailPage from './pages/GoalDetailPage';
import LoansPage from './pages/LoansPage';
import LoanDetailPage from './pages/LoanDetailPage';
import BudgetPage from './pages/BudgetPage';
import CalculatorsPage from './pages/CalculatorsPage';
import { useAppContext } from './context/AppContext';
import AppLockScreen from './components/AppLockScreen';

// Component to handle hierarchical navigation for hardware back button on Android
const BackButtonHandler = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleHierarchyBack = () => {
      const path = location.pathname;

      // Root level: Exit App
      if (path === '/' || path === '') {
        CapacitorApp.exitApp();
        return;
      }

      // Hierarchy Level 3 -> Level 2
      if (path.startsWith('/goals/')) {
        navigate('/goals');
        return;
      }
      if (path.startsWith('/loans/')) {
        navigate('/loans');
        return;
      }
      if (path === '/settings/categories') {
        navigate('/settings');
        return;
      }

      // Hierarchy Level 2 -> Level 1 (Hubs)
      if (path === '/goals' || path === '/loans' || path === '/budget' || path === '/calculators') {
        navigate('/budget-goals');
        return;
      }

      // Hierarchy Level 1 -> Home
      if (path === '/budget-goals' || path === '/wealth' || path === '/charts' || path === '/settings') {
        navigate('/');
        return;
      }

      // Default fallback for any other routes
      navigate('/');
    };

    const setupListener = async () => {
        const listener = await CapacitorApp.addListener('backButton', () => {
            handleHierarchyBack();
        });
        return listener;
    };

    const listenerPromise = setupListener();

    return () => {
      listenerPromise.then(l => l.remove());
    };
  }, [navigate, location.pathname]);

  return null;
};

function App() {
  const { state, dispatch } = useAppContext();
  
  const [isLocked, setIsLocked] = useState(() => {
    if (state.settings.isAppLockEnabled) {
      return !!localStorage.getItem('webauthn-credential-id');
    }
    return false;
  });

  useEffect(() => {
    const setStatusBar = async () => {
      try {
        await StatusBar.setStyle({ style: Style.Light });
        await StatusBar.setBackgroundColor({ color: '#ffffff' });
        await StatusBar.setOverlaysWebView({ overlay: false });
      } catch (err) {
        console.warn('StatusBar plugin not available', err);
      }
    };

    setStatusBar();
  }, []);

  useEffect(() => {
    if (state.settings.isAppLockEnabled && !localStorage.getItem('webauthn-credential-id')) {
        console.warn('App lock enabled without a credential. Disabling to prevent lockout.');
        dispatch({ type: 'UPDATE_SETTINGS', payload: { isAppLockEnabled: false } });
        setIsLocked(false);
    }
  }, [state.settings.isAppLockEnabled, dispatch]);
  
  if (isLocked) {
    return <AppLockScreen onUnlock={() => setIsLocked(false)} />;
  }

  return (
    <HashRouter>
      <BackButtonHandler />
      <div className="w-full h-full bg-slate-50 overflow-hidden flex flex-col">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/wealth" element={<WealthPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/charts" element={<AnalysisPage />} />
          <Route path="/settings/categories" element={<CustomizeCategoriesPage />} />
          <Route path="/budget-goals" element={<BudgetGoalsPage />} />
          <Route path="/goals" element={<GoalsPage />} />
          <Route path="/goals/:id" element={<GoalDetailPage />} />
          <Route path="/loans" element={<LoansPage />} />
          <Route path="/loans/:id" element={<LoanDetailPage />} />
          <Route path="/budget" element={<BudgetPage />} />
          <Route path="/calculators" element={<CalculatorsPage />} />
        </Routes>
      </div>
    </HashRouter>
  );
}

export default App;
