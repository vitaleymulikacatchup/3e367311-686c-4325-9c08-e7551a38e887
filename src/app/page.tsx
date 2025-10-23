"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import SplitAbout from '@/components/sections/about/SplitAbout';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Flame, Heart, Leaf, Mail, Star, Users } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="slide-background"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Menu", id: "products" },
            { name: "About", id: "about" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="Pedris Pizza"
          button={{
            text: "Order Now",
            href: "https://pedris-pizza-order.com"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Authentic Italian Pizza"
          description="Experience the true taste of Italy with our handcrafted pizzas made from fresh ingredients and traditional recipes passed down through generations."
          tag="Family Recipe Since 1985"
          tagIcon={Star}
          buttons={[
            { text: "View Menu", href: "products" },
            { text: "Order Online", href: "https://pedris-pizza-order.com" }
          ]}
          imageSrc="https://images.pexels.com/photos/6605214/pexels-photo-6605214.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Fresh Italian pizza with melted cheese and herbs"
          imagePosition="right"
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="Our Pizza Story"
          description="From our family kitchen in Naples to your neighborhood, Pedris Pizza brings authentic Italian flavors to every bite."
          tag="Since 1985"
          tagIcon={Heart}
          bulletPoints={[
            {
              title: "Fresh Ingredients",
              description: "We use only the finest Italian tomatoes, fresh mozzarella, and authentic herbs",
              icon: Leaf
            },
            {
              title: "Wood-Fired Ovens",
              description: "Our traditional brick ovens create the perfect crispy crust with authentic smoky flavor",
              icon: Flame
            },
            {
              title: "Family Recipes",
              description: "Time-honored recipes passed down through three generations of pizza masters",
              icon: Users
            }
          ]}
          imageSrc="https://images.pexels.com/photos/6223171/pexels-photo-6223171.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Pizza chef preparing fresh dough"
          imagePosition="left"
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardThree
          title="Our Signature Pizzas"
          description="Hand-tossed, wood-fired perfection delivered fresh to your door"
          tag="Most Popular"
          tagIcon={Star}
          products={[
            {
              id: "margherita",
              name: "Pizza Margherita",
              price: "$18.99",
              imageSrc: "https://images.pexels.com/photos/8471703/pexels-photo-8471703.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Classic Margherita pizza with fresh basil"
            },
            {
              id: "pepperoni",
              name: "Pepperoni Supreme",
              price: "$22.99",
              imageSrc: "https://images.pexels.com/photos/23017569/pexels-photo-23017569.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Pepperoni pizza with extra cheese"
            },
            {
              id: "quattro-stagioni",
              name: "Quattro Stagioni",
              price: "$26.99",
              imageSrc: "https://images.pexels.com/photos/1435903/pexels-photo-1435903.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Four seasons pizza with varied toppings"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwo
          title="What Our Customers Say"
          description="Real reviews from pizza lovers who've experienced our authentic Italian flavors"
          tag="5-Star Reviews"
          tagIcon={Star}
          testimonials={[
            {
              id: "1",
              name: "Maria Rodriguez",
              role: "Food Blogger",
              testimonial: "The best pizza I've had outside of Italy! The crust is perfectly crispy and the ingredients taste incredibly fresh. Pedris Pizza has become our family's go-to spot.",
              imageSrc: "https://images.pexels.com/photos/3811663/pexels-photo-3811663.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Maria Rodriguez enjoying pizza"
            },
            {
              id: "2",
              name: "John Thompson",
              role: "Local Business Owner",
              testimonial: "I've been ordering from Pedris Pizza for over two years. The quality is consistently excellent and their delivery is always on time. Highly recommend the Pepperoni Supreme!",
              imageSrc: "https://images.pexels.com/photos/4833640/pexels-photo-4833640.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "John Thompson with pizza slice"
            },
            {
              id: "3",
              name: "Sarah Chen",
              role: "University Student",
              testimonial: "As a student, I appreciate good value for money. Pedris Pizza gives you generous portions and authentic taste at reasonable prices. Their Margherita is my absolute favorite!",
              imageSrc: "https://images.pexels.com/photos/7315008/pexels-photo-7315008.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Sarah Chen enjoying pizza"
            },
            {
              id: "4",
              name: "Mike Johnson",
              role: "Family Dad",
              testimonial: "My kids are picky eaters, but they absolutely love Pedris Pizza. It's become our Friday night tradition. Great food, friendly service, and always delivered hot!",
              imageSrc: "https://images.pexels.com/photos/9461622/pexels-photo-9461622.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Mike Johnson with family pizza"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Frequently Asked Questions"
          sideDescription="Everything you need to know about ordering from Pedris Pizza"
          faqs={[
            {
              id: "1",
              title: "How long does delivery take?",
              content: "Our typical delivery time is 25-35 minutes during regular hours. During peak times (Friday-Sunday evenings), it may take up to 45 minutes. We'll always give you an accurate estimate when you place your order."
            },
            {
              id: "2",
              title: "Do you offer gluten-free options?",
              content: "Yes! We offer gluten-free pizza crusts for all our pizzas. Please note that while we take precautions, our kitchen is not entirely gluten-free, so cross-contamination may occur."
            },
            {
              id: "3",
              title: "What's your delivery area?",
              content: "We deliver within a 5-mile radius of our restaurant. You can check if we deliver to your address by entering your zip code on our online ordering system or calling us directly."
            },
            {
              id: "4",
              title: "Can I customize my pizza?",
              content: "Absolutely! You can add or remove toppings from any of our signature pizzas. We also offer the option to create your own pizza with your choice of sauce, cheese, and toppings."
            }
          ]}
          textPosition="left"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Get In Touch"
          title="Join Our Pizza Family"
          description="Subscribe to our newsletter for exclusive deals, new menu items, and special offers delivered straight to your inbox."
          tagIcon={Mail}
          inputPlaceholder="Enter your email address"
          buttonText="Subscribe"
          termsText="By subscribing, you agree to receive promotional emails from Pedris Pizza. You can unsubscribe anytime."
          imageSrc="https://images.pexels.com/photos/12185046/pexels-photo-12185046.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Cozy pizza restaurant interior"
          mediaPosition="right"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            {
              title: "Menu",
              items: [
                { label: "Signature Pizzas", href: "products" },
                { label: "Create Your Own", href: "products" },
                { label: "Appetizers", href: "products" },
                { label: "Desserts", href: "products" }
              ]
            },
            {
              title: "About",
              items: [
                { label: "Our Story", href: "about" },
                { label: "Ingredients", href: "about" },
                { label: "Locations", href: "contact" }
              ]
            },
            {
              title: "Support",
              items: [
                { label: "FAQ", href: "faq" },
                { label: "Contact Us", href: "contact" },
                { label: "Order Online", href: "https://pedris-pizza-order.com" }
              ]
            }
          ]}
          copyrightText="© 2025 Pedris Pizza | Authentic Italian Since 1985"
        />
      </div>
    </ThemeProvider>
  );
}