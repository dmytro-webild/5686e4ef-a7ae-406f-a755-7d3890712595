"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { Droplet, Heart, Leaf, Recycle, ShieldCheck } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="medium"
        sizing="large"
        background="noiseDiagonalGradient"
        cardStyle="glass-depth"
        primaryButtonStyle="flat"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Products",
          id: "#products",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-photo/green-ecology-environmental-eco-earth-concept_53876-124183.jpg"
      brandName="Unique Natural Products"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "radial-gradient",
      }}
      imagePosition="right"
      title="Embrace Natural Beauty with Unique Treatments"
      description="Explore our exquisite collection of natural cosmetics, hair, and nail treatments, crafted for active results and pure indulgence."
      buttons={[
        {
          text: "Shop All Products",
          href: "#products",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-eucalyptus-arrangement_23-2149440634.jpg"
      imageAlt="Collection of natural cosmetic products with plant elements"
      mediaAnimation="slide-up"
      fixedMediaHeight={true}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/smiley-female-posing-flowers_23-2148574850.jpg",
          alt: "Satisfied customer Sarah",
        },
        {
          src: "http://img.b2bpic.net/free-photo/front-view-young-male-grey-t-shirt-holding-white-can-with-smile-beige_140725-21371.jpg",
          alt: "Happy client Mark",
        },
        {
          src: "http://img.b2bpic.net/free-photo/stressful-young-woman-with-her-hand-face-against-beige-background_23-2148178177.jpg",
          alt: "Glowing user Emily",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-young-beautiful-woman-content-maker-creating-new-vlog-beauty-video-showing-lipstick_1258-281684.jpg",
          alt: "Reviewer David",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-happy-multi-ethnic-female-friends-against-grey-backdrop_23-2148178778.jpg",
          alt: "Beauty enthusiast Jessica",
        },
      ]}
      avatarText="Join 10,000+ happy customers!"
      marqueeItems={[
        {
          type: "text-icon",
          text: "Cruelty-Free",
          icon: Heart,
        },
        {
          type: "text-icon",
          text: "Ethically Sourced",
          icon: Leaf,
        },
        {
          type: "text-icon",
          text: "Active Botanicals",
          icon: Droplet,
        },
        {
          type: "text-icon",
          text: "Dermatologist Tested",
          icon: ShieldCheck,
        },
        {
          type: "text-icon",
          text: "Sustainable Packaging",
          icon: Recycle,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="Our Philosophy: Purity & Potency"
      description="At Unique Natural Products, we believe in harnessing the power of nature. Every product, from our nourishing shampoos to our luxurious body butters, is formulated with active, natural ingredients to deliver exceptional results without compromise."
      imageSrc="http://img.b2bpic.net/free-photo/composition-zero-waste-products-with-copy-space_23-2148491147.jpg"
      imageAlt="Close-up of natural ingredients like herbs and essential oils"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      features={[
        {
          title: "Hair Revival & Strength",
          description: "Discover shampoos and treatments designed to revitalize your hair, promoting strength, shine, and natural bounce.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-green-haired-girl-combing-her-hair-grey_114579-36751.jpg",
          imageAlt: "Healthy, flowing hair",
        },
        {
          title: "Nail Nourishment & Growth",
          description: "Our specialized nail treatments provide essential nutrients to fortify and encourage healthy growth for beautiful nails.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-applying-natural-lemon-scrub-hands-against-wooden-table_1150-41899.jpg",
          imageAlt: "Healthy, manicured nails",
        },
        {
          title: "Skin Indulgence & Renewal",
          description: "From exfoliating scrubs to hydrating body butters, indulge your skin with products that cleanse, nourish, and renew.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-with-eating-disorder-looking-glass-water_23-2149168706.jpg",
          imageAlt: "Smooth, radiant skin",
        },
      ]}
      title="Why Choose Our Natural Solutions?"
      description="Our products are meticulously developed to offer targeted treatments and luxurious experiences for your hair, skin, and nails."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "hair-mask-1",
          brand: "Unique Natural Products",
          name: "Revitalizing Hair Mask",
          price: "$29.99",
          rating: 5,
          reviewCount: "245",
          imageSrc: "http://img.b2bpic.net/free-photo/face-care-gua-sha-stone-product_23-2149376643.jpg",
          imageAlt: "Jar of Revitalizing Hair Mask",
        },
        {
          id: "nail-serum-2",
          brand: "Unique Natural Products",
          name: "Strengthening Nail Serum",
          price: "$19.99",
          rating: 4,
          reviewCount: "180",
          imageSrc: "http://img.b2bpic.net/free-photo/make-up-nail-polish_23-2148109488.jpg",
          imageAlt: "Bottle of Strengthening Nail Serum",
        },
        {
          id: "shampoo-3",
          brand: "Unique Natural Products",
          name: "Hydrating Argan Shampoo",
          price: "$24.50",
          rating: 5,
          reviewCount: "320",
          imageSrc: "http://img.b2bpic.net/free-photo/ecofriendly-beauty-product_23-2150669105.jpg",
          imageAlt: "Bottle of Hydrating Argan Shampoo",
        },
        {
          id: "body-soap-4",
          brand: "Unique Natural Products",
          name: "Gentle Lavender Body Soap",
          price: "$9.99",
          rating: 4,
          reviewCount: "410",
          imageSrc: "http://img.b2bpic.net/free-photo/lavender-plant-soap-arrangement_23-2148799490.jpg",
          imageAlt: "Bar of Gentle Lavender Body Soap",
        },
        {
          id: "body-butter-5",
          brand: "Unique Natural Products",
          name: "Whipped Shea Body Butter",
          price: "$34.00",
          rating: 5,
          reviewCount: "288",
          imageSrc: "http://img.b2bpic.net/free-photo/beauty-cream-with-natural-elements_23-2148173802.jpg",
          imageAlt: "Jar of Whipped Shea Body Butter",
        },
        {
          id: "body-scrub-6",
          brand: "Unique Natural Products",
          name: "Exfoliating Coffee Scrub",
          price: "$27.00",
          rating: 5,
          reviewCount: "195",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-bowl-with-powder-leaves_23-2148774906.jpg",
          imageAlt: "Jar of Exfoliating Coffee Scrub",
        },
      ]}
      title="Our Exquisite Product Range"
      description="Discover our full line of natural cosmetics and treatment products, designed to bring out your natural radiance."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="opacity"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          role: "Beauty Blogger",
          company: "Natural Glow",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/nice-i-friendly-outgoing-gorgeous-young-smiling-girl-showing-thumb-up-saying-yes-approving-liking-awesome-interesting-plan-grinning-accepting-terms-no-problems-standing-white-wall_176420-35585.jpg",
          imageAlt: "Sarah J.",
        },
        {
          id: "2",
          name: "Michael T.",
          role: "Wellness Coach",
          company: "Pure Life",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/crazy-businessman-worried-expression_1194-3668.jpg",
          imageAlt: "Michael T.",
        },
        {
          id: "3",
          name: "Emily R.",
          role: "Hair Stylist",
          company: "Roots & Ends",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/fair-skinned-young-blonde-women-are-testing-new-facial-serum-while-sitting-table-indoors-cosmetic-procedures-concept_197531-31462.jpg",
          imageAlt: "Emily R.",
        },
        {
          id: "4",
          name: "David K.",
          role: "Fitness Enthusiast",
          company: "Active Living",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-woman-checking-freshness-her-breathing_1262-5165.jpg",
          imageAlt: "David K.",
        },
        {
          id: "5",
          name: "Jessica L.",
          role: "Nail Artist",
          company: "Flawless Tips",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/person-using-nfc-technology-pay-bill-restaurant_23-2150039428.jpg",
          imageAlt: "Jessica L.",
        },
      ]}
      kpiItems={[
        {
          value: "98%",
          label: "Satisfaction Rate",
        },
        {
          value: "10,000+",
          label: "Happy Customers",
        },
        {
          value: "5-Star",
          label: "Product Average",
        },
      ]}
      title="Hear From Our Happy Customers"
      description="Real experiences from individuals who have transformed their beauty routines with Unique Natural Products."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq-1",
          title: "Are your products truly natural and organic?",
          content: "Yes, our products are crafted with a high percentage of natural and organic ingredients, carefully selected for their purity and effectiveness. We prioritize sustainable and ethical sourcing.",
        },
        {
          id: "faq-2",
          title: "Do you test on animals?",
          content: "No, Unique Natural Products is a cruelty-free brand. We never test our products or ingredients on animals, and we ensure our suppliers adhere to the same ethical standards.",
        },
        {
          id: "faq-3",
          title: "How do I choose the right product for my hair/skin type?",
          content: "We offer detailed descriptions and ingredient lists for each product to help you make an informed choice. You can also contact our natural beauty experts for personalized recommendations based on your specific needs.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/top-view-notebook-with-make-up_23-2148136639.jpg"
      imageAlt="Person pondering questions about natural products"
      mediaAnimation="slide-up"
      mediaPosition="right"
      title="Frequently Asked Questions"
      description="Find answers to common questions about our ingredients, product usage, and natural philosophy."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Get in Touch"
      title="Connect with Nature, Connect with Us"
      description="Have a question or need personalized recommendations? Reach out to our team of natural beauty experts."
      imageSrc="http://img.b2bpic.net/free-photo/female-florist-using-laptop-with-potted-plants-desk_23-2147929417.jpg"
      imageAlt="Minimalist contact form with natural light"
      mediaAnimation="opacity"
      mediaPosition="left"
      inputPlaceholder="Enter your email"
      buttonText="Send Message"
      termsText="By sending a message, you're confirming that you agree with our Privacy Policy."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoSrc="http://img.b2bpic.net/free-photo/green-ecology-environmental-eco-earth-concept_53876-124183.jpg"
      logoText="Unique Natural Products"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
