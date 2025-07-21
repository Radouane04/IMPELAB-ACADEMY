import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';
import Home from './pages/Home';
import Formations from './pages/Formations';
import FormationDetail from './pages/FormationDetail';
import InscriptionFormation from './pages/InscriptionFormation';
import Stage from './pages/Stage';
import StageDetails from './pages/StageDetails';
import CandidatureStage from './pages/CandidatureStage';
import Emploi from './pages/Emploi';
import EmploiDetailS from './pages/EmploiDetailS';
import CandidatureEmploi from './pages/CandidatureEmploi';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/Admin/AdminDashboard';
import AdminFormations from './pages/admin/AdminFormations';
import AdminInscriptionFormation from './pages/admin/AdminInscriptionFormation';
import AdminStage from './pages/admin/AdminStage';
import AdminCandidatureStage from './pages/admin/AdminCandidatureStage';
import AdminEmploi from './pages/admin/AdminEmploi';
import AdminCandidaturesEmploi from './pages/admin/AdminCandidaturesEmploi';
import { Import } from 'lucide-react';


function App() {
  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/formations" element={<Formations />} />
          <Route path="/formations/:id" element={<FormationDetail />} />
          <Route path="/inscription-formation/:id" element={<InscriptionFormation />} />
          <Route path="/stages" element={<Stage />} />
          <Route path="/stages/:id" element={<StageDetails />} />
          <Route path="/stages/:id/candidature" element={<CandidatureStage />} />
          <Route path="/emplois" element={<Emploi />} />
          <Route path="/emplois/:id" element={<EmploiDetailS />} />
          <Route path="/emplois/:id/candidature" element={<CandidatureEmploi />} />
          <Route path="/admin/login" element={<AdminLogin />} />
        </Route>

        {/* Admin routes - properly nested */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="formations" element={<AdminFormations />} />
          <Route path="inscription-formation" element={<AdminInscriptionFormation />} />
          <Route path="stages" element={<AdminStage />} />
          <Route path="candidature-stage" element={<AdminCandidatureStage />} />
          <Route path="emploi" element={<AdminEmploi />} />
          <Route path="candidature-emploi" element={<AdminCandidaturesEmploi />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;