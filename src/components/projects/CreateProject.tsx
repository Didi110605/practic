import { useState, useEffect } from 'react';
import { Project, User } from '../../App';
import { ArrowLeft, X } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';

type CreateProjectProps = {
  projects?: Project[];
  onSave: (project: Omit<Project, 'id' | 'authorId' | 'authorName' | 'authorRole' | 'createdAt' | 'updatedAt' | 'rating' | 'ratingsCount' | 'commentsCount'>, isEdit: boolean, projectId?: string) => string | void;
  currentUser: User;
};

const categories = [
  'Веб-разработка',
  'Мобильная разработка',
  'Искусственный интеллект',
  'VR/AR',
  'Геймдев',
  'Data Science',
  'DevOps',
  'Кибербезопасность'
];

const statuses = ['in-progress', 'completed', 'submitted'] as const;

const statusLabels = {
  'in-progress': 'В процессе',
  'completed': 'Завершен',
  'submitted': 'Отправлен'
};

export function CreateProject({ projects, onSave, currentUser }: CreateProjectProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = !!id;
  const project = isEdit && projects ? projects.find(p => p.id === id) : undefined;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [status, setStatus] = useState<'in-progress' | 'completed' | 'submitted'>('in-progress');
  const [imageUrl, setImageUrl] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    if (project) {
      setTitle(project.title);
      setDescription(project.description);
      setCategory(project.category);
      setStatus(project.status);
      setImageUrl(project.imageUrl || '');
      setTags(project.tags);
    }
  }, [project]);

  // Check if user owns the project when editing
  useEffect(() => {
    if (isEdit && project && project.authorId !== currentUser.id) {
      navigate('/');
    }
  }, [isEdit, project, currentUser.id, navigate]);

  const handleAddTag = () => {
    const trimmedTag = tagInput.trim();
    if (trimmedTag && !tags.includes(trimmedTag)) {
      setTags([...tags, trimmedTag]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleTagInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (title.trim() && description.trim() && tags.length > 0) {
      const result = onSave(
        {
          title: title.trim(),
          description: description.trim(),
          category,
          status,
          imageUrl: imageUrl.trim() || undefined,
          tags
        },
        isEdit,
        project?.id
      );

      // Navigate to project detail or home
      if (isEdit) {
        navigate(`/project/${project?.id}`);
      } else if (typeof result === 'string') {
        navigate(`/project/${result}`);
      } else {
        navigate('/');
      }
    }
  };

  const handleCancel = () => {
    if (isEdit && project) {
      navigate(`/project/${project.id}`);
    } else {
      navigate('/');
    }
  };

  const isFormValid = title.trim() && description.trim() && tags.length > 0;

  if (isEdit && !project) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm p-8 text-center">
          <h2 className="text-gray-900 mb-4">Проект не найден</h2>
          <button onClick={() => navigate('/')} className="text-indigo-600 hover:text-indigo-700">
            Вернуться к списку проектов
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <button
        onClick={handleCancel}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Отмена</span>
      </button>

      <div className="bg-white rounded-lg shadow-sm p-8">
        <h1 className="text-gray-900 mb-8">
          {isEdit ? 'Редактировать проект' : 'Создать новый проект'}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label htmlFor="title" className="block text-gray-900 mb-2">
              Название проекта *
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              placeholder="Введите название проекта"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-gray-900 mb-2">
              Описание проекта *
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={6}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none"
              placeholder="Опишите ваш проект: цели, задачи, особенности..."
              required
            />
            <p className="text-sm text-gray-500 mt-1">
              {description.length} символов
            </p>
          </div>

          {/* Category and Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="category" className="block text-gray-900 mb-2">
                Категория *
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                required
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="status" className="block text-gray-900 mb-2">
                Статус *
              </label>
              <select
                id="status"
                value={status}
                onChange={(e) => setStatus(e.target.value as 'in-progress' | 'completed' | 'submitted')}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                required
              >
                {statuses.map(s => (
                  <option key={s} value={s}>{statusLabels[s]}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Image URL */}
          <div>
            <label htmlFor="imageUrl" className="block text-gray-900 mb-2">
              URL изображения
            </label>
            <input
              type="url"
              id="imageUrl"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              placeholder="https://example.com/image.jpg"
            />
            {imageUrl && (
              <div className="mt-3">
                <img 
                  src={imageUrl} 
                  alt="Preview" 
                  className="w-full max-w-md h-48 object-cover rounded-lg"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            )}
          </div>

          {/* Tags */}
          <div>
            <label htmlFor="tags" className="block text-gray-900 mb-2">
              Технологии и инструменты *
            </label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                id="tags"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleTagInputKeyDown}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                placeholder="Например: React, TypeScript, Node.js"
              />
              <button
                type="button"
                onClick={handleAddTag}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Добавить
              </button>
            </div>
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {tags.map(tag => (
                  <span 
                    key={tag}
                    className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="hover:text-indigo-900"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </span>
                ))}
              </div>
            )}
            {tags.length === 0 && (
              <p className="text-sm text-gray-500">
                Добавьте хотя бы один тег
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-6 border-t border-gray-200">
            <button
              type="submit"
              disabled={!isFormValid}
              className="flex-1 bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isEdit ? 'Сохранить изменения' : 'Создать проект'}
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Отмена
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
