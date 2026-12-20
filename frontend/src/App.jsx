import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./hooks/useAuth";
import { JobProvider } from "./hooks/useJob";
import { AppLayout } from "./layouts/AppLayout";
import { AnalyzeJob } from "./pages/AnalyzeJob";
import { Applications } from "./pages/Applications";
import { Dashboard } from "./pages/Dashboard";
import { DiffReview } from "./pages/DiffReview";
import { Landing } from "./pages/Landing";
import { Login } from "./pages/Login";
import { MatchResult } from "./pages/MatchResult";
import { NotFound } from "./pages/NotFound";
import { Onboarding } from "./pages/Onboarding";
import { Privacy } from "./pages/Privacy";
import { Profile } from "./pages/Profile";
import { ResumePreview } from "./pages/ResumePreview";
import { Settings } from "./pages/Settings";
import { Signup } from "./pages/Signup";
import { Terms } from "./pages/Terms";
import { ProtectedRoute } from "./routes/ProtectedRoute";

export function App() {
  return (
    <AuthProvider>
      <JobProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/onboarding" element={<Onboarding />} />
              <Route element={<AppLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/analyze" element={<AnalyzeJob />} />
                <Route path="/analyze/:jobId" element={<MatchResult />} />
                <Route path="/analyze/:jobId/review" element={<DiffReview />} />
                <Route path="/analyze/:jobId/resume" element={<ResumePreview />} />
                <Route path="/applications" element={<Applications />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/settings" element={<Settings />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </JobProvider>
    </AuthProvider>
  );
}

export default App;
