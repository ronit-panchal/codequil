import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonialsData = [
  {
    quote: "Very good work by the team. Website design was professional and traffic increased alot after that. Communication could be little faster but overall happy with result.",
    name: "Rahul Sharma",
    role: "Founder, Delhi Tech Solutions",
    image: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?w=150&h=150&fit=crop&crop=faces",
    rating: 4,
  },
  {
    quote: "They made complete website for my boutique with online ordering. Sales have improved and customers are happy with the new look. Definately recommend them!",
    name: "Priya Patel",
    role: "Owner, Mumbai Fashion Hub",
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
    quote: "Quick turnaround and good communication. Our restaurant website looks great and online orders have increased. Thank you GrowthScale!",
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

const GAP = 20;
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
    className="bg-background text-foreground p-4 sm:p-5 md:p-6 border-2 sm:border-4 border-background hover:border-primary transition-colors relative shrink-0 min-w-0"
    style={{ width: `${width}px` }}
  >
    <Quote className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 text-primary mb-3 sm:mb-4" />
    <div className="flex gap-0.5 sm:gap-1 mb-3 sm:mb-4">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 sm:w-5 sm:h-5 ${i < rating ? "text-yellow fill-yellow" : "text-muted"}`}
        />
      ))}
    </div>
    <p className="text-muted-foreground text-sm sm:text-base mb-4 sm:mb-6 italic line-clamp-4">"{quote}"</p>
    <div className="flex items-center gap-3 sm:gap-4">
      <img
        src={image}
        alt={name}
        className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 object-cover border-2 sm:border-4 border-foreground shrink-0"
      />
      <div className="min-w-0">
        <p className="font-bold text-sm sm:text-base">{name}</p>
        <p className="text-xs sm:text-sm text-muted-foreground">{role}</p>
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
    <section id="testimonials" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-foreground text-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <span className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 mb-3 sm:mb-4 bg-accent text-accent-foreground font-mono font-bold uppercase text-xs sm:text-sm border-2 sm:border-4 border-background">
            Testimonials
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-3 sm:mb-4">
            What Our Clients{" "}
            <span className="text-primary">Say</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted max-w-2xl mx-auto">
            Don't just take our word for it. Here's what business owners and founders across India have to say about working with us.
          </p>
        </motion.div>

        {/* Carousel with arrows - 3 cards, one-by-one slide */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Left arrow */}
          <button
            onClick={goPrev}
            aria-label="Previous testimonials"
            className="flex shrink-0 items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-background text-foreground border-2 sm:border-4 border-background shadow-brutal hover:bg-primary hover:border-primary transition-colors"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Viewport: exactly 3 cards visible */}
          <div ref={viewportRef} className="flex-1 overflow-hidden min-w-0 w-full">
            <motion.div
              className="flex"
              style={{ gap: GAP }}
              animate={{ x: offset }}
              transition={{ type: "tween", duration: skipTransition ? 0 : 0.5, ease: "easeInOut" }}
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
            className="flex shrink-0 items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-background text-foreground border-2 sm:border-4 border-background shadow-brutal hover:bg-primary hover:border-primary transition-colors"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
