import { User, Project } from '../../App';
import { ArrowLeft, User as UserIcon, Briefcase, Star, MessageCircle } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

type UserProfileProps = {
  user: User;
  projects: Project[];
};

const roleColors = {
  'student': 'bg-purple-100 text-purple-800',
  'teacher': 'bg-blue-100 text-blue-800',
  'mentor': 'bg-green-100 text-green-800'
};

const roleLabels = {
  'student': 'Студент',
  'teacher': 'Преподаватель',
  'mentor': 'Ментор'
};

const statusColors = {
  'in-progress': 'bg-yellow-100 text-yellow-800',
  'completed': 'bg-green-100 text-green-800',
  'submitted': 'bg-blue-100 text-blue-800'
};

const statusLabels = {
  'in-progress': 'В процессе',
  'completed': 'Завершен',
  'submitted': 'Отправлен'
};

export function UserProfile({ user, projects }: UserProfileProps) {
  const navigate = useNavigate();
  const totalRating = projects.reduce((sum, p) => sum + p.rating, 0);
  const avgRating = projects.length > 0 ? totalRating / projects.length : 0;
  const totalComments = projects.reduce((sum, p) => sum + p.commentsCount, 0);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <button
        onClick={() => navigate('/')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Назад</span>
      </button>

      {/* Profile Header */}
      <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
        <div className="flex items-start gap-6">
          {user.avatar ? (
            <img 
              src={user.avatar} 
              alt={user.name}
              className="w-24 h-24 rounded-full object-cover"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-indigo-100 flex items-center justify-center">
              <UserIcon className="w-12 h-12 text-indigo-600" />
            </div>
          )}

          <div className="flex-1">
            <h1 className="text-gray-900 mb-2">{user.name}</h1>
            <p className="text-gray-600 mb-4">{user.email}</p>
            <span className={`inline-block px-3 py-1 rounded ${roleColors[user.role]}`}>
              {roleLabels[user.role]}
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8 pt-8 border-t border-gray-200">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Briefcase className="w-5 h-5 text-indigo-600" />
              <span className="text-gray-900">{projects.length}</span>
            </div>
            <p className="text-gray-600">Проектов</p>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Star className="w-5 h-5 text-yellow-500" />
              <span className="text-gray-900">{avgRating.toFixed(1)}</span>
            </div>
            <p className="text-gray-600">Средний рейтинг</p>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <MessageCircle className="w-5 h-5 text-blue-600" />
              <span className="text-gray-900">{totalComments}</span>
            </div>
            <p className="text-gray-600">Комментариев</p>
          </div>
        </div>
      </div>

      {/* Projects Section */}
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-gray-900 mb-6">Мои проекты</h2>

        {projects.length > 0 ? (
          <div className="space-y-4">
            {projects.map(project => (
              <Link
                key={project.id}
                to={`/project/${project.id}`}
                className="block border border-gray-200 rounded-lg p-5 hover:border-indigo-500 hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="text-gray-900">{project.title}</h3>
                  <span className={`px-2 py-1 rounded text-sm whitespace-nowrap ${statusColors[project.status]}`}>
                    {statusLabels[project.status]}
                  </span>
                </div>

                <p className="text-gray-600 mb-4 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.slice(0, 4).map(tag => (
                    <span 
                      key={tag}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-sm rounded"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 text-sm rounded">
                      +{project.tags.length - 4}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-6 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span>{project.rating.toFixed(1)}</span>
                    <span className="text-gray-400">({project.ratingsCount})</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle className="w-4 h-4" />
                    <span>{project.commentsCount}</span>
                  </div>
                  <span className="text-gray-400">•</span>
                  <span>{new Date(project.updatedAt).toLocaleDateString('ru-RU')}</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 mb-2">У вас пока нет проектов</p>
            <p className="text-gray-400">Создайте свой первый проект, чтобы поделиться им с сообществом</p>
          </div>
        )}
      </div>
    </div>
  );
}