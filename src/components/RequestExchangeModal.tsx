import { useState } from 'react';
import { X } from 'lucide-react';
import type { Database } from '../lib/database.types';

type Skill = Database['public']['Tables']['skills']['Row'];

interface RequestExchangeModalProps {
  isOpen: boolean;
  skill: Skill | null;
  onClose: () => void;
  onSubmit: (request: {
    skill_id: string;
    requester_name: string;
    requester_email: string;
    message: string;
  }) => Promise<void>;
}

export function RequestExchangeModal({
  isOpen,
  skill,
  onClose,
  onSubmit,
}: RequestExchangeModalProps) {
  const [formData, setFormData] = useState({
    requester_name: '',
    requester_email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!skill) return;

    setIsSubmitting(true);
    try {
      await onSubmit({
        skill_id: skill.id,
        ...formData,
      });
      setFormData({
        requester_name: '',
        requester_email: '',
        message: '',
      });
      onClose();
    } catch (error) {
      console.error('Error sending request:', error);
      alert('Failed to send request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen || !skill) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">Request Skill Exchange</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 bg-gray-50 border-b border-gray-200">
          <div className="flex items-start gap-3">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-800 mb-1">
                {skill.skill_title}
              </h3>
              <p className="text-sm text-gray-600">
                Offered by <span className="font-semibold">{skill.user_name}</span>
              </p>
              <span className="inline-block mt-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                {skill.category}
              </span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Your Name
            </label>
            <input
              type="text"
              required
              value={formData.requester_name}
              onChange={(e) =>
                setFormData({ ...formData, requester_name: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Your Email
            </label>
            <input
              type="email"
              required
              value={formData.requester_email}
              onChange={(e) =>
                setFormData({ ...formData, requester_email: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="john@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Message
            </label>
            <textarea
              required
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              rows={5}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              placeholder="Introduce yourself and explain why you're interested in learning this skill..."
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Sending...' : 'Send Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
