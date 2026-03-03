// client/src/components/JobCard.jsx
import { useNavigate } from 'react-router-dom';

function JobCard({ job }) {
    const navigate = useNavigate();

    const getContractBadgeColor = (type) => {
        switch (type) {
            case 'CDI':
                return 'bg-blue-100 text-blue-800';
            case 'CDD':
                return 'bg-orange-100 text-orange-800';
            case 'Stage':
                return 'bg-purple-100 text-purple-800';
            case 'Freelance':
                return 'bg-green-100 text-green-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const handleApply = () => {
        navigate(`/jobs/${job.id}`);
    };

    return (
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 flex flex-col h-full border border-gray-100">
            {/* Header */}
            <div className="mb-4 flex-1">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 hover:text-primary-600 transition-colors">
                    {job.title}
                </h3>
                
                <div className="flex items-center gap-2 mb-3 text-gray-600">
                    <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-sm font-medium">{job.location}</span>
                </div>

                <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                    {job.description}
                </p>
            </div>

            {/* Badge Contract Type */}
            <div className="mb-4">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getContractBadgeColor(job.contract_type)}`}>
                    {job.contract_type}
                </span>
            </div>

            {/* Button */}
            <button
                onClick={handleApply}
                className="btn-primary w-full text-center py-2.5 text-sm font-semibold"
            >
                Postuler
            </button>
        </div>
    );
}

export default JobCard;
