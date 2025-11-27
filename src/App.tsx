import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { ProjectList } from './components/projects/ProjectList';
import { ProjectDetail } from './components/projects/ProjectDetail';
import { CreateProject } from './components/projects/CreateProject';
import { UserProfile } from './components/profile/UserProfile';
import { LoginModal } from './components/auth/LoginModal';
import { RegisterModal } from './components/auth/RegisterModal';

export type User = {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher' | 'mentor';
  avatar?: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  category: string;
  authorId: string;
  authorName: string;
  authorRole: 'student' | 'teacher' | 'mentor';
  createdAt: string;
  updatedAt: string;
  tags: string[];
  status: 'in-progress' | 'completed' | 'submitted';
  rating: number;
  ratingsCount: number;
  commentsCount: number;
  imageUrl?: string;
};

export type Comment = {
  id: string;
  projectId: string;
  authorId: string;
  authorName: string;
  authorRole: 'student' | 'teacher' | 'mentor';
  content: string;
  createdAt: string;
};

export type Rating = {
  projectId: string;
  userId: string;
  value: number;
};

function AppContent() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  // Mock data
  const [projects, setProjects] = useState<Project[]>([

    {
      id: '2',
      title: 'Платформа для онлайн-курсов',
      description: 'Веб-платформа для создания и прохождения онлайн-курсов с видеолекциями, тестами и сертификатами.',
      category: 'Веб-разработка',
      authorId: '2',
      authorName: 'Дмитрий Петров',
      authorRole: 'teacher',
      createdAt: '2025-11-15',
      updatedAt: '2025-11-26',
      tags: ['React', 'Node.js', 'PostgreSQL'],
      status: 'completed',
      rating: 4.8,
      ratingsCount: 24,
      commentsCount: 15,
      imageUrl: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&q=80'
    },
    {
      id: '3',
      title: 'AI-ассистент для студентов',
      description: 'Чат-бот на основе машинного обучения для помощи студентам в решении учебных задач и подготовке к экзаменам.',
      category: 'Искусственный интеллект',
      authorId: '3',
      authorName: 'Елена Смирнова',
      authorRole: 'mentor',
      createdAt: '2025-11-10',
      updatedAt: '2025-11-27',
      tags: ['Python', 'TensorFlow', 'NLP'],
      status: 'completed',
      rating: 4.9,
      ratingsCount: 35,
      commentsCount: 22,
      imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80'
    },
    {
      id: '4',
      title: 'Система управления проектами',
      description: 'Инструмент для управления учебными проектами с канбан-досками, календарем и трекингом времени.',
      category: 'Веб-разработка',
      authorId: '4',
      authorName: 'Максим Козлов',
      authorRole: 'student',
      createdAt: '2025-11-18',
      updatedAt: '2025-11-24',
      tags: ['Vue.js', 'Express', 'MongoDB'],
      status: 'submitted',
      rating: 4.3,
      ratingsCount: 9,
      commentsCount: 6,
      imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80'
    },
    {
      id: '5',
      title: 'VR-лаборатория по химии',
      description: 'Виртуальная лаборатория для проведения химических экспериментов в безопасной среде.',
      category: 'VR/AR',
      authorId: '5',
      authorName: 'Ольга Васильева',
      authorRole: 'teacher',
      createdAt: '2025-11-12',
      updatedAt: '2025-11-23',
      tags: ['Unity', 'C#', 'Oculus SDK'],
      status: 'in-progress',
      rating: 4.6,
      ratingsCount: 18,
      commentsCount: 11,
      imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80'
    }
  ]);

  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      projectId: '1',
      authorId: '2',
      authorName: 'Дмитрий Петров',
      authorRole: 'teacher',
      content: 'Отличная идея! Предлагаю добавить функцию распознавания речи для практики произношения.',
      createdAt: '2025-11-21T10:30:00Z'
    },
    {
      id: '2',
      projectId: '1',
      authorId: '3',
      authorName: 'Елена Смирнова',
      authorRole: 'mentor',
      content: 'Обратите внимание на архитектуру данных. Рекомендую изучить Redux для управления состоянием.',
      createdAt: '2025-11-22T14:15:00Z'
    }
  ]);

  const [ratings, setRatings] = useState<Rating[]>([]);

  const handleLogin = (email: string, password: string) => {
    // Mock login
    const mockUser: User = {
      id: 'current-user',
      name: 'DI',
      email: email,
      role: 'student',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80'
    };
    setCurrentUser(mockUser);
    setShowLoginModal(false);
  };

  const handleRegister = (name: string, email: string, password: string, role: 'student' | 'teacher' | 'mentor') => {
    // Mock register
    const mockUser: User = {
      id: 'current-user',
      name: name,
      email: email,
      role: role,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80'
    };
    setCurrentUser(mockUser);
    setShowRegisterModal(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleSaveProject = (project: Omit<Project, 'id' | 'authorId' | 'authorName' | 'authorRole' | 'createdAt' | 'updatedAt' | 'rating' | 'ratingsCount' | 'commentsCount'>, isEdit: boolean, projectId?: string) => {
    if (!currentUser) return;

    if (isEdit && projectId) {
      setProjects(prev => prev.map(p => 
        p.id === projectId 
          ? { ...p, ...project, updatedAt: new Date().toISOString().split('T')[0] }
          : p
      ));
      return projectId;
    } else {
      const newProject: Project = {
        ...project,
        id: Date.now().toString(),
        authorId: currentUser.id,
        authorName: currentUser.name,
        authorRole: currentUser.role,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
        rating: 0,
        ratingsCount: 0,
        commentsCount: 0
      };
      setProjects(prev => [newProject, ...prev]);
      return newProject.id;
    }
  };

  const handleAddComment = (projectId: string, content: string) => {
    if (!currentUser) return;

    const newComment: Comment = {
      id: Date.now().toString(),
      projectId,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorRole: currentUser.role,
      content,
      createdAt: new Date().toISOString()
    };

    setComments(prev => [...prev, newComment]);
    setProjects(prev => prev.map(p => 
      p.id === projectId 
        ? { ...p, commentsCount: p.commentsCount + 1 }
        : p
    ));
  };

  const handleRateProject = (projectId: string, value: number) => {
    if (!currentUser) return;

    const existingRating = ratings.find(r => r.projectId === projectId && r.userId === currentUser.id);
    
    if (existingRating) {
      setRatings(prev => prev.map(r => 
        r.projectId === projectId && r.userId === currentUser.id
          ? { ...r, value }
          : r
      ));
    } else {
      setRatings(prev => [...prev, { projectId, userId: currentUser.id, value }]);
    }

    // Recalculate project rating
    const projectRatings = ratings.filter(r => r.projectId === projectId);
    if (!existingRating) {
      projectRatings.push({ projectId, userId: currentUser.id, value });
    } else {
      const index = projectRatings.findIndex(r => r.userId === currentUser.id);
      projectRatings[index] = { projectId, userId: currentUser.id, value };
    }

    const avgRating = projectRatings.reduce((sum, r) => sum + r.value, 0) / projectRatings.length;

    setProjects(prev => prev.map(p => 
      p.id === projectId 
        ? { ...p, rating: avgRating, ratingsCount: projectRatings.length }
        : p
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar 
        currentUser={currentUser}
        onLogin={() => setShowLoginModal(true)}
        onLogout={handleLogout}
      />

      <main>
        <Routes>
          <Route 
            path="/" 
            element={
              <ProjectList 
                projects={projects}
                currentUser={currentUser}
                onLoginRequired={() => setShowLoginModal(true)}
              />
            } 
          />
          
          <Route 
            path="/project/:id" 
            element={
              <ProjectDetail
                projects={projects}
                comments={comments}
                ratings={ratings}
                currentUser={currentUser}
                onAddComment={handleAddComment}
                onRate={handleRateProject}
                onLoginRequired={() => setShowLoginModal(true)}
              />
            } 
          />
          
          <Route 
            path="/create" 
            element={
              currentUser ? (
                <CreateProject
                  onSave={handleSaveProject}
                  currentUser={currentUser}
                />
              ) : (
                <Navigate to="/" replace />
              )
            } 
          />
          
          <Route 
            path="/edit/:id" 
            element={
              currentUser ? (
                <CreateProject
                  projects={projects}
                  onSave={handleSaveProject}
                  currentUser={currentUser}
                />
              ) : (
                <Navigate to="/" replace />
              )
            } 
          />
          
          <Route 
            path="/profile" 
            element={
              currentUser ? (
                <UserProfile
                  user={currentUser}
                  projects={projects.filter(p => p.authorId === currentUser.id)}
                />
              ) : (
                <Navigate to="/" replace />
              )
            } 
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {showLoginModal && (
        <LoginModal
          onLogin={handleLogin}
          onClose={() => setShowLoginModal(false)}
          onSwitchToRegister={() => {
            setShowLoginModal(false);
            setShowRegisterModal(true);
          }}
        />
      )}

      {showRegisterModal && (
        <RegisterModal
          onRegister={handleRegister}
          onClose={() => setShowRegisterModal(false)}
          onSwitchToLogin={() => {
            setShowRegisterModal(false);
            setShowLoginModal(true);
          }}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
