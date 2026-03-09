import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { StoreProvider } from "@/lib/store";
import CustomCursor from "./components/CustomCursor";
import AnimatedBackground from "./components/AnimatedBackground";
import Index from "./pages/Index";
import ServicesPage from "./pages/ServicesPage";
import AvantApresPage from "./pages/AvantApresPage";
import GalleryPage from "./pages/GalleryPage";
import RdvPage from "./pages/RdvPage";
import AvisPage from "./pages/AvisPage";
import ContactPage from "./pages/ContactPage";
import AdminLayout from "./components/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminServices from "./pages/admin/AdminServices";
import AdminAvantApres from "./pages/admin/AdminAvantApres";
import AdminGallery from "./pages/admin/AdminGallery";
import AdminRdv from "./pages/admin/AdminRdv";
import AdminDesign from "./pages/admin/AdminDesign";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <StoreProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <CustomCursor />
        <AnimatedBackground />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/avant-apres" element={<AvantApresPage />} />
            <Route path="/galerie" element={<GalleryPage />} />
            <Route path="/rdv" element={<RdvPage />} />
            <Route path="/avis" element={<AvisPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="services" element={<AdminServices />} />
              <Route path="avant-apres" element={<AdminAvantApres />} />
              <Route path="galerie" element={<AdminGallery />} />
              <Route path="rdv" element={<AdminRdv />} />
              <Route path="design" element={<AdminDesign />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </StoreProvider>
);

export default App;
