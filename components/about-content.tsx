import { Users, Target, Award, Heart, Truck, Shield, Headphones } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function AboutContent() {
  const stats = [
    { label: "Happy Customers", value: "50,000+", icon: Users },
    { label: "Products Sold", value: "1M+", icon: Award },
    { label: "Years in Business", value: "10+", icon: Target },
    { label: "Countries Served", value: "25+", icon: Heart },
  ]

  const values = [
    {
      icon: Heart,
      title: "Customer First",
      description:
        "We put our customers at the heart of everything we do, ensuring exceptional service and satisfaction.",
    },
    {
      icon: Award,
      title: "Quality Products",
      description:
        "We carefully curate our product selection to offer only the highest quality items at competitive prices.",
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description:
        "Quick and reliable shipping to get your orders to you as fast as possible, with free shipping on orders over $50.",
    },
    {
      icon: Shield,
      title: "Secure Shopping",
      description:
        "Your privacy and security are our top priorities. Shop with confidence knowing your data is protected.",
    },
  ]

  const team = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      image: "/team-member-ceo-sarah-johnson.jpg",
      description: "Passionate about creating exceptional shopping experiences for our customers.",
    },
    {
      name: "Michael Chen",
      role: "Head of Product",
      image: "/team-member-product-michael-chen.jpg",
      description: "Ensures we offer the best products that meet our customers' needs and expectations.",
    },
    {
      name: "Emily Rodriguez",
      role: "Customer Success",
      image: "/team-member-customer-emily-rodriguez.jpg",
      description: "Dedicated to providing outstanding customer service and support.",
    },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">About ShopHub</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          We're more than just an online store. We're your trusted partner in finding quality products that enhance your
          lifestyle, backed by exceptional service and a commitment to your satisfaction.
        </p>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {stats.map((stat, index) => (
          <Card key={index} className="text-center">
            <CardContent className="pt-6">
              <stat.icon className="w-8 h-8 mx-auto mb-4 text-primary" />
              <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Story Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-foreground">Our Story</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Founded in 2014, ShopHub began as a small startup with a big vision: to create an online shopping
              experience that puts customers first. What started as a passion project has grown into a trusted
              e-commerce platform serving customers worldwide.
            </p>
            <p>
              We believe that shopping should be enjoyable, convenient, and trustworthy. That's why we've built our
              platform with cutting-edge technology, partnered with reliable suppliers, and assembled a team of
              dedicated professionals who share our commitment to excellence.
            </p>
            <p>
              Today, we're proud to offer thousands of quality products across multiple categories, backed by our
              promise of exceptional customer service, fast shipping, and hassle-free returns.
            </p>
          </div>
        </div>
        <div className="relative">
          <img
            src="/about-us-team-office-collaboration.png"
            alt="ShopHub team working together"
            className="w-full h-auto rounded-2xl shadow-lg"
          />
        </div>
      </div>

      {/* Values Section */}
      <div className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Our Values</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            These core values guide everything we do and shape the experience we create for our customers.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <Card key={index} className="text-center h-full">
              <CardContent className="pt-6">
                <value.icon className="w-12 h-12 mx-auto mb-4 text-primary" />
                <h3 className="text-lg font-semibold text-foreground mb-3">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Meet Our Team</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            The passionate people behind ShopHub who work every day to make your shopping experience exceptional.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <Card key={index} className="text-center">
              <CardContent className="pt-6">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-primary/10"
                />
                <h3 className="text-lg font-semibold text-foreground mb-1">{member.name}</h3>
                <p className="text-sm text-primary font-medium mb-3">{member.role}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{member.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Mission Section */}
      <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 lg:p-12 text-center">
        <h2 className="text-3xl font-bold text-foreground mb-6">Our Mission</h2>
        <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mb-8">
          To democratize access to quality products by creating an inclusive, trustworthy, and delightful shopping
          experience that connects customers with the items they love, while supporting businesses and communities
          worldwide.
        </p>
        <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Headphones className="w-4 h-4" />
            <span>24/7 Customer Support</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            <span>Secure Transactions</span>
          </div>
          <div className="flex items-center gap-2">
            <Truck className="w-4 h-4" />
            <span>Fast & Free Shipping</span>
          </div>
        </div>
      </div>
    </div>
  )
}
