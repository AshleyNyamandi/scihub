import Footer from '../../components/public/Footer';
import { PublicNavbar } from '../../components/public/PublicNavbar';
import { ResourcesPage } from '../resources/ResourcesPage';


export const ExplorePage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <PublicNavbar />
      <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
        <ResourcesPage />
      </main>
      <Footer />
    </div>
  );
};