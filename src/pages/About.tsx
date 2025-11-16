import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-8">About Huawei</h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-muted-foreground mb-8">
                Huawei is a leading global provider of information and communications technology (ICT) 
                infrastructure and smart devices.
              </p>

              <h2 className="text-2xl font-bold mt-12 mb-4">Our Mission</h2>
              <p className="text-muted-foreground mb-6">
                To bring digital to every person, home and organization for a fully connected, 
                intelligent world.
              </p>

              <h2 className="text-2xl font-bold mt-12 mb-4">Innovation</h2>
              <p className="text-muted-foreground mb-6">
                We invest heavily in research and development, with over 110,000 employees dedicated 
                to R&D worldwide. Our commitment to innovation drives us to create cutting-edge 
                technology that transforms industries and improves lives.
              </p>

              <h2 className="text-2xl font-bold mt-12 mb-4">Global Presence</h2>
              <p className="text-muted-foreground mb-6">
                Operating in more than 170 countries and regions, serving more than three billion 
                people around the world.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                <div className="text-center p-6 bg-muted rounded-lg">
                  <div className="text-4xl font-bold text-primary mb-2">207,000+</div>
                  <div className="text-muted-foreground">Employees Worldwide</div>
                </div>
                <div className="text-center p-6 bg-muted rounded-lg">
                  <div className="text-4xl font-bold text-primary mb-2">170+</div>
                  <div className="text-muted-foreground">Countries & Regions</div>
                </div>
                <div className="text-center p-6 bg-muted rounded-lg">
                  <div className="text-4xl font-bold text-primary mb-2">3B+</div>
                  <div className="text-muted-foreground">People Served</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
