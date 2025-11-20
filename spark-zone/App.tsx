
import React, { useState } from 'react';
import IntroPage from './pages/IntroPage';
import LoginPage from './pages/LoginPage';
import MainApp from './pages/MainApp';

type AppState = 'intro' | 'login' | 'main';

const App: React.FC = () => {
    const [appState, setAppState] = useState<AppState>('intro');

    const renderContent = () => {
        switch (appState) {
            case 'intro':
                return <IntroPage onComplete={() => setAppState('login')} />;
            case 'login':
                return <LoginPage onLogin={() => setAppState('main')} />;
            case 'main':
                return <MainApp />;
            default:
                return <IntroPage onComplete={() => setAppState('login')} />;
        }
    };

    return (
        <div className="min-h-screen bg-black bg-gradient-to-tr from-black via-[#010619] to-blue-900/20 text-gray-100 font-sans">
            {renderContent()}
        </div>
    );
};

export default App;
