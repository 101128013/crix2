import React, { useState, useEffect } from 'react';
import { Settings2, MessageSquare, Database } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { useProgress } from '../context/ProgressContext';
import { auth, onAuthStateChanged } from '../services/firebase';
import { User, signOut } from 'firebase/auth';

export default function TopBar() {
  const { settings, setIsSettingsOpen } = useSettings();
  const { totalImages } = useProgress();
  const [user, setUser] = useState<User | null>(auth.currentUser);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsubscribe();
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Sign out error", error);
    }
  };

  return (
    <div className="shrink-0 bg-industrial-ink/95 backdrop-blur-xl border-b border-industrial-line font-mono text-industrial-bg z-50">
      <div className="h-12 flex flex-col lg:flex-row lg:items-center lg:justify-between px-4 lg:px-6 max-w-[1600px] w-full mx-auto">
        <div className="h-8 lg:h-auto flex items-center justify-between lg:justify-start gap-4 border-b lg:border-b-0 border-industrial-line/30 lg:border-none">
          <div className="flex items-center gap-3 lg:gap-4">
            {user && (
              <>
                <div className="w-5 h-5 lg:w-6 lg:h-6 rounded-full bg-industrial-bg/20 overflow-hidden border border-industrial-bg/30 shrink-0">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[8px] text-industrial-bg">{user.email?.[0].toUpperCase()}</div>
                  )}
                </div>
                <span className="text-industrial-bg/90 lowercase truncate max-w-[120px] sm:max-w-[200px] text-[10px] lg:text-xs">{user.email}</span>
                <button 
                  onClick={handleSignOut}
                  className="hover:text-red-400 text-industrial-bg/80 hover:text-red-500 transition-colors uppercase text-[8px] lg:text-[10px] tracking-tighter"
                >
                  [Sign Out]
                </button>
              </>
            )}
          </div>
          <button 
            onClick={(e) => { e.stopPropagation(); setIsSettingsOpen(true); }}
            className="flex items-center gap-2 py-2 text-industrial-bg hover:text-white transition-colors lg:ml-auto"
          >
            <Settings2 className="w-4 h-4 lg:w-4 lg:h-4" />
            <span className="text-[10px] lg:text-xs uppercase tracking-widest">Config</span>
          </button>
        </div>
        <div className="h-8 flex items-center gap-6 lg:gap-8 text-industrial-bg/80 text-[10px] lg:text-xs">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
            <span>LLM: {settings.chatModel}</span>
          </div>
          <div className="flex items-center gap-2">
            <Database className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
            <span>Prompts: {totalImages} / Page</span>
          </div>
        </div>
      </div>
    </div>
  );
}
