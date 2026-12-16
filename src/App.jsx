import React, { useRef, useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import BijoyStudioPro from './studios/BijoyStudioPro.jsx';
import WinterPosterStudio from './studios/WinterPosterStudio.jsx';

export default function App() {
  const [activeStudio, setActiveStudio] = useState('pro');
  const proActionsRef = useRef(null);
  const winterActionsRef = useRef(null);

  const handleReset = () => {
    if (activeStudio === 'pro') {
      proActionsRef.current?.reset?.();
    } else {
      winterActionsRef.current?.reset?.();
    }
  };

  const handleResetPos = () => {
    if (activeStudio === 'pro') {
      proActionsRef.current?.resetPos?.();
    }
  };

  const handleDownload = () => {
    if (activeStudio === 'pro') {
      proActionsRef.current?.download?.();
    } else {
      winterActionsRef.current?.download?.();
    }
  };

  return (
    <div className={`min-h-screen flex flex-col ${activeStudio === 'pro' ? 'md:h-dvh md:overflow-hidden' : ''}`}>
      <Header
        activeStudio={activeStudio}
        onSwitchStudio={setActiveStudio}
        onReset={handleReset}
        onResetPos={handleResetPos}
        onDownload={handleDownload}
      />

      {activeStudio === 'pro' ? (
        <BijoyStudioPro key="pro" actionsRef={proActionsRef} />
      ) : (
        <WinterPosterStudio key="winter" actionsRef={winterActionsRef} />
      )}

      <Footer dark={activeStudio === 'pro'} />
    </div>
  );
}
