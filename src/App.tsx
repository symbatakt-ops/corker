import { I18nProvider } from "./i18n";
import { LearnerJourney } from "./screens/LearnerJourney";

export function App() {
  return (
    <I18nProvider>
      <LearnerJourney />
    </I18nProvider>
  );
}
