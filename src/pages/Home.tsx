import { Link } from 'react-router-dom';
import { ArrowRight, Smartphone, Laptop, Tablet, Watch, Headphones, Home as HomeIcon, Wifi, Cloud } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/ProductCard';
import { products, categories } from '@/data/products';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const iconMap: Record<string, any> = {
  Smartphone,
  Laptop,
  Tablet,
  Watch,
  Headphones,
  Home: HomeIcon,
  Wifi,
  Cloud,
};

export default function Home() {
  const featuredProducts = products.slice(0, 8);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-gradient-hero py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
                Huawei P60 Pro
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 animate-fade-in">
                Revolutionary XMAGE camera system. Capture the extraordinary.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in">
                <Button size="lg" className="text-lg">
                  Learn More
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" className="text-lg">
                  Shop Now
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">
              Explore Our Products
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {categories.map((category) => {
                const Icon = iconMap[category.icon];
                return (
                  <Link
                    key={category.id}
                    to={`/products/${category.id}`}
                    className="group"
                  >
                    <div className="bg-muted rounded-lg p-8 text-center transition-all hover:shadow-medium hover:scale-105">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <Icon className="h-8 w-8" />
                      </div>
                      <h3 className="font-semibold">{category.name}</h3>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl font-bold">Featured Products</h2>
              <Button variant="ghost" asChild>
                <Link to="/products/smartphones">
                  View All
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Ecosystem Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Seamless Ecosystem
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Experience the power of HarmonyOS connecting all your devices. 
                One tap. Infinite possibilities.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Smartphone className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Super Device</h3>
                  <p className="text-sm text-muted-foreground">
                    Connect and control devices seamlessly
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Cloud className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Cloud Sync</h3>
                  <p className="text-sm text-muted-foreground">
                    Access your data anywhere, anytime
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <HomeIcon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Smart Home</h3>
                  <p className="text-sm text-muted-foreground">
                    Control your home with ease
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Promo Banner */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Special Holiday Offers</h2>
            <p className="text-lg mb-8 opacity-90">
              Save up to 30% on selected products. Limited time only.
            </p>
            <Button size="lg" variant="secondary">
              Shop Deals
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
