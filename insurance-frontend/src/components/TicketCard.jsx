import { FileText, Calendar, User, Hash, CheckCircle, XCircle } from 'lucide-react';
import { cn } from '../utils/cn';

export function TicketCard({ ticket, onClick, isAdmin = false, onAction }) {

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString();
  };

  const getTypeBadgeColor = (type) => {
    if (type === 'ISSUE') return 'bg-yellow-100 text-yellow-700';
    if (type === 'POLICY_CHANGE') return 'bg-blue-100 text-blue-700';
    return 'bg-gray-100 text-gray-700';
  };

  const getStatusBadgeColor = (status) => {
    if (status === 'RESOLVED') return 'bg-green-100 text-green-700';
    if (status === 'REJECTED') return 'bg-red-100 text-red-700';
    if (status === 'IN_PROGRESS') return 'bg-indigo-100 text-indigo-700';
    return 'bg-gray-100 text-gray-600';
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">

      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-900">
            {ticket.subject}
          </h3>
        </div>

        <div className="flex gap-2">
          <span className={cn('px-2 py-1 text-xs rounded-full', getTypeBadgeColor(ticket.type))}>
            {ticket.type}
          </span>

          {ticket.status && (
            <span className={cn('px-2 py-1 text-xs rounded-full', getStatusBadgeColor(ticket.status))}>
              {ticket.status}
            </span>
          )}
        </div>
      </div>

      <p className="text-sm text-gray-600 mb-4">
        {ticket.description}
      </p>

      {/* Admin remarks */}
      {ticket.adminRemarks && (
        <div className="bg-gray-50 border border-gray-200 p-3 rounded-lg mb-4 text-sm">
          <strong>Admin Remarks:</strong> {ticket.adminRemarks}
        </div>
      )}

      {/* Footer */}
      <div className="flex justify-between items-center text-xs text-gray-500">

        <div className="flex gap-4">
          <span>#{ticket.id}</span>
          <span>{ticket.raisedBy}</span>
          <span>{formatDate(ticket.createdAt)}</span>
        </div>

        {/* Admin Actions */}
        {isAdmin && ticket.status !== 'RESOLVED' && ticket.status !== 'REJECTED' && (
          <div className="flex gap-2">
            <button
              onClick={() => onAction(ticket, 'RESOLVED')}
              className="flex items-center gap-1 px-3 py-1 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700"
            >
              <CheckCircle className="h-4 w-4" />
              Resolve
            </button>

            <button
              onClick={() => onAction(ticket, 'REJECTED')}
              className="flex items-center gap-1 px-3 py-1 bg-red-600 text-white text-xs rounded-lg hover:bg-red-700"
            >
              <XCircle className="h-4 w-4" />
              Reject
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default TicketCard;

