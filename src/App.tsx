import { AdminLoginGate } from './components/AdminLoginGate';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { StudioProvider, useStudio } from './context/StudioContext';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { HomePage } from './pages/HomePage';
import { LedSizesPage } from './pages/LedSizesPage';
import { PatternGalleryPage } from './pages/PatternGalleryPage';
import { PixelDesignerPage } from './pages/PixelDesignerPage';
import { PublicPatternViewerPage } from './pages/PublicPatternViewerPage';
import { ScreenshotUploadPage } from './pages/ScreenshotUploadPage';
import { VideoGalleryPage } from './pages/VideoGalleryPage';

function ActiveScreen() {
  const { route, isAdmin } = useStudio();

  switch (route) {
    case 'home':
      return <HomePage />;
    case 'designer':
      return <PixelDesignerPage />;
    case 'sizes':
      return <LedSizesPage />;
    case 'gallery':
      return <PatternGalleryPage />;
    case 'viewer':
      return <PublicPatternViewerPage />;
    case 'videos':
      return <VideoGalleryPage />;
    case 'admin':
      return isAdmin ? <AdminDashboardPage /> : <AdminLoginGate />;
    case 'screenshot-upload':
      return isAdmin ? <ScreenshotUploadPage /> : <AdminLoginGate />;
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <StudioProvider>
        <Layout>
          <ActiveScreen />
        </Layout>
      </StudioProvider>
    </ErrorBoundary>
  );
}
