import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { RequireAuth } from "@/components/RequireAuth";
import Landing from "./pages/Landing";
import Wallet from "./pages/Wallet";
import Tasks from "./pages/Tasks";
import Rewards from "./pages/Rewards";
import Premium from "./pages/Premium";
import Checkout from "./pages/Checkout";
import Shop from "./pages/Shop";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminMarketers from "./pages/admin/AdminMarketers";
import AdminTransactions from "./pages/admin/AdminTransactions";
import AdminConfigurations from "./pages/admin/AdminConfigurations";
import AdminAnnouncements from "./pages/admin/AdminAnnouncements";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Landing />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/support" element={<Support />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/shop" element={<Shop />} />
            
            {/* Protected Routes - Require Authentication */}
            <Route path="/wallet" element={
              <RequireAuth>
                <Wallet />
              </RequireAuth>
            } />
            <Route path="/tasks" element={
              <RequireAuth>
                <Tasks />
              </RequireAuth>
            } />
            <Route path="/rewards" element={
              <RequireAuth>
                <Rewards />
              </RequireAuth>
            } />
            <Route path="/premium" element={
              <RequireAuth>
                <Premium />
              </RequireAuth>
            } />
            <Route path="/checkout" element={
              <RequireAuth>
                <Checkout />
              </RequireAuth>
            } />
            
            {/* Admin Routes - Require Admin Role */}
            <Route path="/admin" element={
              <RequireAuth requiredRole="admin">
                <AdminDashboard />
              </RequireAuth>
            } />
            <Route path="/admin/marketers" element={
              <RequireAuth requiredRole="admin">
                <AdminMarketers />
              </RequireAuth>
            } />
            <Route path="/admin/transactions" element={
              <RequireAuth requiredRole="admin">
                <AdminTransactions />
              </RequireAuth>
            } />
            <Route path="/admin/configurations" element={
              <RequireAuth requiredRole="admin">
                <AdminConfigurations />
              </RequireAuth>
            } />
            <Route path="/admin/announcements" element={
              <RequireAuth requiredRole="admin">
                <AdminAnnouncements />
              </RequireAuth>
            } />
            
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
