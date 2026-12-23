import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import SiteClosed from "./pages/SiteClosed.tsx";

const App = () => (
  <HelmetProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/ownership" element={<SiteClosed initialOpen={true} />} />
        <Route path="*" element={<SiteClosed />} />
      </Routes>
    </BrowserRouter>
  </HelmetProvider>
);

export default App;
