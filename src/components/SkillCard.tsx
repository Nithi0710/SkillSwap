import { User, Calendar, MessageSquare } from 'lucide-react';
import type { Database } from '../lib/database.types';

type Skill = Database['public']['Tables']['skills']['Row'];

interface SkillCardProps {
  skill: Skill;
  onRequestExchange: (skill: Skill) => void;
}

export function SkillCard({ skill, onRequestExchange }: SkillCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-200">
      <div className="bg-gradient-to-r from-blue-500 to-teal-500 h-2"></div>
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              {skill.skill_title}
            </h3>
            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
              {skill.category}
            </span>
          </div>
        </div>

        <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3">
          {skill.description}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="space-y-1">
            <div className="flex items-center text-gray-600 text-sm">
              <User className="w-4 h-4 mr-2" />
              <span className="font-medium">{skill.user_name}</span>
            </div>
            <div className="flex items-center text-gray-500 text-xs">
              <Calendar className="w-3 h-3 mr-2" />
              <span>{formatDate(skill.created_at)}</span>
            </div>
          </div>

          <button
            onClick={() => onRequestExchange(skill)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
          >
            <MessageSquare className="w-4 h-4" />
            Request Exchange
          </button>
        </div>
      </div>
    </div>
  );
}
