import { useEffect, useState } from 'react';
import { Plus, Sparkles, Search, Filter, Mail } from 'lucide-react';
import { SkillCard } from './SkillCard';
import { AddSkillModal } from './AddSkillModal';
import { RequestExchangeModal } from './RequestExchangeModal';
import { RequestsView } from './RequestsView';
import { skillService } from '../lib/skillService';
import type { Database } from '../lib/database.types';

type Skill = Database['public']['Tables']['skills']['Row'];

export function Dashboard() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [filteredSkills, setFilteredSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [activeView, setActiveView] = useState<'skills' | 'requests'>('skills');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    'Programming',
    'Design',
    'Writing',
    'Music',
    'Languages',
    'Cooking',
    'Photography',
    'Marketing',
    'Business',
    'Teaching',
    'Other',
  ];

  const loadSkills = async () => {
    setLoading(true);
    try {
      const data = await skillService.getAllSkills();
      setSkills(data);
      setFilteredSkills(data);
    } catch (error) {
      console.error('Error loading skills:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSkills();
  }, []);

  useEffect(() => {
    let filtered = skills;

    if (selectedCategory !== 'All') {
      filtered = filtered.filter((skill) => skill.category === selectedCategory);
    }

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (skill) =>
          skill.skill_title.toLowerCase().includes(term) ||
          skill.description.toLowerCase().includes(term) ||
          skill.user_name.toLowerCase().includes(term)
      );
    }

    setFilteredSkills(filtered);
  }, [searchTerm, selectedCategory, skills]);

  const handleAddSkill = async (skillData: {
    user_name: string;
    skill_title: string;
    description: string;
    category: string;
  }) => {
    await skillService.addSkill(skillData);
    await loadSkills();
  };

  const handleRequestExchange = (skill: Skill) => {
    setSelectedSkill(skill);
    setIsRequestModalOpen(true);
  };

  const handleSubmitRequest = async (requestData: {
    skill_id: string;
    requester_name: string;
    requester_email: string;
    message: string;
  }) => {
    await skillService.createRequest(requestData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-blue-600 to-teal-500 p-3 rounded-xl">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Skill Exchange</h1>
                <p className="text-gray-600 text-sm">Share skills, learn together, grow as a community</p>
              </div>
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg font-medium"
            >
              <Plus className="w-5 h-5" />
              Add Your Skill
            </button>
          </div>

          <div className="flex gap-4 border-b border-gray-200">
            <button
              onClick={() => setActiveView('skills')}
              className={`pb-3 px-2 font-semibold transition-colors ${
                activeView === 'skills'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Browse Skills
            </button>
            <button
              onClick={() => setActiveView('requests')}
              className={`pb-3 px-2 font-semibold transition-colors flex items-center gap-2 ${
                activeView === 'requests'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Mail className="w-4 h-4" />
              Exchange Requests
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeView === 'skills' ? (
          <>
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search skills, people, or descriptions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="pl-11 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white cursor-pointer min-w-[200px]"
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-sm">
                <p className="text-gray-600">
                  Showing <span className="font-semibold">{filteredSkills.length}</span> skill
                  {filteredSkills.length !== 1 ? 's' : ''}
                  {selectedCategory !== 'All' && (
                    <span> in <span className="font-semibold">{selectedCategory}</span></span>
                  )}
                </p>
                {(searchTerm || selectedCategory !== 'All') && (
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedCategory('All');
                    }}
                    className="text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : filteredSkills.length === 0 ? (
              <div className="text-center py-20">
                <Sparkles className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  {searchTerm || selectedCategory !== 'All'
                    ? 'No skills found'
                    : 'No skills yet'}
                </h3>
                <p className="text-gray-500 mb-6">
                  {searchTerm || selectedCategory !== 'All'
                    ? 'Try adjusting your search or filters'
                    : 'Be the first to share your skills with the community!'}
                </p>
                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  <Plus className="w-5 h-5" />
                  Add Your First Skill
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredSkills.map((skill) => (
                  <SkillCard
                    key={skill.id}
                    skill={skill}
                    onRequestExchange={handleRequestExchange}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          <RequestsView />
        )}
      </main>

      <AddSkillModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={handleAddSkill}
      />

      <RequestExchangeModal
        isOpen={isRequestModalOpen}
        skill={selectedSkill}
        onClose={() => {
          setIsRequestModalOpen(false);
          setSelectedSkill(null);
        }}
        onSubmit={handleSubmitRequest}
      />
    </div>
  );
}
