import Image from 'next/image';
import Header from './components/Header';
import Button from './components/Button';
import ServiceCard from './components/ServiceCard';
import TestimonialCard from './components/TestimonialCard';
import PricingCard from './components/PricingCard';
import FAQItem from './components/FAQItem';
import Footer from './components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-screen bg-gradient-to-b from-[#1e1e1e] via-black to-black pt-32 pb-20">
        <div className="container-custom">
          {/* Decorative blur effects */}
          <div className="absolute top-20 left-10 w-40 h-40 rounded-full bg-[#a5f60a]/5 blur-[64px]" />
          <div className="absolute bottom-20 right-20 w-32 h-32 rounded-full bg-[#a5f60a]/10 blur-[64px]" />
          
          {/* Decorative icons */}
          <div className="absolute top-40 right-1/4">
            <Image 
              src="/icons/circle-outline.svg" 
              alt="" 
              width={15} 
              height={15}
              style={{ filter: 'brightness(0) saturate(100%) invert(82%) sepia(89%) saturate(1352%) hue-rotate(25deg) brightness(103%) contrast(96%)' }}
            />
          </div>
          <div className="absolute top-32 right-20">
            <Image 
              src="/icons/star-outline.svg" 
              alt="" 
              width={29} 
              height={28}
              style={{ filter: 'brightness(0) saturate(100%) invert(82%) sepia(89%) saturate(1352%) hue-rotate(25deg) brightness(103%) contrast(96%)' }}
            />
          </div>
          
          {/* Hero content */}
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-6xl md:text-7xl font-bold leading-tight mb-8">
              <span className="text-white">Bringing Your</span><br />
              <span className="text-white">Dream Into </span>
              <span className="text-[#a5f60a]">Reality</span>
            </h1>
            <p className="text-lg text-[#8e8e8e] mb-2 max-w-2xl mx-auto">
              We innovate products and ensure sustainable long-term growth
            </p>
            <p className="text-lg text-[#8e8e8e] mb-10 max-w-2xl mx-auto">
              for your business through powerful Webflow websites.
            </p>
            <Button>Book A Meeting</Button>
            
            {/* Plus icon */}
            <div className="flex justify-center mt-16 mb-4">
              <Image 
                src="/icons/plus-thin.svg" 
                alt="" 
                width={16} 
                height={16}
                style={{ filter: 'brightness(0) saturate(100%) invert(82%) sepia(89%) saturate(1352%) hue-rotate(25deg) brightness(103%) contrast(96%)' }}
              />
            </div>
            
            {/* Trusted brands */}
            <div className="mt-12">
              <div className="flex items-center justify-center gap-2 mb-6">
                <div className="h-px w-20 bg-[#3c3c3c]" />
                <span className="text-xs text-[#8e8e8e] tracking-wider">TRUSTED BY AMAZING BRANDS</span>
                <div className="h-px w-20 bg-[#3c3c3c]" />
              </div>
              
              <div className="bg-[#1e1e1e]/50 backdrop-blur-lg border border-[#3c3c3c] rounded-lg py-6 px-8 max-w-3xl mx-auto">
                <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
                  <div className="flex items-center gap-2.5">
                    <Image src="/icons/layers-logo.svg" alt="Layers" width={20} height={20} />
                    <span className="text-sm text-[#8e8e8e] leading-none">Layers</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="bg-[#8e8e8e] rounded-sm p-1 flex items-center justify-center">
                      <Image src="/icons/quotient-logo.svg" alt="Quotient" width={20} height={20} />
                    </div>
                    <span className="text-sm text-[#8e8e8e] leading-none">Quotient</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Image src="/icons/circoolos-logo.svg" alt="Circoolos" width={17} height={17} />
                    <span className="text-sm text-[#8e8e8e] leading-none">Circoolos</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Image src="/icons/hourglass-logo.svg" alt="Hourglass" width={20} height={20} />
                    <span className="text-sm text-[#8e8e8e] leading-none">Hourglass</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="bg-[#8e8e8e] rounded-sm p-1 flex items-center justify-center">
                      <Image src="/icons/commandr-logo.svg" alt="Command+R" width={17} height={17} />
                    </div>
                    <span className="text-sm text-[#8e8e8e] leading-none">Command+R</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <section id="process" className="py-20 bg-[#1e1e1e]/30">
        <div className="container-custom">
          <div className="text-center mb-4">
            <span className="text-xs text-[#a5f60a] tracking-wider font-normal">HOW WE WORK</span>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-5xl font-bold text-white leading-tight">
                Get a dedicated design team at fraction of the cost.
              </h2>
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-lg text-[#8e8e8e] leading-relaxed mb-6">
                Grow your brand with high-quality design for a flat monthly fee. Work with senior designers. Subscribe and make as many requests as you need - no limits.
              </p>
              <div>
                <Button>See Pricing</Button>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="h-px w-full bg-[#3c3c3c] mb-12" />
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-[#a5f60a] flex items-center justify-center mx-auto mb-6">
                <Image 
                  src="/icons/rocket.svg" 
                  alt="" 
                  width={32} 
                  height={32}
                  className="w-8 h-8"
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Subscribe & get started</h3>
              <p className="text-sm text-[#8e8e8e] leading-relaxed">
                Submit as many design tasks as you need without worrying about individual project fees.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-[#a5f60a] flex items-center justify-center mx-auto mb-6">
                <Image 
                  src="/icons/pen-edit.svg" 
                  alt="" 
                  width={32} 
                  height={32}
                  className="w-8 h-8"
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Polished designs - on time</h3>
              <p className="text-sm text-[#8e8e8e] leading-relaxed">
                Our designers get to work to deliver your request. Receive your design within a few days.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-[#a5f60a] flex items-center justify-center mx-auto mb-6">
                <Image 
                  src="/icons/refresh-arrows.svg" 
                  alt="" 
                  width={29} 
                  height={26}
                  className="w-7 h-7"
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Revisions made simple</h3>
              <p className="text-sm text-[#8e8e8e] leading-relaxed">
                Dislike designs, prompt replies and as many revisions as you need.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20">
        <div className="container-custom">
          <div className="text-center mb-4">
            <span className="text-xs text-[#a5f60a] tracking-wider font-normal">OUR SERVICES</span>
          </div>
          <h2 className="text-5xl font-bold text-white text-center mb-6">What We Do Best</h2>
          <p className="text-lg text-[#8e8e8e] text-center max-w-3xl mx-auto mb-16">
            From concept to launch, we provide comprehensive design solutions that drive results and exceed expectations.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6">
            <ServiceCard
              icon="/icons/monitor-desktop.svg"
              title="Web Design"
              description="Beautiful, responsive websites that convert visitors into customers and reflect your brand perfectly."
            />
            <ServiceCard
              icon="/icons/mobile-phone.svg"
              title="Mobile Apps"
              description="Native and cross-platform mobile applications with intuitive user experiences and modern design."
            />
            <ServiceCard
              icon="/icons/palette-colors.svg"
              title="Brand Identity"
              description="Complete brand packages including logos, color schemes, typography, and brand guidelines."
            />
            <ServiceCard
              icon="/icons/shopping-bag.svg"
              title="E-commerce"
              description="Online stores that drive sales with optimized user flows and seamless checkout experiences."
            />
            <ServiceCard
              icon="/icons/bar-chart.svg"
              title="Analytics & SEO"
              description="Data-driven optimization and search engine optimization to maximize your online visibility."
            />
            <ServiceCard
              icon="/icons/user-group.svg"
              title="Consulting"
              description="Strategic guidance and expert advice to help you make informed decisions about your digital presence."
            />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="benefits" className="py-20 bg-[#1e1e1e]/30">
        <div className="container-custom">
          <div className="text-center mb-4">
            <span className="text-xs text-[#a5f60a] tracking-wider font-normal">TESTIMONIALS</span>
          </div>
          <h2 className="text-5xl font-bold text-white text-center mb-16">What Our Clients Say</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <TestimonialCard
              quote="Frix Studio transformed our online presence completely. The team delivered beyond our expectations with incredible attention to detail."
              name="Sarah Johnson"
              title="CEO, TechStart"
              image="/images/sarah-johnson.jpg"
            />
            <TestimonialCard
              quote="Working with Frix Studio was seamless. They understood our vision and brought it to life with stunning design and functionality."
              name="Michael Chen"
              title="Founder, GrowthLab"
              image="/images/michael-chen.jpg"
            />
            <TestimonialCard
              quote="The results speak for themselves. Our conversion rate increased by 300% after the redesign. Highly recommend Frix Studio!"
              name="Emma Rodriguez"
              title="Marketing Director, InnovateCorp"
              image="/images/emma-rodriguez.jpg"
            />
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="portfolio" className="py-20">
        <div className="container-custom">
          <div className="text-center mb-4">
            <span className="text-xs text-[#a5f60a] tracking-wider font-normal">PRICING</span>
          </div>
          <h2 className="text-5xl font-bold text-white text-center mb-6">Simple, Transparent Pricing</h2>
          <p className="text-lg text-[#8e8e8e] text-center max-w-2xl mx-auto mb-16">
            Choose the plan that fits your needs. No hidden fees, no surprises.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <PricingCard
              title="Starter"
              price="$2,995"
              period="/month"
              description="Perfect for small businesses and startups"
              features={[
                "One request at a time",
                "Average 48h delivery",
                "Unlimited revisions",
                "Pause or cancel anytime"
              ]}
            />
            <PricingCard
              title="Pro"
              price="$4,995"
              period="/month"
              description="For growing companies with bigger needs"
              features={[
                "Two requests at a time",
                "Average 24h delivery",
                "Unlimited revisions",
                "Priority support",
                "Pause or cancel anytime"
              ]}
              isPopular
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-[#1e1e1e]/30">
        <div className="container-custom">
          <div className="text-center mb-4">
            <span className="text-xs text-[#a5f60a] tracking-wider font-normal">FAQ</span>
          </div>
          <h2 className="text-5xl font-bold text-white text-center mb-16">Frequently Asked Questions</h2>
          
          <div className="max-w-4xl mx-auto">
            <FAQItem
              question="How fast will I receive my designs?"
              answer="Most design requests are delivered within 48 hours for Starter plans and 24 hours for Pro plans. Complex projects may take longer, but we'll keep you updated throughout the process."
            />
            <FAQItem
              question="How do I request designs?"
              answer="Simply submit your design requests through our project management dashboard. You can provide briefs, references, and feedback all in one place."
            />
            <FAQItem
              question="What if I don't like the design?"
              answer="No problem! We offer unlimited revisions until you're 100% satisfied with the design. Your feedback helps us create exactly what you envision."
            />
            <FAQItem
              question="Can I pause my subscription?"
              answer="Yes, you can pause your subscription at any time. When you're ready to resume, simply activate it again and continue where you left off."
            />
            <FAQItem
              question="Do you offer refunds?"
              answer="Due to the nature of design work, we don't offer refunds. However, we work closely with you through unlimited revisions to ensure you're completely satisfied."
              isLast
            />
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-gradient-to-b from-[#a5f60a]/5 to-black">
        <div className="container-custom text-center">
          <h2 className="text-5xl font-bold text-white mb-6 max-w-3xl mx-auto">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg text-[#8e8e8e] mb-10 max-w-2xl mx-auto">
            Join hundreds of satisfied clients who have elevated their brand with our design expertise. Start your journey today.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button>Start Your Project</Button>
            <Button variant="secondary">View Portfolio</Button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}