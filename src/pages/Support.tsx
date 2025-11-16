import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { HelpCircle, Download, MapPin, FileText } from 'lucide-react';

export default function Support() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl font-bold mb-12">Support Center</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover:shadow-medium transition-shadow cursor-pointer">
              <CardHeader>
                <HelpCircle className="h-8 w-8 text-primary mb-2" />
                <CardTitle>FAQs</CardTitle>
                <CardDescription>Find answers to common questions</CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-medium transition-shadow cursor-pointer">
              <CardHeader>
                <Download className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Downloads</CardTitle>
                <CardDescription>Software, drivers & manuals</CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-medium transition-shadow cursor-pointer">
              <CardHeader>
                <MapPin className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Service Centers</CardTitle>
                <CardDescription>Find service centers near you</CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-medium transition-shadow cursor-pointer">
              <CardHeader>
                <FileText className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Warranty</CardTitle>
                <CardDescription>Check warranty status</CardDescription>
              </CardHeader>
            </Card>
          </div>

          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-6">Popular Support Topics</h2>
            <div className="space-y-4">
              {[
                'How to update HarmonyOS',
                'Battery optimization tips',
                'Camera troubleshooting',
                'Warranty claim process',
                'Data transfer guide',
              ].map((topic, index) => (
                <div key={index} className="p-4 border rounded-lg hover:border-primary cursor-pointer transition-colors">
                  {topic}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
