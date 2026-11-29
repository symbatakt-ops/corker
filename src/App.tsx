import { useState, useEffect, useCallback } from "react";
import { I18nProvider } from "./i18n";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { Stage1 } from "./screens/Stage1";
import { Stage2 } from "./screens/Stage2";
import { Stage3 } from "./screens/Stage3";
import { Stage4 } from "./screens/Stage4";
import { Stage5 } from "./screens/Stage5";
import { Stage6 } from "./screens/Stage6";
import { STAGE_IDS, type Progress, type StageId, type StageStatus } from "./types";

const initialStatuses: Record<StageId, StageStatus> = {
  1: "inProgress",
  2: "notStarted",
  3: "notStarted",
  4: "notStarted",
  5: "notStarted",
  6: "notStarted",
};

function AppContent() {
  const [progress, setProgress] = useState<Progress>({
    currentStage: 1,
    statuses: { ...initialStatuses },
  });

  const handleNavigate = useCallback((stage: StageId) => {
    setProgress((prev) => {
      const statuses = { ...prev.statuses };
      statuses[stage] = statuses[stage] === "notStarted" ? "inProgress" : statuses[stage];
      if (stage > 1) {
        const prevStage = (stage - 1) as StageId;
        if (statuses[prevStage] !== "completed") statuses[prevStage] = "completed";
      }
      return { currentStage: stage, statuses };
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleStart = useCallback(() => handleNavigate(2), [handleNavigate]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [progress.currentStage]);

  const renderStage = () => {
    switch (progress.currentStage) {
      case 1:
        return <Stage1 progress={progress} onNavigate={handleNavigate} />;
      case 2:
        return <Stage2 progress={progress} onNavigate={handleNavigate} />;
      case 3:
        return <Stage3 progress={progress} onNavigate={handleNavigate} />;
      case 4:
        return <Stage4 progress={progress} onNavigate={handleNavigate} />;
      case 5:
        return <Stage5 progress={progress} onNavigate={handleNavigate} />;
      case 6:
        return <Stage6 progress={progress} onNavigate={handleNavigate} />;
      default:
        return <Stage1 progress={progress} onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header
        onNavigate={handleNavigate}
        onStart={handleStart}
        activeStage={progress.currentStage}
      />
      <main className="flex-1">{renderStage()}</main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export function App() {
  return (
    <I18nProvider>
      <AppContent />
    </I18nProvider>
  );
}

// Keep STAGE_IDS referenced for tree-shaking safety
void STAGE_IDS;
