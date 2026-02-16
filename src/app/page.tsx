import PageHeader from '@/components/page-header';
import PneumoniaChecker from '@/components/pneumonia-checker';
import PerformanceMetrics from '@/components/performance-metrics';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        <div className="space-y-16">
          <PneumoniaChecker />
          <PerformanceMetrics />
        </div>
      </main>
    </div>
  );
}
