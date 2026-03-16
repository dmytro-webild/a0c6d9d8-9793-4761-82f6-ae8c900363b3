"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import ContactFaq from '@/components/sections/contact/ContactFaq';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import { Sparkles, Award, Lightbulb, MessageCircle } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
      contentWidth="mediumSmall"
      sizing="largeSmall"
      background="grid"
      cardStyle="soft-shadow"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="solid"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          brandName="Studio Creative"
          navItems={[
            { name: "Work", id: "work" },
            { name: "About", id: "about" },
            { name: "Services", id: "services" },
            { name: "Contact", id: "contact" }
          ]}
          bottomLeftText="Digital Agency"
          bottomRightText="hello@studiocreative.com"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitTestimonial
          title="Where creativity meets strategy"
          description="We craft digital experiences that inspire, engage, and drive results. Your brand deserves a creative partner who understands vision."
          tag="Digital Creative Agency"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "View Our Work", href: "#work" },
            { text: "Get in Touch", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          avatars={[
            { src: "http://img.b2bpic.net/free-photo/side-view-beautiful-woman-with-folded-arms-looking-camera_23-2147876783.jpg", alt: "Team member" },
            { src: "http://img.b2bpic.net/free-photo/portrait-fashionable-well-dressed-man-with-beard-posing-outdoors_1328-3267.jpg", alt: "Team member" },
            { src: "http://img.b2bpic.net/free-photo/young-woman-standing-inside-office-center_1303-22415.jpg", alt: "Team member" },
            { src: "http://img.b2bpic.net/free-photo/senior-business-woman-smiling_1187-1564.jpg", alt: "Team member" }
          ]}
          avatarText="Trusted by 50+ brands"
          imageSrc="http://img.b2bpic.net/free-photo/happy-young-colleagues-office-coworking_171337-17719.jpg?_wi=1"
          imageAlt="Creative workspace"
          mediaAnimation="slide-up"
          background={{ variant: "plain" }}
          testimonials={[
            {
              name: "Sarah Mitchell",              handle: "@creativedirector",              testimonial: "The team transformed our vision into a stunning digital presence. Exceptional work.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/side-view-beautiful-woman-with-folded-arms-looking-camera_23-2147876783.jpg?_wi=1",              imageAlt: "Sarah Mitchell"
            },
            {
              name: "James Chen",              handle: "@brandstrategy",              testimonial: "They understood our brand at a deep level and delivered beyond expectations.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-fashionable-well-dressed-man-with-beard-posing-outdoors_1328-3267.jpg?_wi=1",              imageAlt: "James Chen"
            },
            {
              name: "Emma Rodriguez",              handle: "@marketingleader",              testimonial: "Our engagement metrics tripled after their campaign launch. Highly recommended.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/young-woman-standing-inside-office-center_1303-22415.jpg?_wi=1",              imageAlt: "Emma Rodriguez"
            },
            {
              name: "Michael Torres",              handle: "@producthead",              testimonial: "The creative excellence and attention to detail set them apart from every other agency.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/senior-business-woman-smiling_1187-1564.jpg?_wi=1",              imageAlt: "Michael Torres"
            }
          ]}
          useInvertedBackground={false}
        />
      </div>

      <div id="about" data-section="about">
        <TestimonialAboutCard
          tag="About Us"
          tagIcon={Award}
          tagAnimation="slide-up"
          title="Creative excellence through strategy"
          description="We believe great creative work requires deep understanding, strategic thinking, and meticulous execution."
          subdescription="Since 2018, we've partnered with ambitious brands to create digital experiences that resonate and drive measurable results."
          icon={Lightbulb}
          imageSrc="http://img.b2bpic.net/free-vector/modern-clean-business-stationery-set-design_1017-15306.jpg?_wi=1"
          imageAlt="Our creative process"
          mediaAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardTwentyThree
          title="Our Services"
          description="Comprehensive creative solutions tailored to your brand's unique needs and market position."
          features={[
            {
              id: "branding",              title: "Brand Strategy & Identity",              tags: ["Logo Design", "Brand Guidelines", "Visual Identity"],
              imageSrc: "http://img.b2bpic.net/free-vector/colorful-abstract-business-card-template_23-2148888915.jpg",              imageAlt: "Branding service"
            },
            {
              id: "digital",              title: "Digital Design & Development",              tags: ["Web Design", "UI/UX", "Responsive"],
              imageSrc: "http://img.b2bpic.net/free-vector/workspace-banner-set_1284-6832.jpg",              imageAlt: "Digital design service"
            },
            {
              id: "marketing",              title: "Digital Marketing & Campaigns",              tags: ["Social Media", "Content Strategy", "Campaigns"],
              imageSrc: "http://img.b2bpic.net/free-photo/high-angle-measuring-tools-desk_23-2150440908.jpg",              imageAlt: "Marketing service"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          carouselMode="buttons"
        />
      </div>

      <div id="work" data-section="work">
        <ProductCardFour
          title="Featured Work"
          description="A selection of our most impactful projects that showcase our range and depth of creative expertise."
          products={[
            {
              id: "project-1",              name: "Tech Startup Rebrand",              price: "Complete Brand Overhaul",              variant: "Identity Design",              imageSrc: "http://img.b2bpic.net/free-vector/modern-clean-business-stationery-set-design_1017-15306.jpg?_wi=2",              imageAlt: "Tech startup rebrand project"
            },
            {
              id: "project-2",              name: "E-Commerce Platform",              price: "Full UX/UI Design",              variant: "Web Experience",              imageSrc: "http://img.b2bpic.net/free-psd/business-template-design_23-2151085053.jpg",              imageAlt: "E-commerce platform design"
            },
            {
              id: "project-3",              name: "Global Marketing Campaign",              price: "Campaign Strategy & Creative",              variant: "Brand Campaign",              imageSrc: "http://img.b2bpic.net/free-psd/marketing-strategy-square-flyer-template_23-2150497300.jpg",              imageAlt: "Global marketing campaign"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          carouselMode="buttons"
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardEleven
          title="By The Numbers"
          description="Our impact measured through real results delivered to our partners and their audiences."
          metrics={[
            {
              id: "clients",              value: "50+",              title: "Brands Transformed",              description: "From startups to Fortune 500 companies",              imageSrc: "http://img.b2bpic.net/free-photo/happy-young-colleagues-office-coworking_171337-17719.jpg?_wi=2",              imageAlt: "Brands transformed metric"
            },
            {
              id: "growth",              value: "300%",              title: "Average Client Growth",              description: "Within first year of engagement",              imageSrc: "http://img.b2bpic.net/free-photo/happy-young-colleagues-office-coworking_171337-17719.jpg?_wi=3",              imageAlt: "Client growth metric"
            },
            {
              id: "awards",              value: "25+",              title: "Industry Awards",              description: "Recognition for creative excellence",              imageSrc: "http://img.b2bpic.net/free-photo/happy-young-colleagues-office-coworking_171337-17719.jpg?_wi=4",              imageAlt: "Industry awards metric"
            },
            {
              id: "team",              value: "30",              title: "Creative Professionals",              description: "Designers, strategists, and developers",              imageSrc: "http://img.b2bpic.net/free-photo/happy-young-colleagues-office-coworking_171337-17719.jpg?_wi=5",              imageAlt: "Creative team metric"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSix
          title="What Clients Say"
          description="Hear from the brands we've partnered with and the impact we've made on their growth."
          testimonials={[
            {
              id: "1",              name: "Sarah Mitchell",              handle: "Creative Director, Innovate Labs",              testimonial: "They didn't just design for us—they understood our vision and elevated it beyond what we imagined possible.",              imageSrc: "http://img.b2bpic.net/free-photo/side-view-beautiful-woman-with-folded-arms-looking-camera_23-2147876783.jpg?_wi=2",              imageAlt: "Sarah Mitchell"
            },
            {
              id: "2",              name: "James Chen",              handle: "Founder, Tech Ventures",              testimonial: "The strategic approach combined with stunning creative execution made all the difference in our market positioning.",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-fashionable-well-dressed-man-with-beard-posing-outdoors_1328-3267.jpg?_wi=2",              imageAlt: "James Chen"
            },
            {
              id: "3",              name: "Emma Rodriguez",              handle: "VP Marketing, Global Brands Inc",              testimonial: "Their campaign generated incredible engagement and truly resonated with our target audience.",              imageSrc: "http://img.b2bpic.net/free-photo/young-woman-standing-inside-office-center_1303-22415.jpg?_wi=2",              imageAlt: "Emma Rodriguez"
            },
            {
              id: "4",              name: "Michael Torres",              handle: "Product Manager, Digital Collective",              testimonial: "The attention to detail and collaborative process made working with them a genuine pleasure.",              imageSrc: "http://img.b2bpic.net/free-photo/senior-business-woman-smiling_1187-1564.jpg?_wi=2",              imageAlt: "Michael Torres"
            },
            {
              id: "5",              name: "Lisa Anderson",              handle: "CEO, Brand Dynamics",              testimonial: "They transformed our brand presence and our entire business trajectory changed for the better.",              imageSrc: "http://img.b2bpic.net/free-photo/side-view-beautiful-woman-with-folded-arms-looking-camera_23-2147876783.jpg?_wi=3",              imageAlt: "Lisa Anderson"
            },
            {
              id: "6",              name: "David Lee",              handle: "Director, Creative Studios",              testimonial: "Exceptional creative partners who truly care about delivering excellence in everything they do.",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-fashionable-well-dressed-man-with-beard-posing-outdoors_1328-3267.jpg?_wi=3",              imageAlt: "David Lee"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactFaq
          ctaTitle="Ready to Create Something Extraordinary?"
          ctaDescription="Let's discuss your project, vision, and how we can bring it to life with exceptional creativity."
          ctaButton={{ text: "Start a Conversation", href: "mailto:hello@studiocreative.com" }}
          ctaIcon={MessageCircle}
          faqs={[
            {
              id: "1",              title: "What's your typical project timeline?",              content: "Most projects range from 6-16 weeks depending on scope and complexity. We'll provide a detailed timeline during our discovery phase."
            },
            {
              id: "2",              title: "Do you work with all business sizes?",              content: "Yes, we work with startups, mid-market companies, and enterprises. We tailor our approach to match your specific needs and budget."
            },
            {
              id: "3",              title: "How do you approach creative strategy?",              content: "We start with deep research into your market, audience, and competitive landscape to inform every creative decision."
            },
            {
              id: "4",              title: "What if we need revisions after delivery?",              content: "Our process includes multiple review rounds. Post-launch support and refinements are part of our service commitment."
            }
          ]}
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "Studio",              items: [
                { label: "Home", href: "#" },
                { label: "Work", href: "#work" },
                { label: "About", href: "#about" },
                { label: "Services", href: "#services" }
              ]
            },
            {
              title: "Connect",              items: [
                { label: "Email", href: "mailto:hello@studiocreative.com" },
                { label: "LinkedIn", href: "https://linkedin.com" },
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Twitter", href: "https://twitter.com" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Cookies", href: "#" }
              ]
            }
          ]}
          copyrightText="© 2024 Studio Creative. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}