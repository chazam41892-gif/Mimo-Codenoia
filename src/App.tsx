import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import DashboardPage from './pages/DashboardPage';
import QuestsPage from './pages/QuestsPage';
import SkillTreePage from './pages/SkillTreePage';
import BossBattlePage from './pages/BossBattlePage';
import LandingPage from './pages/LandingPage';
import InventoryPage from './pages/InventoryPage';
import AchievementsPage from './pages/AchievementsPage';
import SettingsPage from './pages/SettingsPage';
import ProjectBuilderPage from './pages/ProjectBuilderPage';
import CommunityPage from './pages/CommunityPage';
import VoiceModePage from './pages/VoiceModePage';
import LoginPage from './pages/LoginPage';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/welcome" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        
        <Route path="/" element={<MainLayout><DashboardPage /></MainLayout>} />
        <Route path="/quests" element={<MainLayout><QuestsPage /></MainLayout>} />
        <Route path="/bosses" element={<MainLayout><BossBattlePage /></MainLayout>} />
        <Route path="/skill-tree" element={<MainLayout><SkillTreePage /></MainLayout>} />
        <Route path="/inventory" element={<MainLayout><InventoryPage /></MainLayout>} />
        <Route path="/hall-of-fame" element={<MainLayout><AchievementsPage /></MainLayout>} />
        <Route path="/settings" element={<MainLayout><SettingsPage /></MainLayout>} />
        <Route path="/projects" element={<MainLayout><ProjectBuilderPage /></MainLayout>} />
        <Route path="/community" element={<MainLayout><CommunityPage /></MainLayout>} />
        <Route path="/voice" element={<MainLayout><VoiceModePage /></MainLayout>} />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
