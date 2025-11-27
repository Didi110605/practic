import { Project } from '../../App';
import { Star, MessageCircle, Calendar, User } from 'lucide-react';
import { Link } from 'react-router-dom';

type ProjectCardProps = {
  project: Project;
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

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link 
      to={`/project/${project.id}`}
      className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden group block"
    >
      {/* Image */}
      {project.imageUrl && (
        <div className="aspect-video overflow-hidden bg-gray-100">
          <img 
            src={project.imageUrl} 
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <h3 className="text-gray-900 line-clamp-2 group-hover:text-indigo-600 transition-colors">
            {project.title}
          </h3>
          <span className={`px-2 py-1 rounded text-xs whitespace-nowrap ${statusColors[project.status]}`}>
            {statusLabels[project.status]}
          </span>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm line-clamp-2 mb-4">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.slice(0, 3).map(tag => (
            <span 
              key={tag}
              className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
              +{project.tags.length - 3}
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span>{project.rating.toFixed(1)}</span>
              <span className="text-gray-400">({project.ratingsCount})</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageCircle className="w-4 h-4" />
              <span>{project.commentsCount}</span>
            </div>
          </div>
        </div>

        {/* Author */}
        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100">
          <User className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-700">{project.authorName}</span>
          <span className={`ml-auto px-2 py-0.5 rounded text-xs ${roleColors[project.authorRole]}`}>
            {roleLabels[project.authorRole]}
          </span>
        </div>

        {/* Date */}
        <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
          <Calendar className="w-3 h-3" />
          <span>Обновлено: {new Date(project.updatedAt).toLocaleDateString('ru-RU')}</span>
        </div>
      </div>
    </Link>
  );
}