import { BrowserRouter, Routes, Route } from "react-router";
import { RefundsPage } from "./pages/refunds-page";
import { Layout } from "./layout";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/refunds" element={<RefundsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
