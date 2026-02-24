import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, Calendar, Droplet, AlertCircle, Heart, Search } from 'lucide-react'

export default function Home() {
  const services = [
    {
      icon: Users,
      title: 'Find Doctors',
      description: 'Search and connect with qualified healthcare professionals',
      href: '/doctors',
    },
    {
      icon: Calendar,
      title: 'Book Appointments',
      description: 'Schedule appointments at your convenience',
      href: '/appointments',
    },
    {
      icon: Droplet,
      title: 'Blood Bank',
      description: 'Find blood donors and manage blood bank inventory',
      href: '/blood-bank',
    },
    {
      icon: AlertCircle,
      title: 'Emergency Services',
      description: 'Quick access to emergency medical assistance',
      href: '/emergency',
    },
    {
      icon: Heart,
      title: 'Health Records',
      description: 'Access and manage your medical records securely',
      href: '/dashboard',
    },
    {
      icon: Search,
      title: 'Medical Consultation',
      description: 'Get expert medical advice from experienced doctors',
      href: '/appointments',
    },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5" />
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-pretty">
              Quality Healthcare at Your Fingertips
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 text-pretty">
              Connect with top medical professionals, book appointments, and access emergency services all in one platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup">
                <Button size="lg" className="w-full sm:w-auto">
                  Get Started
                </Button>
              </Link>
              <Link href="/doctors">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Explore Doctors
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive healthcare solutions designed for your wellness
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <Link key={service.href} href={service.href}>
                  <Card className="h-full hover:shadow-md transition-shadow cursor-pointer">
                    <CardHeader>
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                        <Icon className="text-primary" size={24} />
                      </div>
                      <CardTitle className="text-xl">{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">
                        {service.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Why Choose Our Platform?
              </h2>
              <ul className="space-y-4">
                {[
                  'Access to verified healthcare professionals',
                  'Secure and private health records',
                  'Easy appointment scheduling',
                  '24/7 emergency services',
                  'Real-time doctor availability',
                  'Blood bank network connectivity',
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg h-64 md:h-96 flex items-center justify-center">
              <div className="text-center">
                <Heart className="w-24 h-24 text-primary mx-auto mb-4 opacity-30" />
                <p className="text-muted-foreground">Your Health, Our Priority</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center bg-gradient-to-r from-primary to-secondary rounded-lg p-12 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-lg mb-8 opacity-90">
              Join thousands of patients who trust our platform for their healthcare needs.
            </p>
            <Link href="/signup">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-gray-100"
              >
                Sign Up Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
