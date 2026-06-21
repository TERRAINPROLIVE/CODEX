import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import MobileDashboard from "@/pages/MobileDashboard";
import QuoteBuilder from "@/pages/QuoteBuilder";
import Clients from "@/pages/Clients";
import Jobs from "@/pages/Jobs";
import Pipeline from "@/pages/Pipeline";
import AICostReview from "@/pages/AICostReview";
import Settings from "@/pages/Settings";
import More from "@/pages/More";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<MobileDashboard />} />
          <Route path="/new-quote" element={<QuoteBuilder />} />
          <Route path="/quotes" element={<Pipeline />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/subgrade" element={<AICostReview />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/more" element={<More />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
