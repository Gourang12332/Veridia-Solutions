import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Leaf, ArrowRight } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-2">
              <Leaf className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">Veridia</span>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-muted-foreground hover:text-foreground transition-colors">
                Services
              </a>
              <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
                About
              </a>
              <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
                Features
              </a>
              <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </a>
            </nav>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Get Started</Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[80vh] lg:min-h-[90vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat blur-xs"
          style={{
            backgroundImage: "url('https://www.techadv.com/sites/default/files/styles/blog_header/public/2021-04/side-view-cropped-unrecognizable-business-people-working-common-desk.jpg.jpeg?itok=hP2pgCQl')",
            }}
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 h-full">
          <div className="flex flex-col justify-center min-h-[80vh] lg:min-h-[90vh] py-20">
            <div className="max-w-2xl space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="bg-lime-400 bg-black/60 text-white border-white/30 backdrop-blur-sm">
                  Technology for World
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight text-balance">
                  New Era of Technology
                </h1>
                <p className="text-lg text-white/90 leading-relaxed max-w-lg">
                  Discover our clean Technical solutions for business friendly solutions and sustainable future.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Discover Our Solutions
                </Button>
                <Button
                  size="lg"
                  variant="secondary"
           bg-lime-400        className="border-white/50 text-white hover:bg-black/30 bg-black/20 backdrop-blur-sm"
                >
                  Learn More
                </Button>
              </div>

              <div className="absolute bottom-8 right-8 bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
                <div className="grid grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-2xl font-bold text-foreground">6 mil</div>
                    <div className="text-xs text-muted-foreground">Hours of Service</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">315</div>
                    <div className="text-xs text-muted-foreground">Satisfied</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">120K</div>
                    <div className="text-xs text-muted-foreground">Units of the world</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-muted-foreground">Focusing on quality, we maintain customer trust</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center opacity-60">
            <div className="flex items-center justify-center">
              <Badge variant="secondary" className="bg-lime-400 px-4 py-2">
                E-Commerce
              </Badge>
            </div>
            <div className="flex items-center justify-center">
              <Badge variant="secondary" className="bg-lime-400 px-4 py-2">
                Business
              </Badge>
            </div>
            <div className="flex items-center justify-center">
              <Badge variant="secondary" className="bg-lime-400 px-4 py-2">
                Medical
              </Badge>
            </div>
            <div className="flex items-center justify-center">
              <Badge variant="secondary" className="bg-lime-400 px-4 py-2">
                Automation
              </Badge>
            </div>
            <div className="flex items-center justify-center">
              <Badge variant="secondary" className="bg-lime-400 px-4 py-2">
                Pipelines
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 text-balance">
              Quality First, <span className="text-muted-foreground">World-class delivery every time </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-3 h-3 bg-primary rounded-full mt-2"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Innovation Driven</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Creative problem-solving at scale
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-3 h-3 bg-primary rounded-full mt-2"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Client-Centric</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Aligning with clients’ aspirations
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-3 h-3 bg-primary rounded-full mt-2"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Scalability & Reliability</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Building future-ready tech
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-3 h-3 bg-primary rounded-full mt-2"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Maintenance </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Advanced monitoring and maintenance tools ensure optimal performance of your systems.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-3 h-3 bg-primary rounded-full mt-2"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Enhanced safety</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      All sytems include comprehensive safety features and emergency protocols.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-3 h-3 bg-primary rounded-full mt-2"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Scalable without intelligence</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Our solutions grow with your needs, providing flexible and expandable  systems.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 text-balance">
                  Trusted service, <span className="text-muted-foreground">for your various needs</span>
                </h2>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Learn More</Button>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground">End-to-End Tech Solutions</h3>
                  <p className="text-sm text-muted-foreground">From ideation to deployment</p>
                  <a href="#" className="text-primary text-sm hover:underline">
                    See more
                  </a>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground">Custom Software Development</h3>
                  <p className="text-sm text-muted-foreground">Scalable & reliable systems</p>
                  <a href="#" className="text-primary text-sm hover:underline">
                    See more
                  </a>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground">Cloud & DevOps</h3>
                  <p className="text-sm text-muted-foreground">Modern infrastructure for growth</p>
                  <a href="#" className="text-primary text-sm hover:underline">
                    See more
                  </a>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground">Mobile & Web Apps</h3>
                  <p className="text-sm text-muted-foreground">Seamless digital experiences</p>
                  <a href="#" className="text-primary text-sm hover:underline">
                    See more
                  </a>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
                <img
                  src="https://st2.depositphotos.com/3889193/7828/i/450/depositphotos_78289332-stock-photo-smiling-business-woman-at-work.jpg"
                  alt="Solar panel installation"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Solution Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground text-balance">
                See how we solve problems, <span className="text-muted-foreground">right on target</span>
              </h2>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Badge variant="secondary" className="bg-lime-400 px-3 py-1">
                    Medtronic
                  </Badge>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  We have over twenty-five years of experience in the Technology Sector.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
                <img
                  src="https://img.freepik.com/free-photo/person-working-html-computer_23-2150038853.jpg?semt=ais_incoming&w=740&q=80"
                  alt="Energy monitoring systems"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground text-balance">
              Ready to transform your future?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Join thousands of satisfied customers who have made the switch to Scalable, efficient and smart software solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Get Started Today
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="secondary"
           bg-lime-400      className="border-primary text-primary hover:bg-primary/5 bg-transparent"
              >
                Schedule Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/50 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Leaf className="h-6 w-6 text-primary" />
                <span className="text-lg font-bold text-foreground">Veridia</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Leading the future of technology with innovative solutions for startups and businesses.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Services</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Custom Software Development
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Cloud & DevOps
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Mobile & Web Apps
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                   Tech Consulting
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    News
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-12 pt-8 text-center">
            <p className="text-muted-foreground text-sm">© 2024 Veridia. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
