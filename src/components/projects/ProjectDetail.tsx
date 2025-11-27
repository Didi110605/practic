import { Project, Comment, User, Rating } from '../../App';
import { CommentSection } from './CommentSection';
import { ArrowLeft, Star, Calendar, User as UserIcon, Edit, Tag } from 'lucide-react';
import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

type ProjectDetailProps = {
  projects: Project[];
  comments: Comment[];
  ratings: Rating[];
  currentUser: User | null;
  onAddComment: (projectId: string, content: string) => void;
  onRate: (projectId: string, value: number) => void;
  onLoginRequired: () => void;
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

export function ProjectDetail({ 
  projects,
  comments, 
  ratings,
  currentUser, 
  onAddComment, 
  onRate,
  onLoginRequired
}: ProjectDetailProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [hoveredRating, setHoveredRating] = useState(0);

  const project = projects.find(p => p.id === id);
  
  if (!project) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm p-8 text-center">
          <h2 className="text-gray-900 mb-4">Проект не найден</h2>
          <Link to="/" className="text-indigo-600 hover:text-indigo-700">
            Вернуться к списку проектов
          </Link>
        </div>
      </div>
    );
  }

  const projectComments = comments.filter(c => c.projectId === id);
  const userRating = currentUser ? ratings.find(r => r.projectId === id && r.userId === currentUser.id) : null;
  const isOwner = currentUser?.id === project.authorId;

  const handleRating = (value: number) => {
    if (!currentUser) {
      onLoginRequired();
      return;
    }
    onRate(project.id, value);
  };

  const handleAddComment = (content: string) => {
    if (!currentUser) {
      onLoginRequired();
      return;
    }
    onAddComment(project.id, content);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <button
        onClick={() => navigate('/')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Назад к проектам</span>
      </button>

      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        {/* Hero Image */}
        {project.imageUrl && (
          <div className="aspect-video w-full overflow-hidden bg-gray-100">
            <img 
              src={project.imageUrl} 
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="p-8">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <span className={`px-3 py-1 rounded text-sm ${statusColors[project.status]}`}>
                  {statusLabels[project.status]}
                </span>
                <span className="text-gray-400">•</span>
                <span className="text-gray-600">{project.category}</span>
              </div>
              <h1 className="text-gray-900 mb-2">{project.title}</h1>
            </div>
            {isOwner && (
              <Link
                to={`/edit/${project.id}`}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                <Edit className="w-4 h-4" />
                <span>Редактировать</span>
              </Link>
            )}
          </div>

          {/* Author Info */}
          <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-200">
            <UserIcon className="w-5 h-5 text-gray-400" />
            <span className="text-gray-900">{project.authorName}</span>
            <span className={`px-2 py-1 rounded text-sm ${roleColors[project.authorRole]}`}>
              {roleLabels[project.authorRole]}
            </span>
            <span className="text-gray-400">•</span>
            <div className="flex items-center gap-1 text-gray-600">
              <Calendar className="w-4 h-4" />
              <span>Создано: {new Date(project.createdAt).toLocaleDateString('ru-RU')}</span>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h2 className="text-gray-900 mb-3">Описание проекта</h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {project.description}
            </p>
          </div>

          {/* Tags */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Tag className="w-5 h-5 text-gray-400" />
              <h3 className="text-gray-900">Технологии</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tags.map(tag => (
                <span 
                  key={tag}
                  className="px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Rating Section */}
          <div className="mb-8 pb-8 border-b border-gray-200">
            <div className="flex items-center gap-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-6 h-6 text-yellow-500 fill-current" />
                  <span className="text-gray-900">
                    {project.rating.toFixed(1)}
                  </span>
                  <span className="text-gray-500">
                    ({project.ratingsCount} {project.ratingsCount === 1 ? 'оценка' : 'оценок'})
                  </span>
                </div>
                <p className="text-sm text-gray-600">Средний рейтинг</p>
              </div>

              {!isOwner && (
                <div className="ml-auto">
                  <p className="text-sm text-gray-600 mb-2">
                    {userRating ? 'Ваша оценка:' : currentUser ? 'Оцените проект:' : 'Войдите, чтобы оценить'}
                  </p>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(value => (
                      <button
                        key={value}
                        onClick={() => handleRating(value)}
                        onMouseEnter={() => setHoveredRating(value)}
                        onMouseLeave={() => setHoveredRating(0)}
                        className="transition-transform hover:scale-110"
                        disabled={!currentUser}
                      >
                        <Star 
                          className={`w-8 h-8 ${
                            value <= (hoveredRating || userRating?.value || 0)
                              ? 'text-yellow-500 fill-current'
                              : 'text-gray-300'
                          } ${!currentUser ? 'cursor-not-allowed' : ''}`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Comments Section */}
          <CommentSection
            comments={projectComments}
            currentUser={currentUser}
            onAddComment={handleAddComment}
          />
        </div>
      </div>
    </div>
  );
}
