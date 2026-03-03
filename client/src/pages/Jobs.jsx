// client/src/pages/Jobs.jsx
import { useState, useEffect } from 'react';
import api from '../api/axios';
import JobCard from '../components/JobCard';

function Jobs() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            setLoading(true);
            setError('');
            const res = await api.get('/jobs');
            if (res.data.success) {
                setJobs(res.data.data);
            } else {
                setError(res.data.message || 'Erreur lors de l\'affichage des offres.');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur de connexion.');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-[calc(100vh-4rem)] bg-gray-50 flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-gray-600 font-medium">Chargement des offres...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
                        Offres d'emploi
                    </h1>
                    <p className="text-lg text-gray-600">
                        Découvrez les meilleures opportunités chez TechCorp
                    </p>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
                        <svg className="w-5 h-5 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-red-700 font-medium">{error}</p>
                    </div>
                )}

                {/* Jobs Grid */}
                {jobs.length === 0 && !error ? (
                    <div className="text-center py-16">
                        <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <h3 className="text-xl font-semibold text-gray-700 mb-2">Aucune offre disponible</h3>
                        <p className="text-gray-500">Revenez plus tard pour consulter nos nouvelles opportunités.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {jobs.map(job => (
                            <JobCard key={job.id} job={job} />
                        ))}
                    </div>
                )}

                {/* Stats */}
                {jobs.length > 0 && (
                    <div className="mt-12 text-center text-gray-600">
                        <p className="text-sm font-medium">
                            {jobs.length} offre{jobs.length > 1 ? 's' : ''} d'emploi disponible{jobs.length > 1 ? 's' : ''}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Jobs;
