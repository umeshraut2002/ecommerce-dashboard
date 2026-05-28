import { lazy, Suspense } from "react"
import { Navigate, Route, Routes } from "react-router-dom"
import { DashboardLayout } from "../layouts/DashboardLayout"
import { ProtectedRoute } from "./ProtectedRoute"
import { ROLES } from "../constants/roles"
import { Skeleton } from "../components/ui/Skeleton"

const DashboardPage = lazy(() => import("../pages/DashboardPage").then((m) => ({ default: m.DashboardPage })))
const ProductsPage = lazy(() => import("../pages/ProductsPage").then((m) => ({ default: m.ProductsPage })))
const OrdersPage = lazy(() => import("../pages/OrdersPage").then((m) => ({ default: m.OrdersPage })))
const CustomersPage = lazy(() => import("../pages/CustomersPage").then((m) => ({ default: m.CustomersPage })))
const AnalyticsPage = lazy(() => import("../pages/AnalyticsPage").then((m) => ({ default: m.AnalyticsPage })))
const SettingsPage = lazy(() => import("../pages/SettingsPage").then((m) => ({ default: m.SettingsPage })))
const LoginPage = lazy(() => import("../pages/LoginPage").then((m) => ({ default: m.LoginPage })))
const ForgotPasswordPage = lazy(() => import("../pages/ForgotPasswordPage").then((m) => ({ default: m.ForgotPasswordPage })))

const Fallback = () => (
  <div className="p-6">
    <Skeleton className="h-40 w-full" />
  </div>
)

export const AppRouter = () => (
  <Suspense fallback={<Fallback />}>
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/customers" element={<CustomersPage />} />
          <Route element={<ProtectedRoute roles={[ROLES.ADMIN, ROLES.MANAGER]} />}>
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </Suspense>
)
