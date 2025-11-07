import { BrowserRouter, Routes, Route } from "react-router";
import { RefundsPage } from "./pages/refunds-page";
import { Layout } from "./layout";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RefundDetailPage } from "./pages/refund-detail-page";
import { Toaster } from "@/components/ui/sonner"

const queryClient = new QueryClient()

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/refunds" element={<RefundsPage />} />
            <Route path="/refunds/:id" element={<RefundDetailPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster />
    </QueryClientProvider>
  )
}
