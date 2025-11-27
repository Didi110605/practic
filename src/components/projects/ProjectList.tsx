import { useState, useMemo } from 'react';
import { Project, User } from '../../App';
import { ProjectCard } from './ProjectCard';
import { Search, Filter, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

type ProjectListProps = {
  projects: Project[];
  currentUser: User | null;
  onLoginRequired: () => void;
};

const categories = ['Все категории', 'Веб-разработка', 'Мобильная разработка', 'Искусственный интеллект', 'VR/AR', 'Геймдев'];
const statuses = ['Все статусы', 'in-progress', 'completed', 'submitted'];
const roles = ['Все роли', 'student', 'teacher', 'mentor'];

const statusLabels = {
  'in-progress': 'В процессе',
  'completed': 'Завершен',
  'submitted': 'Отправлен'
};

const roleLabels = {
  'student': 'Студент',
  'teacher': 'Преподаватель',
  'mentor': 'Ментор'
};

export function ProjectList({ projects, currentUser, onLoginRequired }: ProjectListProps) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Все категории');
  const [selectedStatus, setSelectedStatus] = useState('Все статусы');
  const [selectedRole, setSelectedRole] = useState('Все роли');
  const [sortBy, setSortBy] = useState<'newest' | 'rating' | 'comments'>('newest');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProjects = useMemo(() => {
    let filtered = [...projects];

    // Search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.tags.some(tag => tag.toLowerCase().includes(query)) ||
        p.authorName.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategory !== 'Все категории') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Status filter
    if (selectedStatus !== 'Все статусы') {
      filtered = filtered.filter(p => p.status === selectedStatus);
    }

    // Role filter
    if (selectedRole !== 'Все роли') {
      filtered = filtered.filter(p => p.authorRole === selectedRole);
    }

    // Sort
    switch (sortBy) {
      case 'newest':
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'comments':
        filtered.sort((a, b) => b.commentsCount - a.commentsCount);
        break;
    }

    return filtered;
  }, [projects, searchQuery, selectedCategory, selectedStatus, selectedRole, sortBy]);

  const handleCreateProject = () => {
    if (!currentUser) {
      onLoginRequired();
      return;
    }
    navigate('/create');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">EduCollab</h1>
        <p className="text-gray-600">
          Платформа для совместной работы над учебными проектами
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Поиск проектов, тегов, авторов..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
            />
          </div>

          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
              showFilters ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Filter className="w-4 h-4" />
            <span>Фильтры</span>
          </button>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-gray-700 mb-2">Категория</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Статус</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>
                    {status === 'Все статусы' ? status : statusLabels[status as keyof typeof statusLabels]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Роль автора</label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              >
                {roles.map(role => (
                  <option key={role} value={role}>
                    {role === 'Все роли' ? role : roleLabels[role as keyof typeof roleLabels]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Сортировка</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'newest' | 'rating' | 'comments')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              >
                <option value="newest">Сначала новые</option>
                <option value="rating">По рейтингу</option>
                <option value="comments">По комментариям</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Results count */}
      <div className="flex justify-between items-center mb-4">
        <p className="text-gray-600">
          Найдено проектов: {filteredProjects.length}
        </p>
        {!currentUser && (
          <button
            onClick={handleCreateProject}
            className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700"
          >
            <Plus className="w-4 h-4" />
            <span>Создать проект</span>
          </button>
        )}
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map(project => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <p className="text-gray-500 mb-4">Проекты не найдены</p>
          {currentUser && (
            <button
              onClick={handleCreateProject}
              className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              <span>Создать первый проект</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}