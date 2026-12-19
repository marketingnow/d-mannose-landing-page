import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Pdp from "./pages/Pdp.tsx";
import PdpV2 from "./pages/PdpV2.tsx";
import PdpV3 from "./pages/PdpV3.tsx";
import PdpV4 from "./pages/PdpV4.tsx";
import PdpV4Canada from "./pages/PdpV4Canada.tsx";
import NotFound from "./pages/NotFound.tsx";
import EmailPreview from "./pages/EmailPreview.tsx";
import PowderListicle from "./pages/PowderListicle.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/pdp" element={<Pdp />} />
          <Route path="/pdp-v2" element={<PdpV2 />} />
          <Route path="/pdp-v3" element={<PdpV3 />} />
          <Route path="/v4-hln-capsules-var" element={<PdpV4 />} />
          <Route path="/v4-hln-capsules-ca" element={<PdpV4Canada />} />
          <Route path="/email-preview" element={<EmailPreview />} />
          <Route path="/7-mistakes" element={<PowderListicle />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
