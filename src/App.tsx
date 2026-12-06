import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import WhatsAppButton from "./components/WhatsAppButton.tsx";

// Lazy-loaded routes for instant initial page load and small bundle size
const Gallery = lazy(() => import("./pages/Gallery.tsx"));
const AppDownload = lazy(() => import("./pages/AppDownload.tsx"));
const NcertSolutions = lazy(() => import("./pages/NcertSolutions.tsx"));
const NotFound = lazy(() => import("./pages/NotFound.tsx"));
const PrivacyPolicy = lazy(() => import("./components/pages/PrivacyPolicy.tsx"));
const TermsAndConditions = lazy(() => import("./components/pages/TermsAndConditions.tsx"));
const PrimarySchool = lazy(() => import("./pages/courses/PrimarySchool.tsx"));
const MiddleHighSchool = lazy(() => import("./pages/courses/MiddleHighSchool.tsx"));
const JeeNeetXIXII = lazy(() => import("./pages/courses/JeeNeetXIXII.tsx"));

// Lightweight smooth loader
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="flex flex-col items-center gap-3">
      <div className="w-10 h-10 rounded-full border-3 border-gold/20 border-t-gold animate-spin" />
      <span className="text-xs font-semibold text-primary/60 tracking-wider uppercase">Loading...</span>
    </div>
  </div>
);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      refetchOnWindowFocus: false,
    },
  },
});

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <WhatsAppButton />
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/download-app" element={<AppDownload />} />
              <Route path="/ncert-solutions" element={<NcertSolutions />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsAndConditions />} />
              <Route path="/courses/primary-school" element={<PrimarySchool />} />
              <Route path="/courses/middle-high-school" element={<MiddleHighSchool />} />
              <Route path="/courses/jee-neet-xi-xii" element={<JeeNeetXIXII />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
