import { Routes, Route } from 'react-router';
import { ThemeProvider } from '@/components/theme-provider';
import Layout from '@/components/layout';
import Home from '@/pages/Home';
import Analyzer from '@/pages/Analyzer';
import Optimizer from '@/pages/Optimizer';
import Models from '@/pages/Models';
import Dashboard from '@/pages/Dashboard';
import ApiDocs from '@/pages/ApiDocs';
import Settings from '@/pages/Settings';

export default function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="tokenai-theme">
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/analyzer" element={<Analyzer />} />
          <Route path="/optimizer" element={<Optimizer />} />
          <Route path="/models" element={<Models />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/api-docs" element={<ApiDocs />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </ThemeProvider>
  );
}
