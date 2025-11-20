


import React from 'react';
import { Page } from '../types';

interface NavBarProps {
    activePage: Page;
    setActivePage: (page: Page) => void;
}

interface NavItemProps {
    page: Page;
    label: string;
    // FIX: Replaced JSX.Element with React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
    icon: React.ReactElement;
    activePage: Page;
    setActivePage: (page: Page) => void;
}

const NavItem: React.FC<NavItemProps> = ({ page, label, icon, activePage, setActivePage }) => {
    const isActive = activePage === page;
    const activeClass = isActive ? 'text-cyan-400' : 'text-gray-400';

    return (
        <button
            onClick={() => setActivePage(page)}
            className={`flex flex-col items-center justify-center gap-1 w-16 h-16 md:w-24 md:h-full md:flex-row md:gap-2 transition-colors duration-200 hover:text-cyan-300 ${activeClass}`}
        >
            <div className="w-7 h-7">{icon}</div>
            <span className="text-xs font-medium">{label}</span>
            {isActive && (
                <div className="absolute bottom-0 md:bottom-auto md:top-0 h-1 w-10 md:h-full md:w-1 bg-cyan-400 rounded-full animate-scaleIn"></div>
            )}
        </button>
    );
};


const NavBar: React.FC<NavBarProps> = ({ activePage, setActivePage }) => {
    const navItems = [
        { page: Page.Explore, label: 'Explore', icon: <ExploreIcon /> },
        { page: Page.Workshop, label: 'Workshop', icon: <WorkshopIcon /> },
        { page: Page.Home, label: 'Home', icon: <HomeIcon /> },
        { page: Page.Party, label: 'Party', icon: <PartyIcon /> },
        { page: Page.Messenger, label: 'Messenger', icon: <MessengerIcon /> },
        { page: Page.Profile, label: 'Profile', icon: <ProfileIcon /> },
    ];
    
    // Reorder for display
    const orderedNavItems = [
      navItems.find(i => i.page === Page.Explore)!,
      navItems.find(i => i.page === Page.Workshop)!,
      navItems.find(i => i.page === Page.Home)!,
      navItems.find(i => i.page === Page.Party)!,
      navItems.find(i => i.page === Page.Messenger)!,
      navItems.find(i => i.page === Page.Profile)!,
    ].filter(Boolean);


    return (
        <nav className="fixed bottom-0 left-0 right-0 h-20 md:top-0 md:h-16 bg-black/80 backdrop-blur-lg border-t border-violet-500/30 md:border-t-0 md:border-b z-50">
            <div className="flex items-center justify-around md:justify-center md:gap-8 h-full max-w-5xl mx-auto px-2">
                {orderedNavItems.map(item => (
                    <NavItem key={item.page} {...item} activePage={activePage} setActivePage={setActivePage} />
                ))}
            </div>
        </nav>
    );
};

const ExploreIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-full h-full"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>;
const WorkshopIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-full h-full"><path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.472-2.472a3.375 3.375 0 00-4.773-4.773L6.245 12.17a3.375 3.375 0 004.773 4.773z" /></svg>;
const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-full h-full"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h7.5" /></svg>;
const PartyIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-full h-full"><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-7.289 2.72a3 3 0 01-4.682-2.72 9.094 9.094 0 013.741.479m-9.341-4.435a9.094 9.094 0 013.741-.479m7.289 0a9.094 9.094 0 003.741.479m-9.341 0a3 3 0 10-5.14-2.54 5.257 5.257 0 01-2.099.093a3 3 0 00-4.682 2.72 8.986 8.986 0 003.741.479m12.006 0a9.094 9.094 0 013.741-.479 3 3 0 01-4.682-2.72 5.257 5.257 0 00-2.099-.093 3 3 0 01-5.14 2.54 8.986 8.986 0 013.741.479z" /></svg>;
const MessengerIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-full h-full"><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193l-3.72 3.72a1.125 1.125 0 01-1.59 0l-3.72-3.72c-1.133-.093-1.98-1.057-1.98-2.193v-4.286c0-.97.616-1.813 1.5-2.097M16.5 6.75v3.75m0 0l-3.75-3.75M16.5 10.5l3.75-3.75M4.5 12.75a7.5 7.5 0 0115 0v2.25a7.5 7.5 0 01-15 0v-2.25z" /></svg>;
const ProfileIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-full h-full"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /></svg>;

export default NavBar;