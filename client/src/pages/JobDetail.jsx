// client/src/pages/JobDetail.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';

function JobDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchJob();
    }, [id]);

    const fetchJob = async () => {
        try {
            setLoading(true);
            setError('');
            const res = await api.get(`/jobs/${id}`);
            if (res.data.success) {
                setJob(res.data.data);
            } else {
                setError(res.data.message || 'Offre non trouvée.');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Erreur de connexion.');
        } finally {
            setLoading(false);
        }
    };

    const getContractBadgeColor = (type) => {
        switch (type) {
            case 'CDI':
                return 'bg-blue-100 text-blue-800 border-blue-300';
            case 'CDD':
                return 'bg-orange-100 text-orange-800 border-orange-300';
            case 'Stage':
                return 'bg-purple-100 text-purple-800 border-purple-300';
            case 'Freelance':
                return 'bg-green-100 text-green-800 border-green-300';
            default:
                return 'bg-gray-100 text-gray-800 border-gray-300';
        }
    };

    if (loading) {
        return (
            <div className="min-h-[calc(100vh-4rem)] bg-gray-50 flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-gray-600 font-medium">Chargement...</p>
                </div>
            </div>
        );
    }

    if (error || !job) {
        return (
            <div className="min-h-[calc(100vh-4rem)] bg-gray-50 flex items-center justify-center px-4">
                <div className="max-w-md w-full">
                    <div className="bg-white rounded-xl shadow-md p-8 text-center border border-red-100">
                        <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Offre non trouvée</h2>
                        <p className="text-gray-600 mb-6">{error || 'Cette offre d\'emploi n\'existe pas ou a été supprimée.'}</p>
                        <button
                            onClick={() => navigate('/jobs')}
                            className="btn-primary w-full"
                        >
                            Retour aux offres
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                {/* Back Button */}
                <button
                    onClick={() => navigate('/jobs')}
                    className="mb-8 inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium transition-colors"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Retour aux offres
                </button>

                {/* Main Content */}
                <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-12 border border-gray-100">
                    {/* Header */}
                    <div className="mb-8">
                        <div className="flex items-center gap-4 mb-4">
                            <span className={`px-4 py-2 rounded-lg text-sm font-bold border ${getContractBadgeColor(job.contract_type)}`}>
                                {job.contract_type}
                            </span>
                            <div className="flex items-center gap-2 text-gray-600">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span className="font-medium">{job.location}</span>
                            </div>
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
                            {job.title}
                        </h1>
                        <div className="flex items-center gap-2 text-gray-500 text-sm">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Publié le {new Date(job.created_at).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </div>
                    </div>

                    {/* Description */}
                    <div className="mb-12 border-b border-gray-200 pb-12">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">À propos du poste</h2>
                        <p className="text-gray-700 text-lg leading-relaxed whitespace-pre-wrap">
                            {job.description}
                        </p>
                    </div>

                    {/* Requirements */}
                    <div className="mb-12">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Compétences requises</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {job.requirements.split(',').map((req, idx) => (
                                <div key={idx} className="flex items-start gap-3 p-4 bg-primary-50 rounded-lg border border-primary-200">
                                    <svg className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                    <span className="text-gray-700 font-medium">{req.trim()}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Application Info */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
                        <div className="flex items-start gap-3">
                            <svg className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2zm-11-1a1 1 0 11-2 0 1 1 0 012 0zM8 8a1 1 0 000 2h6a1 1 0 000-2H8zm1 5a1 1 0 11-2 0 1 1 0 012 0zm5-1a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                            </svg>
                            <div>
                                <p className="font-semibold text-gray-900">
                                    {job.applicationsCount || 0} candidature{(job.applicationsCount || 0) > 1 ? 's' : ''}
                                </p>
                                <p className="text-sm text-blue-700">Cette offre a reçu plusieurs candidatures</p>
                            </div>
                        </div>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="btn-primary flex-1 py-3 text-lg font-semibold">
                            Postuler maintenant
                        </button>
                        <button
                            onClick={() => navigate('/jobs')}
                            className="flex-1 py-3 px-6 text-lg font-semibold border-2 border-gray-300 text-gray-700 rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-all duration-200"
                        >
                            Retour à la liste
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default JobDetail;
