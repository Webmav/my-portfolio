import { 
  Route, 
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider
} from 'react-router-dom';
import { SkeletonTheme } from 'react-loading-skeleton';
import { SpeedInsights } from '@vercel/speed-insights/react'
import { Analytics } from '@vercel/analytics/react'

import MainLayout from './layouts/MainLayout';
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ProjectPage from './pages/ProjectPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from "./pages/NotFoundPage";
import ServicePage from './pages/ServicesPage';
import AiPage from './pages/AiPage';
import PackagesPage from './pages/PackagesPage';

export default function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<MainLayout />} >
        <Route path="/" element={<HomePage />}/>
        <Route path="/projects" element={<ProjectPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/services" element={<ServicePage />} />
        <Route path='/ai' element={<AiPage />} />
        <Route path='/packages' element={<PackagesPage />} />

        <Route path="*" element={<NotFoundPage />}/>
      </Route>
    )
  )

  return (
  <>
    <SkeletonTheme baseColor='#313131' highlightColor='#525252'>
      <RouterProvider router={router} />
    </SkeletonTheme>

    <Analytics />
    <SpeedInsights />
  </>
  ) 
}


//All hover to focus
//_blank to all href
