import { BrowserRouter, Routes, Route } from "react-router-dom"
import { MantineProvider } from "@mantine/core"
import { Notifications } from "@mantine/notifications"

// Layouts
import AppLayout from "./layouts/AppLayout"

// Pages
import Dashboard from "./pages/Dashboard/Dashboard"
import KaizenSubmission from "./pages/KaizenSubmission/KaizenSubmission"
import KaizenSubmissionForm from "./pages/KaizenSubmission/KaizenSubmissionForm"
import KaizenTracking from "./pages/KaizenTracking/KaizenTracking"
import KaizenTrackingDetail from "./pages/KaizenTracking/KaizenTrackingDetail"
import KaizenAdmin from "./pages/KaizenAdmin/KaizenAdmin"
import KaizenAdminDetail from "./pages/KaizenAdmin/KaizenAdminDetail"
import KaizenTicketConfirmation from "./pages/KaizenTicket/KaizenTicketConfirmation"
import KaizenRanking from "./pages/KaizenRanking/KaizenRanking"
import KaizenRankingWeb from "./pages/KaizenRanking/KaizenRankingWeb"

import KaizenMasterDataDetail from "./pages/KaizenMasterData/KaizenMasterDataDetail"
import KaizenMasterData from "./pages/KaizenMasterData/KaizenMasterData"

import KaizenMasterDataDetailWeb from "./pages/KaizenMasterData/KaizenMasterDataDetailWeb"
import KaizenMasterDataWeb from "./pages/KaizenMasterData/KaizenMasterDataWeb"


// Styles
import "@mantine/core/styles.css"
import "@mantine/dates/styles.css"
import "@mantine/notifications/styles.css"

function App() {
  return (
    <MantineProvider>
      <Notifications />
      <BrowserRouter>
        <Routes>
          {/* Routes WITHOUT AppLayout (no navbar) */}
          <Route path="/kaizen/submission/form" element={<KaizenSubmissionForm />} />
          <Route path="/kaizen/submission/form/:ticket" element={<KaizenSubmissionForm />} />
          <Route path="/kaizen/ticket/:ticket" element={<KaizenTicketConfirmation />} />
          {/* Kaizen Submission Routes */}
          <Route path="/kaizen/submission" element={<KaizenSubmission />} />

          {/* Kaizen Tracking Routes */}
          <Route path="/kaizen/tracking" element={<KaizenTracking />} />
          <Route path="/kaizen/tracking/:ticket" element={<KaizenTrackingDetail />} />

          {/* Kaizen Ranking Routes */}
          <Route path="/kaizen/rankings" element={<KaizenRanking />} />
          <Route path="/kaizen/rankings/:picName" element={<KaizenRanking />} />

          {/* Kaizen Master Routes */}
          <Route path="/kaizen/master-data" element={<KaizenMasterData />} />
          <Route path="/kaizen/master-data/:id" element={<KaizenMasterDataDetail />} />

          {/* Routes WITH AppLayout (navbar) */}
          <Route element={<AppLayout />}>
            {/* Dashboard */}
            <Route path="/kaizen/dashboard" element={<Dashboard />} />

            {/* Kaizen Admin Routes */}
            <Route path="/kaizen/admin" element={<KaizenAdmin />} />
            <Route path="/kaizen/admin/:id" element={<KaizenAdminDetail />} />

            {/* Kaizen Ranking Routes */}
            <Route path="/kaizen/rankingsweb" element={<KaizenRankingWeb />} />
            <Route path="/kaizen/rankingsweb/:picName" element={<KaizenRankingWeb />} />

          {/* Kaizen Master Routes */}
          <Route path="/kaizen/master-data-web" element={<KaizenMasterDataWeb />} />
          <Route path="/kaizen/master-data-web/:id" element={<KaizenMasterDataDetailWeb />} />

            {/* Default route */}
            <Route path="/" element={<Dashboard />} />
            <Route path="*" element={<Dashboard />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MantineProvider>
  )
}

export default App