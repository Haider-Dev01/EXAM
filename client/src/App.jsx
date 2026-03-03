import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Jobs from './pages/Jobs.jsx';
import JobDetail from './pages/JobDetail.jsx';
import ManageJobs from './pages/admin/ManageJobs.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

function AdminDashboard() {
    return (
        <div className="min-h-[calc(100vh-4rem)] bg-gray-50 flex items-center justify-center">
            <div className="card text-center max-w-lg">
                <h1 className="text-3xl font-bold text-gray-900 mb-3">Dashboard Admin</h1>
                <p className="text-gray-600 mb-6">Bienvenue sur votre espace d'administration</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <p className="text-blue-900 font-semibold">Gestion des offres</p>
                        <p className="text-blue-700 text-xs">Accédez au panel de gestion</p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                        <p className="text-purple-900 font-semibold">Candidatures</p>
                        <p className="text-purple-700 text-xs">Prochainement (Étape 4)</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

function App() {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Jobs />} />
                <Route path="/jobs" element={<Jobs />} />
                <Route path="/jobs/:id" element={<JobDetail />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Protected Routes */}
                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute>
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/jobs"
                    element={
                        <ProtectedRoute>
                            <ManageJobs />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </div>
    );
}

export default App;
