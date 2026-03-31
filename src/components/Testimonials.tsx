import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonialsData = [
  {
    quote: "Very good work by the team. Website design was professional and traffic increased alot after that. Communication could be little faster but overall happy with result.",
    name: "Jade Adams",
    role: "Founder, TechVanch",
    image: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?w=150&h=150&fit=crop&crop=faces",
    rating: 4,
  },
  {
    quote: "They made complete website for my boutique with online ordering. Sales have improved and customers are happy with the new look. Definately recommend them!",
    name: "Mira Smith",
    role: "Co-Founder, Xenon Industries",
    image: "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?w=150&h=150&fit=crop&crop=faces",
    rating: 5,
  },
  {
    quote: "Best decision I made for my business. Google Ads campaign gave us 5x more leads then before. Cost per lead also came down. Highly recomended for real estate business.",
    name: "Amit Kumar",
    role: "Director, Bangalore Real Estate",
    image: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?w=150&h=150&fit=crop&crop=faces",
    rating: 5,
  },
  {
    quote: "Good experience working with them. They did website and SEO both. Traffic increased significantly in 4-5 months. Only thing is response time could be better sometimes.",
    name: "Anjali Singh",
    role: "CEO, Pune Healthcare Pvt Ltd",
    image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?w=150&h=150&fit=crop&crop=faces",
    rating: 4,
  },
  {
    quote: "Made a portfolio website for me and handled marketing also. Now I am getting regular clients enquiry. Investment was worth it. Thank you team!",
    name: "Vikram Mehta",
    role: "Business Owner, Ahmedabad",
    image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?w=150&h=150&fit=crop&crop=faces",
    rating: 5,
  },
  {
    quote: "Took there complete package for my online store. Website is beautiful and marketing is working well. Sales have almost doubled in 3 months. Very satisfied with the work.",
    name: "Deepika Reddy",
    role: "E-commerce Entrepreneur, Hyderabad",
    image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?w=150&h=150&fit=crop&crop=faces",
    rating: 5,
  },
  {
    quote: "Professional team! Delivered our corporate website on time. Clean design and easy to use. Would work with them again for future projects.",
    name: "Karthik Nair",
    role: "MD, Chennai Software Pvt Ltd",
    image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?w=150&h=150&fit=crop&crop=faces",
    rating: 5,
  },
  {
    quote: "SEO results in 6 months were impressive. We moved to page 1 for key terms. Great value for money. Recommended for small businesses.",
    name: "Sneha Gupta",
    role: "Owner, Kolkata Fashion Store",
    image: "https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?w=150&h=150&fit=crop&crop=faces",
    rating: 4,
  },
  {
    quote: "Website and Google Ads both done by them. Lead quality improved and conversion rate is better. Happy with the ROI.",
    name: "Rajesh Verma",
    role: "Director, Mumbai Realty",
    image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?w=150&h=150&fit=crop&crop=faces",
    rating: 5,
  },
  {
    quote: "Quick turnaround and good communication. Our restaurant website looks great and online orders have increased. Thank you CodeQuil!",
    name: "Meera Krishnan",
    role: "Owner, Bengaluru Eats",
    image: "https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?w=150&h=150&fit=crop&crop=faces",
    rating: 5,
  },
  {
    quote: "Complete package was worth every rupee. Website, SEO, and social media all handled well. Our brand visibility has grown significantly.",
    name: "Arun Desai",
    role: "Founder, Pune Tech Services",
    image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?w=150&h=150&fit=crop&crop=faces",
    rating: 5,
  },
  {
    quote: "Started with website only, then added marketing. Team is flexible and understands business needs. Results speak for themselves.",
    name: "Neha Kapoor",
    role: "CEO, Delhi Consulting",
    image: "https://images.pexels.com/photos/3783325/pexels-photo-3783325.jpeg?w=150&h=150&fit=crop&crop=faces",
    rating: 4,
  },
  {
    quote: "Modern design and fast loading website. Customers love the new look. Support team is responsive. Great experience overall.",
    name: "Suresh Iyer",
    role: "Owner, Chennai Retail",
    image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?w=150&h=150&fit=crop&crop=faces",
    rating: 5,
  },
  {
    quote: "We got 3x more leads after their Google Ads campaign. Professional approach and data-driven strategy. Highly recommend!",
    name: "Pooja Sharma",
    role: "Marketing Head, Hyderabad Tech",
    image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=150&h=150&fit=crop&crop=faces",
    rating: 5,
  },
  {
    quote: "From concept to launch in 3 weeks. Beautiful website and integrated WhatsApp. Our enquiries have doubled. Excellent work!",
    name: "Ravi Malhotra",
    role: "Founder, Noida Innovations",
    image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?w=150&h=150&fit=crop&crop=faces",
    rating: 5,
  },
];

const GAP = 24;
const AUTO_SLIDE_INTERVAL = 4000;
const MOBILE_BREAKPOINT = 768; // below = 1 card, above = 3 cards

// Duplicate for seamless loop - reset at index 15 (same view as 0), no back sliding
const testimonials = [...testimonialsData, ...testimonialsData];
const RESET_INDEX = testimonialsData.length; // 15 - when here, cards 15,16,17 = copies of 0,1,2

const TestimonialCard = ({
  quote,
  name,
  role,
  image,
  rating,
  width,
}: {
  quote: string;
  name: string;
  role: string;
  image: string;
  rating: number;
  width: number;
}) => (
  <div
    className="glass-card p-8 flex flex-col justify-between shrink-0 min-w-0 h-full"
    style={{ width: `${width}px` }}
  >
    <div className="mb-8">
      <div className="flex gap-1 mb-6">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${i < rating ? "text-primary fill-primary" : "text-muted"}`}
          />
        ))}
      </div>
      <p className="text-muted-foreground text-sm md:text-base italic leading-relaxed line-clamp-4 relative z-10">"{quote}"</p>
    </div>
    <div className="flex items-center gap-4 mt-auto pt-4 border-t border-border">
      <img
        src={image}
        alt={name}
        className="w-12 h-12 rounded-full object-cover shrink-0 border border-border"
      />
      <div className="min-w-0">
        <p className="font-semibold text-foreground truncate">{name}</p>
        <p className="text-xs text-muted-foreground truncate">{role}</p>
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [stepPx, setStepPx] = useState(340);
  const [cardWidth, setCardWidth] = useState(320);
  const [skipTransition, setSkipTransition] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);

  // Seamless loop: at RESET_INDEX (15) we show copies of 0,1,2 -> instantly jump to 0 (no back sliding)
  const goPrev = () => {
    setCurrentIndex((i) => {
      if (i <= 0) {
        setSkipTransition(true);
        return RESET_INDEX;
      }
      return i - 1;
    });
  };
  const goNext = () => {
    setCurrentIndex((i) => {
      if (i >= RESET_INDEX) {
        setSkipTransition(true);
        return 0;
      }
      return i + 1;
    });
  };

  const updateStep = () => {
    const el = viewportRef.current;
    if (!el) return;
    const width = el.offsetWidth;
    const isMobile = width < MOBILE_BREAKPOINT;
    const vc = isMobile ? 1 : 3;
    const cw = (width - (vc - 1) * GAP) / vc;
    setCardWidth(cw);
    setStepPx(cw + GAP);
  };

  useLayoutEffect(() => {
    updateStep();
    window.addEventListener("resize", updateStep);
    return () => window.removeEventListener("resize", updateStep);
  }, []);

  useEffect(() => {
    const timer = setInterval(goNext, AUTO_SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [currentIndex]);

  // Reset skipTransition after render so next slides animate
  useEffect(() => {
    if (skipTransition) {
      const id = requestAnimationFrame(() => setSkipTransition(false));
      return () => cancelAnimationFrame(id);
    }
  }, [skipTransition]);

  const offset = -currentIndex * stepPx;

  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-dots-subtle opacity-50" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium text-primary bg-primary/10 border border-primary/20 rounded-full">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Trusted by founders {" "}
            <span className="text-gradient-teal">across India</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what business owners and founders have to say about working with us.
          </p>
        </motion.div>

        {/* Carousel with arrows - 3 cards, one-by-one slide */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Left arrow */}
          <button
            onClick={goPrev}
            aria-label="Previous testimonials"
            className="flex shrink-0 items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full glass-card hover:bg-primary hover:text-primary-foreground transition-all duration-300 group"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 group-hover:-translate-x-0.5 transition-transform" />
          </button>

          {/* Viewport: exactly 3 cards visible */}
          <div ref={viewportRef} className="flex-1 overflow-hidden min-w-0 w-full py-4">
            <motion.div
              className="flex items-stretch"
              style={{ gap: GAP }}
              animate={{ x: offset }}
              transition={{ type: "tween", duration: skipTransition ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {testimonials.map((t, index) => (
                <TestimonialCard
                  key={index}
                  quote={t.quote}
                  name={t.name}
                  role={t.role}
                  image={t.image}
                  rating={t.rating}
                  width={cardWidth}
                />
              ))}
            </motion.div>
          </div>

          {/* Right arrow */}
          <button
            onClick={goNext}
            aria-label="Next testimonials"
            className="flex shrink-0 items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full glass-card hover:bg-primary hover:text-primary-foreground transition-all duration-300 group"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
