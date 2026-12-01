import { Route, Routes } from "react-router-dom";
import { AdminDashboardPage } from "./pages/admin/AdminDashboardPage";
import { AdminLayout } from "./pages/admin/AdminLayout";
import { AdminLoginPage } from "./pages/admin/AdminLoginPage";
import { CertificationsManagerPage } from "./pages/admin/CertificationsManagerPage";
import { CustomSectionsManagerPage } from "./pages/admin/CustomSectionsManagerPage";
import { EducationManagerPage } from "./pages/admin/EducationManagerPage";
import { EnquiriesManagerPage } from "./pages/admin/EnquiriesManagerPage";
import { ExperienceManagerPage } from "./pages/admin/ExperienceManagerPage";
import { MediaLibraryPage } from "./pages/admin/MediaLibraryPage";
import { ProfileManagerPage } from "./pages/admin/ProfileManagerPage";
import { ProjectsManagerPage } from "./pages/admin/ProjectsManagerPage";
import { SecurityManagerPage } from "./pages/admin/SecurityManagerPage";
import { ServicesManagerPage } from "./pages/admin/ServicesManagerPage";
import { SettingsManagerPage } from "./pages/admin/SettingsManagerPage";
import { SkillsManagerPage } from "./pages/admin/SkillsManagerPage";
import { HomePage } from "./pages/public/HomePage";
import { ProjectDetailPage } from "./pages/public/ProjectDetailPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/projects/:slug" element={<ProjectDetailPage />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboardPage />} />
        <Route path="profile" element={<ProfileManagerPage />} />
        <Route path="skills" element={<SkillsManagerPage />} />
        <Route path="projects" element={<ProjectsManagerPage />} />
        <Route path="services" element={<ServicesManagerPage />} />
        <Route path="experience" element={<ExperienceManagerPage />} />
        <Route path="education" element={<EducationManagerPage />} />
        <Route path="certifications" element={<CertificationsManagerPage />} />
        <Route path="custom-sections" element={<CustomSectionsManagerPage />} />
        <Route path="media" element={<MediaLibraryPage />} />
        <Route path="enquiries" element={<EnquiriesManagerPage />} />
        <Route path="settings" element={<SettingsManagerPage />} />
        <Route path="security" element={<SecurityManagerPage />} />
      </Route>
    </Routes>
  );
}
