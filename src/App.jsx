import { default as React } from "react";
import { AuthProvider } from "./pages/Auth.jsx";
import {
  BrowserRouter,
  Toaster,
  Routes,
  Route,
  Navigate,
} from "./vendor/runtime.js";
import { Login } from "./pages/Login.jsx";
import { Referral } from "./pages/Referral.jsx";
import { ProtectedRoute } from "./pages/ProtectedRoute.jsx";
import { DashboardLayout } from "./pages/DashboardLayout.jsx";
import { DashboardStats } from "./pages/DashboardStats.jsx";
import { Leads } from "./pages/Leads.jsx";
import { LeadHistory } from "./pages/LeadHistory.jsx";
import { Quotations } from "./pages/Quotations.jsx";
import { QuotationForm } from "./pages/QuotationForm.jsx";
import { QuotationView } from "./pages/QuotationView.jsx";
import { Invoices } from "./pages/Invoices.jsx";
import { InvoiceView } from "./pages/InvoiceView.jsx";
import { AdminRoute } from "./pages/AdminRoute.jsx";
import { Staff } from "./pages/Staff.jsx";
import { StaffDetails } from "./pages/StaffDetails.jsx";
import { StaffAnalytics } from "./pages/StaffAnalytics.jsx";
import { ProductPrices } from "./pages/ProductPrices.jsx";
import { Contacts } from "./pages/Contacts.jsx";
import { ContactDetails } from "./pages/ContactDetails.jsx";
import { Inventory } from "./pages/Inventory.jsx";
import { Estimations } from "./pages/Estimations.jsx";
import { Orders } from "./pages/Orders.jsx";
import { OrderDetails } from "./pages/OrderDetails.jsx";
import { Payments } from "./pages/Payments.jsx";
import { PaymentReceipt } from "./pages/PaymentReceipt.jsx";
import { Settings } from "./pages/Settings.jsx";
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4e3,
            style: {
              background: `#ffffff`,
              color: `#1e293b`,
              borderRadius: `24px`,
              padding: `16px 24px`,
              fontSize: `13px`,
              fontWeight: `900`,
              textTransform: `uppercase`,
              letterSpacing: `0.05em`,
              boxShadow: `0 25px 50px -12px rgba(0, 0, 0, 0.15)`,
              border: `1px solid rgba(255, 255, 255, 0.2)`,
            },
          }}
        />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Navigate to="/login" />} />
          <Route path="/referral" element={<Referral />} />
          <Route
            path="/dashboard/*"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Routes>
                    <Route path="stats" element={<DashboardStats />} />
                    <Route path="leads" element={<Leads />} />
                    <Route path="leads/:id/history" element={<LeadHistory />} />
                    <Route path="quotations" element={<Quotations />} />
                    <Route
                      path="quotations/create"
                      element={<QuotationForm />}
                    />
                    <Route
                      path="quotations/edit/:id"
                      element={<QuotationForm />}
                    />
                    <Route
                      path="quotations/view/:id"
                      element={<QuotationView />}
                    />
                    <Route path="invoices" element={<Invoices />} />
                    <Route path="invoices/view/:id" element={<InvoiceView />} />
                    <Route
                      path="staff"
                      element={
                        <AdminRoute>
                          <Staff />
                        </AdminRoute>
                      }
                    />
                    <Route
                      path="staff/:id"
                      element={
                        <AdminRoute>
                          <StaffDetails />
                        </AdminRoute>
                      }
                    />
                    <Route
                      path="staff-analytics"
                      element={
                        <AdminRoute>
                          <StaffAnalytics />
                        </AdminRoute>
                      }
                    />
                    <Route
                      path="product-prices"
                      element={
                        <AdminRoute>
                          <ProductPrices />
                        </AdminRoute>
                      }
                    />
                    <Route path="contacts" element={<Contacts />} />
                    <Route path="contacts/:id" element={<ContactDetails />} />
                    <Route
                      path="inventory"
                      element={
                        <AdminRoute>
                          <Inventory />
                        </AdminRoute>
                      }
                    />
                    <Route path="estimations" element={<Estimations />} />
                    <Route path="orders" element={<Orders />} />
                    <Route path="orders/:id" element={<OrderDetails />} />
                    <Route path="payments" element={<Payments />} />
                    <Route
                      path="payments/receipt/:id"
                      element={<PaymentReceipt />}
                    />
                    <Route
                      path="settings"
                      element={
                        <AdminRoute>
                          <Settings />
                        </AdminRoute>
                      }
                    />
                    <Route path="*" element={<Navigate to="stats" />} />
                  </Routes>
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/dashboard" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
export { App };
