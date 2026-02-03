import { useEffect, useState } from 'react';
import { Mail, Clock, CheckCircle, XCircle, RefreshCw } from 'lucide-react';
import type { Database } from '../lib/database.types';
import { skillService } from '../lib/skillService';

type SkillRequest = Database['public']['Tables']['skill_requests']['Row'];

interface RequestWithSkill extends SkillRequest {
  skill?: {
    skill_title: string;
    user_name: string;
    category: string;
  };
}

export function RequestsView() {
  const [requests, setRequests] = useState<RequestWithSkill[]>([]);
  const [loading, setLoading] = useState(true);

  const loadRequests = async () => {
    setLoading(true);
    try {
      const data = await skillService.getAllRequests();
      const skills = await skillService.getAllSkills();

      const requestsWithSkills = data.map((request) => {
        const skill = skills.find((s) => s.id === request.skill_id);
        return {
          ...request,
          skill: skill
            ? {
                skill_title: skill.skill_title,
                user_name: skill.user_name,
                category: skill.category,
              }
            : undefined,
        };
      });

      setRequests(requestsWithSkills);
    } catch (error) {
      console.error('Error loading requests:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleStatusUpdate = async (
    requestId: string,
    status: 'pending' | 'accepted' | 'declined'
  ) => {
    try {
      await skillService.updateRequestStatus(requestId, status);
      await loadRequests();
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Failed to update status. Please try again.');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-800',
      accepted: 'bg-green-100 text-green-800',
      declined: 'bg-red-100 text-red-800',
    };
    return styles[status as keyof typeof styles] || styles.pending;
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'accepted':
        return <CheckCircle className="w-4 h-4" />;
      case 'declined':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <RefreshCw className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (requests.length === 0) {
    return (
      <div className="text-center py-12">
        <Mail className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500 text-lg">No skill exchange requests yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {requests.map((request) => (
        <div
          key={request.id}
          className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
        >
          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                {request.skill && (
                  <div className="mb-3">
                    <h3 className="text-lg font-bold text-gray-800 mb-1">
                      {request.skill.skill_title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      Skill by <span className="font-semibold">{request.skill.user_name}</span>
                    </p>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${getStatusBadge(
                      request.status
                    )}`}
                  >
                    {getStatusIcon(request.status)}
                    {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <div className="flex items-start gap-3 mb-3">
                <Mail className="w-5 h-5 text-gray-400 mt-0.5" />
                <div className="flex-1">
                  <p className="font-semibold text-gray-800">{request.requester_name}</p>
                  <p className="text-sm text-gray-600">{request.requester_email}</p>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed">{request.message}</p>
            </div>

            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-500">
                Submitted on {formatDate(request.created_at)}
              </p>

              {request.status === 'pending' && (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleStatusUpdate(request.id, 'accepted')}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => handleStatusUpdate(request.id, 'declined')}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
                  >
                    Decline
                  </button>
                </div>
              )}

              {request.status !== 'pending' && (
                <button
                  onClick={() => handleStatusUpdate(request.id, 'pending')}
                  className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm font-medium"
                >
                  Reset to Pending
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
