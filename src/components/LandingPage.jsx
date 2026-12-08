import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Leaf,
  Mail,
  MapPin,
  Phone,
  Plus,
  Star,
  Utensils,
  Wine,
  X,
} from 'lucide-react';
import { BRAND_CONFIG } from '../data/menuData';

const TEL = '+9779841753549';
const PHONE = '+977 984-1753549';
const ADDRESS = 'Dattatreya Square, Bhatgaon-09, Bhaktapur 44800, Nepal';

function FeatureMarquee() {
  const features = [
    { icon: Utensils, label: 'Korean, Asian & European flavours' },
    { icon: Leaf, label: 'Vegetarian & vegan options' },
    { icon: Wine, label: 'Breakfast to dinner' },
    { icon: Utensils, label: 'Signature grill & crispy specials' },
    { icon: Wine, label: 'Courtyard dining & candlelit evenings' },
  ];

  return (
    <div
      className="w-full h-14 rounded-2xl border border-black/10 bg-[#5d171c] overflow-hidden flex items-center"
      aria-hidden="true"
    >
      <div className="animate-feature-scroll items-center">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center shrink-0">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={`${copy}-${f.label}`}
                  className="min-w-[240px] sm:min-w-[270px] px-6 sm:px-10 flex items-center justify-center gap-2.5 text-white text-xs sm:text-[13px] whitespace-nowrap"
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{f.label}</span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function VisitCallout({ onNavigate }) {
  return (
    <section className="bg-[#f7efed] py-10 sm:py-12 px-3 sm:px-5 lg:px-8">
      <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div>
          <div className="text-[10px] tracking-[2px] uppercase text-[#8e3439] font-bold">
            DATTATREYA SQUARE, BHAKTAPUR
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#3a2929] mt-1">
            Make time for <em className="text-[#7d3035]">peaceful.</em>
          </h2>
          <p className="text-xs sm:text-sm text-[#806f6d] mt-1">
            A good meal and a warm welcome are closer than you think.
          </p>
        </div>
        <button
          onClick={() => onNavigate('visit')}
          className="self-start sm:self-auto px-5 py-2.5 rounded bg-[#852a30] hover:bg-[#6e2126] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
        >
          Come Visit Us <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}

function PageHeading({ eyebrow, title, text }) {
  return (
    <div className="max-w-[1280px] mx-auto px-3 sm:px-5 lg:px-8 pt-10 sm:pt-14 pb-7 sm:pb-9">
      <div className="text-[10px] tracking-[2px] uppercase text-[#8e3439] font-bold">
        {eyebrow}
      </div>
      <h1 className="font-editorial text-4xl sm:text-6xl font-normal text-[#3a2929] leading-none mt-3 mb-2">
        {title}
      </h1>
      <p className="text-xs sm:text-sm text-[#8a7775] max-w-xl">{text}</p>
    </div>
  );
}

export function HomeLanding({ onNavigate }) {
  return (
    <div className="bg-[#fffdfb] text-[#3a2929]">
      {/* Hero */}
      <section className="relative min-h-[520px] sm:min-h-[600px] text-white overflow-hidden bg-[#231011] flex flex-col justify-between">
        <img
          src="/assets/hero.jpg"
          alt="Candlelit courtyard dining"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(44,12,15,0.68) 0%, rgba(51,15,18,0.48) 48%, rgba(35,12,13,0.22) 100%)',
          }}
        />

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-3 sm:px-5 lg:px-8 pt-14 sm:pt-20 pb-10">
          <div className="flex items-center gap-2.5 text-[10px] tracking-[2px] uppercase text-[#d7aaa7] font-bold">
            <span className="w-4 h-px bg-[#d7aaa7]" />
            A HIDDEN GEM IN DATTATREYA SQUARE
          </div>

          <h1 className="font-editorial text-5xl sm:text-7xl lg:text-[86px] font-medium leading-[0.9] mt-5 mb-6">
            {BRAND_CONFIG.name}
            <br />
            <em className="text-[#dbaea9] font-normal">Kitchen &amp; Grill.</em>
          </h1>

          <p className="text-sm sm:text-base text-[#f4ecea] max-w-md leading-relaxed mb-7">
            Where bold flavours and warm hospitality meet timeless dining charm.
            Order online or join us at our table.
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate('menu')}
              className="h-11 px-5 rounded bg-[#f4deda] hover:bg-white text-[#5d171c] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              Explore Our Menu <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href={`tel:${TEL}`}
              className="h-11 px-5 rounded border border-white/40 hover:bg-white/10 text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4" /> Book a Table
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 mt-6 text-xs text-white/90">
            <span className="text-[#e9bbb6] tracking-[3px]">★★★★★</span>
            <strong>4.3</strong>
            <span>on Tripadvisor</span>
            <span className="w-px h-4 bg-white/25 mx-1" />
            <span>89 guest reviews</span>
          </div>
        </div>

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-3 sm:px-5 lg:px-8 pb-5 hidden sm:flex items-center justify-between text-[10px] tracking-[1.5px] text-white/90">
          <span>GOOD FOOD. WARM COMPANY. BEAUTIFUL MOMENTS.</span>
          <button
            onClick={() => onNavigate('story')}
            className="inline-flex items-center gap-2 hover:text-[#dbaea9] transition-colors cursor-pointer"
          >
            Discover our story <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Feature Marquee Strip */}
      <div className="bg-[#fffaf8] py-4 px-3 sm:px-5 lg:px-8 w-full">
        <div className="w-full">
          <FeatureMarquee />
        </div>
      </div>

      {/* Welcome / Experience Grid (Full Width) */}
      <section className="w-full px-3 sm:px-5 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 items-end gap-6 mb-8 sm:mb-10">
          <div>
            <div className="text-[10px] tracking-[2px] uppercase text-[#8e3439] font-bold">
              WELCOME TO OUR LITTLE CORNER
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl font-medium leading-[1.03] mt-3">
              A little escape.
              <br />
              <em className="text-[#7f3035] font-normal">A lot to savour.</em>
            </h2>
          </div>

          <div className="md:max-w-lg md:justify-self-end">
            <p className="text-xs sm:text-sm text-[#776967] leading-relaxed mb-3.5">
              Tucked into historic Dattatreya Square, a quiet courtyard, fresh
              flavours and a warm welcome are waiting. Settle in, share a meal,
              and let the old city slow you down.
            </p>
            <button
              onClick={() => onNavigate('story')}
              className="text-xs font-semibold text-[#872f35] inline-flex items-center gap-1.5 hover:underline cursor-pointer"
            >
              Get to know us <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          <article
            onClick={() => onNavigate('menu')}
            className="group cursor-pointer"
          >
            <div className="relative h-56 sm:h-64 lg:h-72 overflow-hidden rounded">
              <img
                src="/assets/bibimbap.jpg"
                alt="Bibimbap with vegetables and fried egg"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute left-3 bottom-3 bg-white text-[#7a2d32] text-[10px] font-semibold tracking-wider px-2.5 py-1">
                A GUEST FAVOURITE
              </span>
            </div>
            <div className="flex items-center justify-between mt-3">
              <h3 className="font-editorial text-xl font-medium">
                Flavours worth discovering
              </h3>
              <ArrowUpRight className="w-4 h-4 text-[#8a3439]" />
            </div>
            <p className="text-xs text-[#9a8987] mt-0.5">
              From signature grills &amp; curries to familiar classics.
            </p>
          </article>

          <article
            onClick={() => onNavigate('story')}
            className="group cursor-pointer"
          >
            <div className="relative h-56 sm:h-64 lg:h-72 overflow-hidden rounded">
              <img
                src="/assets/entrance.jpg"
                alt="Welcome entrance at the restaurant"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute left-3 bottom-3 bg-white text-[#7a2d32] text-[10px] font-semibold tracking-wider px-2.5 py-1">
                A PLACE WITH CHARACTER
              </span>
            </div>
            <div className="flex items-center justify-between mt-3">
              <h3 className="font-editorial text-xl font-medium">
                History at your table
              </h3>
              <ArrowUpRight className="w-4 h-4 text-[#8a3439]" />
            </div>
            <p className="text-xs text-[#9a8987] mt-0.5">
              Old brick, carved wood, and a peaceful courtyard.
            </p>
          </article>

          <article
            onClick={() => onNavigate('gallery')}
            className="group cursor-pointer sm:col-span-2 lg:col-span-1"
          >
            <div className="relative h-56 sm:h-64 lg:h-72 overflow-hidden rounded">
              <img
                src="/assets/wine.jpg"
                alt="Wine and candlelight at a courtyard table"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute left-3 bottom-3 bg-white text-[#7a2d32] text-[10px] font-semibold tracking-wider px-2.5 py-1">
                STAY A LITTLE LONGER
              </span>
            </div>
            <div className="flex items-center justify-between mt-3">
              <h3 className="font-editorial text-xl font-medium">
                Unhurried evenings
              </h3>
              <ArrowUpRight className="w-4 h-4 text-[#8a3439]" />
            </div>
            <p className="text-xs text-[#9a8987] mt-0.5">
              A candlelit table. Your favourite company.
            </p>
          </article>
        </div>
      </section>

      {/* Review Band */}
      <section className="bg-[#f5ece9] py-10 sm:py-12 px-3 sm:px-5 lg:px-8 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="text-[10px] tracking-[2px] uppercase text-[#8e3439] font-bold">
            WORDS FROM OUR GUESTS
          </div>
          <div className="text-[#8e3439] tracking-[4px] my-2.5">★★★★★</div>
          <blockquote className="font-editorial text-2xl sm:text-3xl leading-snug text-[#7d3438]">
            “The setting was magical, the food delicious and the staff very
            friendly and obliging.”
          </blockquote>
          <p className="text-xs text-[#8b7775] mt-3 mb-4">
            Redmond · Tripadvisor · December 2019
          </p>
          <button
            onClick={() => onNavigate('reviews')}
            className="text-xs font-semibold text-[#872f35] inline-flex items-center gap-1.5 hover:underline cursor-pointer"
          >
            More peaceful experiences <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      <VisitCallout onNavigate={onNavigate} />
    </div>
  );
}

export function StoryPage({ onNavigate }) {
  return (
    <div className="bg-[#fffdfb] text-[#3a2929]">
      <PageHeading
        eyebrow="THE HEART OF OUR KITCHEN"
        title="A place to slow down."
        text="In the heart of Bhaktapur’s old city, there is a quieter kind of dining."
      />

      <section className="max-w-[1280px] mx-auto px-3 sm:px-5 lg:px-8 pb-12 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <img
          src="/assets/entrance-large.jpg"
          alt="Historic entrance and courtyard"
          className="w-full h-72 sm:h-[420px] object-cover rounded"
        />
        <div>
          <div className="text-[10px] tracking-[2px] uppercase text-[#8e3439] font-bold">
            DATTATREYA SQUARE · BHAKTAPUR
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl leading-none mt-3 mb-5">
            Old city charm.
            <br />
            <em className="text-[#7d3035]">A warm welcome.</em>
          </h2>
          <div className="space-y-3 text-xs sm:text-sm text-[#807170] leading-relaxed">
            <p>
              Our restaurant sits in Dattatreya Square, surrounded by the
              brickwork and carved wooden details that make Bhaktapur so
              special.
            </p>
            <p>
              Come for Korean favourites, Asian dishes, signature grills and
              European classics. Stay for the courtyard, the candlelight and the
              simple pleasure of a meal shared without a rush.
            </p>
            <p>
              Whether you’re exploring the city or ordering online at home,
              there’s always a place for you at our table.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 mt-6">
            <button
              onClick={() => onNavigate('menu')}
              className="px-5 py-2.5 rounded bg-[#852a30] hover:bg-[#6e2126] text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              Order From Menu <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('visit')}
              className="px-5 py-2.5 rounded border border-[#e6d2cf] text-[#3a2929] text-xs font-semibold inline-flex items-center gap-2 cursor-pointer hover:bg-[#f5ece9]"
            >
              Find your way here <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-3 sm:px-5 lg:px-8 pb-16 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <img
          src="/assets/courtyard.jpg"
          alt="Bhaktapur courtyard"
          className="w-full h-52 object-cover rounded"
        />
        <img
          src="/assets/interior.jpg"
          alt="Warm candlelit restaurant interior"
          className="w-full h-52 object-cover rounded"
        />
        <img
          src="/assets/table.jpg"
          alt="Candlelit table"
          className="w-full h-52 object-cover rounded"
        />
      </section>
    </div>
  );
}

function PhotoDialog({ src, title, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#190809]/85 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onMouseDown={onClose}
    >
      <div
        className="relative max-w-3xl w-full"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close photo"
          className="absolute right-2 top-2 z-10 w-9 h-9 rounded-full bg-white text-[#6a2025] flex items-center justify-center shadow cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
        <img
          src={src}
          alt={title}
          className="w-full max-h-[75vh] object-contain rounded"
        />
        <h3 className="font-editorial text-xl text-white text-center mt-3">
          {title}
        </h3>
      </div>
    </div>
  );
}

export function GalleryPage({ onNavigate }) {
  const [filter, setFilter] = useState('All moments');
  const [selected, setSelected] = useState(null);
  const photos = [
    {
      src: '/assets/courtyard.jpg',
      title: 'A courtyard that slows the time',
      category: 'The space',
    },
    {
      src: '/assets/bibimbap.jpg',
      title: 'Colourful, comforting bibimbap',
      category: 'At the table',
    },
    {
      src: '/assets/wine.jpg',
      title: 'A little time to sip and savour',
      category: 'The space',
    },
    {
      src: '/assets/table.jpg',
      title: 'Dinner by candlelight',
      category: 'The space',
    },
    {
      src: '/assets/entrance.jpg',
      title: 'A warm welcome starts here',
      category: 'The space',
    },
    {
      src: '/assets/interior.jpg',
      title: 'Warm interiors and evening lanterns',
      category: 'The space',
    },
  ];
  const shown = photos.filter(
    (p) => filter === 'All moments' || p.category === filter
  );

  return (
    <div className="bg-[#fffdfb] text-[#3a2929]">
      <PageHeading
        eyebrow="A GLIMPSE OF OUR SPACE"
        title="Moments at our table."
        text="Our courtyard, our food, and the little details that make a meal feel special."
      />

      <section className="max-w-[1280px] mx-auto px-3 sm:px-5 lg:px-8 pb-16">
        <div className="flex flex-wrap gap-2 mb-5">
          {['All moments', 'The space', 'At the table'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3.5 py-1.5 rounded text-xs font-medium border cursor-pointer transition-colors ${
                filter === f
                  ? 'bg-[#852a30] border-[#852a30] text-white'
                  : 'bg-white border-[#e6d2cf] text-[#7a6664]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {shown.map((p) => (
            <button
              key={p.src}
              onClick={() => setSelected(p)}
              className="group relative h-56 rounded overflow-hidden bg-gray-200 cursor-pointer text-left"
            >
              <img
                src={p.src}
                alt={p.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#190809]/85 to-transparent text-white text-xs flex items-center justify-between">
                <span>{p.title}</span>
                <Plus className="w-4 h-4 shrink-0" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {selected && (
        <PhotoDialog {...selected} onClose={() => setSelected(null)} />
      )}
      <VisitCallout onNavigate={onNavigate} />
    </div>
  );
}

export function ReviewsPage({ onNavigate }) {
  const reviews = [
    [
      'Redmond',
      'December 2019',
      '“The setting was magical, the food delicious and the staff very friendly and obliging.”',
    ],
    [
      'T-SGlobetrotters',
      'November 2024',
      '“Our choice of chicken sizzler was excellent, tender pieces of marinated chicken breast with small salad and rice.”',
    ],
    [
      'Nimrod B',
      'May 2024',
      '“Great Korean food. The service was great. Very tasty final.”',
    ],
  ];

  return (
    <div className="bg-[#fffdfb] text-[#3a2929]">
      <PageHeading
        eyebrow="GOOD COMPANY, KIND WORDS"
        title="Loved by our guests."
        text="Real experiences from travellers who found their peaceful moment in Bhaktapur."
      />

      <section className="max-w-[1280px] mx-auto px-3 sm:px-5 lg:px-8 pb-16">
        <div className="py-4 border-b border-[#e6d2cf] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Star className="w-4 h-4 text-[#8e3439]" />
            <strong className="text-sm">4.3 / 5</strong>
            <span className="text-xs text-[#967d7b]">
              89 reviews on Tripadvisor
            </span>
          </div>
          <a
            href="https://www.tripadvisor.com/Restaurant_Review-g424934-d7707787-Reviews-Peaceful_Restaurant-Bhaktapur_Kathmandu_Valley_Bagmati_Zone_Central_Region.html"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-[#7e3035] border border-[#e6d2cf] px-3 py-1.5 inline-flex items-center gap-1.5 hover:bg-[#f5ece9]"
          >
            Read all reviews <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
          {reviews.map(([name, date, quote]) => (
            <article key={name} className="bg-[#f5ece9] p-6 rounded">
              <div className="text-[#8e3439] tracking-[3px] text-xs">
                ★★★★★
              </div>
              <blockquote className="font-editorial text-xl leading-snug text-[#743134] my-4">
                {quote}
              </blockquote>
              <h3 className="text-xs font-bold">{name}</h3>
              <p className="text-[11px] text-[#9c8583]">{date}</p>
            </article>
          ))}
        </div>
      </section>

      <VisitCallout onNavigate={onNavigate} />
    </div>
  );
}

export function VisitPage() {
  return (
    <div className="bg-[#fffdfb] text-[#3a2929]">
      <PageHeading
        eyebrow="YOUR TABLE IS WAITING"
        title="Find us in the old city."
        text="Step away from the bustle and into our peaceful corner of Dattatreya Square."
      />

      <section className="max-w-[1280px] mx-auto px-3 sm:px-5 lg:px-8 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        <img
          src="/assets/courtyard-large.jpg"
          alt="Courtyard at Peaceful Restaurant"
          className="w-full h-72 sm:h-96 object-cover rounded"
        />

        <div className="space-y-6 pt-2">
          <div className="flex gap-3">
            <MapPin className="w-5 h-5 text-[#833138] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-editorial text-xl font-medium">
                Visit {BRAND_CONFIG.name}
              </h2>
              <p className="text-xs text-[#776967] mt-1">{ADDRESS}</p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Peaceful+Restaurant+Dattatreya+Square+Bhaktapur"
                target="_blank"
                rel="noreferrer"
                className="text-xs text-[#823137] font-medium inline-flex items-center gap-1 mt-1 hover:underline"
              >
                Get directions <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="flex gap-3">
            <Phone className="w-5 h-5 text-[#833138] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-editorial text-xl font-medium">
                Let’s save you a seat.
              </h2>
              <p className="text-xs text-[#776967] mt-1">
                Call for table reservations and current opening hours.
              </p>
              <a
                href={`tel:${TEL}`}
                className="text-xs text-[#823137] font-medium inline-block mt-1 hover:underline"
              >
                {PHONE}
              </a>
            </div>
          </div>

          <div className="flex gap-3">
            <Mail className="w-5 h-5 text-[#833138] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-editorial text-xl font-medium">
                A little hello.
              </h2>
              <a
                href="mailto:peacefulresto@gmail.com"
                className="text-xs text-[#823137] font-medium inline-block mt-1 hover:underline"
              >
                peacefulresto@gmail.com
              </a>
            </div>
          </div>

          <p className="text-xs text-[#806f6d]">
            Cash &amp; online demo orders accepted. Please call ahead for group
            visits or dietary enquiries.
          </p>

          <a
            href={`tel:${TEL}`}
            className="px-5 py-2.5 rounded bg-[#852a30] hover:bg-[#6e2126] text-white text-xs font-semibold inline-flex items-center gap-2"
          >
            <Phone className="w-4 h-4" /> Call to Book a Table
          </a>
        </div>
      </section>
    </div>
  );
}

