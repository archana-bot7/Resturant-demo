import { useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight, Leaf, Mail, MapPin, Menu as MenuIcon, Phone, Plus, Search, Star, Utensils, Wine, X } from 'lucide-react'
import { menuGroups } from './menu'

const tel = '+9779841753549'
const phone = '+977 984-1753549'
const address = 'Dattatreya Square, Bhatgaon-09, Bhaktapur 44800, Nepal'
const routes = ['/', '/menu', '/story', '/gallery', '/reviews', '/visit']
const nav = [['Home','/'],['Our Menu','/menu'],['Our Story','/story'],['Gallery','/gallery'],['Reviews','/reviews'],['Visit Us','/visit']] as const

function navigate(path: string) { window.location.hash = path }
function currentRoute() { const h=window.location.hash.replace('#',''); return routes.includes(h)?h:'/' }

function Header() {
  const [open,setOpen]=useState(false)
  const [route,setRoute]=useState(currentRoute())
  useEffect(()=>{const h=()=>setRoute(currentRoute());window.addEventListener('hashchange',h);return()=>window.removeEventListener('hashchange',h)},[])
  return <>
    <div className="topbar"><div className="width topbar-inner"><span><MapPin size={13}/> Dattatreya Square, Bhaktapur</span><span className="topbar-note">A little peace in the heart of the old city</span><a href={`tel:${tel}`}><Phone size={13}/> {phone}</a></div></div>
    <header className="site-header"><div className="width header-inner">
      <button className="brand" onClick={()=>navigate('/')} aria-label="Peaceful Restaurant home"><Leaf className="brand-mark"/><span>peaceful<small>RESTAURANT · BHAKTAPUR</small></span></button>
      <nav className={`navigation ${open?'is-open':''}`} aria-label="Main navigation">{nav.map(([label,path])=><button key={path} className={route===path?'active':''} onClick={()=>{navigate(path);setOpen(false)}}>{label}</button>)}</nav>
      <a className="header-cta" href={`tel:${tel}`}>Book a Table <ArrowUpRight size={15}/></a>
      <button className="mobile-menu" aria-label={open?'Close navigation':'Open navigation'} onClick={()=>setOpen(v=>!v)}>{open?<X/>:<MenuIcon/>}</button>
    </div></header>
  </>
}

function Footer() {
  return <footer><div className="width footer-main">
    <div><button className="brand footer-brand" onClick={()=>navigate('/')}><Leaf/><span>peaceful<small>RESTAURANT · BHAKTAPUR</small></span></button><p>Good food. Warm company.<br/>A place to slow down.</p></div>
    <div><h3>Come find your peaceful moment.</h3><p>{address}</p><a href={`tel:${tel}`}>{phone}</a><br/><a href="mailto:peacefulresto@gmail.com">peacefulresto@gmail.com</a></div>
    <div className="footer-links">{nav.map(([label,path])=><button key={path} onClick={()=>navigate(path)}>{label}<ArrowUpRight size={13}/></button>)}</div>
  </div><div className="width footer-bottom"><span>© {new Date().getFullYear()} Peaceful Restaurant</span><span>Made with warmth in Bhaktapur, Nepal.</span></div></footer>
}

function PageHeading({eyebrow,title,text}:{eyebrow:string,title:string,text:string}) {
  return <div className="page-heading width"><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{text}</p></div>
}

function VisitCallout() {
  return <section className="visit-callout"><div className="width callout-inner"><div><div className="eyebrow">DATTATREYA SQUARE, BHAKTAPUR</div><h2>Make time for <em>peaceful.</em></h2><p>A good meal and a warm welcome are closer than you think.</p></div><button onClick={()=>navigate('/visit')}>Come Visit Us <ArrowUpRight size={15}/></button></div></section>
}

function FeatureMarquee() {
  const features = [
    { icon: <Utensils />, label: 'Korean, Asian & European flavours' },
    { icon: <Leaf />, label: 'Vegetarian & vegan options' },
    { icon: <Wine />, label: 'Breakfast to dinner' },
    { icon: <Utensils />, label: 'Published local Newari menu' },
    { icon: <Wine />, label: 'Courtyard dining & candlelit evenings' }
  ]

  return (
    <div className="feature-marquee" aria-hidden="true">
      <div className="feature-track">
        {[0, 1].map(copy => (
          <div className="feature-set" key={copy}>
            {features.map(feature => (
              <div className="feature-item" key={`${copy}-${feature.label}`}>
                {feature.icon}
                <span>{feature.label}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function Home() {
  return <main>
    <section className="home-hero"><img className="hero-photo" src="/assets/hero.jpg" alt="Candlelit courtyard in historic Bhaktapur" fetchPriority="high"/><div className="hero-shade"/><div className="width hero-inner">
      <div className="eyebrow hero-eyebrow"><span/>A HIDDEN GEM IN DATTATREYA SQUARE</div><h1>Peaceful<br/><em>Restaurant.</em></h1><p>Where the flavours of the world meet<br className="desktop-break"/> the timeless charm of Bhaktapur.</p>
      <div className="hero-actions"><button className="btn primary" onClick={()=>navigate('/menu')}>Explore Our Menu <ArrowUpRight size={16}/></button><a className="btn outline" href={`tel:${tel}`}><Phone size={16}/> Book a Table</a></div>
      <div className="hero-rating"><span>★★★★★</span><strong>4.3</strong><span>on Tripadvisor</span><i/><span>89 guest reviews</span></div>
    </div><div className="hero-bottom width"><span>GOOD FOOD. WARM COMPANY. BEAUTIFUL MOMENTS.</span><button onClick={()=>navigate('/story')}>Discover our story <ArrowRight size={15}/></button></div></section>
    <div className="hospitality-strip"><div className="width"><FeatureMarquee /></div></div>
    <section className="section width"><div className="section-heading"><div><div className="eyebrow">WELCOME TO OUR LITTLE CORNER</div><h2>A little escape.<br/><em>A lot to savour.</em></h2></div><div className="section-intro"><p>Tucked into historic Dattatreya Square, a quiet courtyard, fresh flavours and a warm welcome are waiting. Settle in, share a meal, and let the old city slow you down.</p><button className="text-link" onClick={()=>navigate('/story')}>Get to know us <ArrowUpRight size={16}/></button></div></div>
      <div className="experience-grid">
        <article onClick={()=>navigate('/menu')}><div className="experience-image"><img src="/assets/bibimbap.jpg" alt="Bibimbap with vegetables and fried egg"/><span>A GUEST FAVOURITE</span></div><div className="experience-title"><h3>Flavours worth discovering</h3><ArrowUpRight/></div><p>From Korean comfort food to familiar classics.</p></article>
        <article onClick={()=>navigate('/story')}><div className="experience-image"><img src="/assets/entrance.jpg" alt="Welcome entrance at Peaceful Restaurant"/><span>A PLACE WITH CHARACTER</span></div><div className="experience-title"><h3>History at your table</h3><ArrowUpRight/></div><p>Old brick, carved wood, and a peaceful courtyard.</p></article>
        <article onClick={()=>navigate('/gallery')}><div className="experience-image"><img src="/assets/wine.jpg" alt="Wine and candlelight at a courtyard table"/><span>STAY A LITTLE LONGER</span></div><div className="experience-title"><h3>Unhurried evenings</h3><ArrowUpRight/></div><p>A candlelit table. Your favourite company.</p></article>
      </div>
    </section>
    <section className="review-band"><div className="width review-band-inner"><div className="eyebrow">WORDS FROM OUR GUESTS</div><div className="stars">★★★★★</div><blockquote>“The setting was magical, the food delicious and the staff very friendly and obliging.”</blockquote><p>Redmond · Tripadvisor · December 2019</p><button className="text-link" onClick={()=>navigate('/reviews')}>More peaceful experiences <ArrowUpRight size={16}/></button></div></section>
    <VisitCallout/>
  </main>
}

function RestaurantMenu() {
  const [category,setCategory]=useState('All')
  const [query,setQuery]=useState('')
  const categories=['All','Breakfast','Starters & Soups','Asian','Continental','Nepali & Newari','Desserts','Drinks']
  const q=query.trim().toLowerCase()
  const filtered=menuGroups.filter(g=>category==='All'||g.category===category).map(g=>({...g,entries:g.entries.filter(([name,,note])=>`${name} ${note??''}`.toLowerCase().includes(q))})).filter(g=>g.entries.length)
  return <main className="menu-page">
    <PageHeading eyebrow="FROM OUR RESTAURANT’S MENU" title="Something to savour." text="Breakfasts, local Newari favourites, Asian dishes, continental classics and something sweet."/>
    <section className="width menu-container">
      <aside className="menu-disclaimer"><strong>A note on prices</strong><p>This is the published 2018 menu. Prices are in Nepalese rupees (NPR), with local taxes and service included. Please call to confirm current prices and availability.</p><a href="https://peacefulresto.wordpress.com/ourmenu/" target="_blank" rel="noreferrer">View the original menu source <ArrowUpRight size={14}/></a></aside>
      <div className="menu-toolbar"><div className="category-tabs">{categories.map(c=><button key={c} className={category===c?'selected':''} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div><label className="menu-search"><Search size={16}/><input aria-label="Search dishes" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search dishes…"/></label></div>
      <div className="menu-results" aria-live="polite">{filtered.length?<div className="menu-groups">{filtered.map(group=><section className="menu-group" key={group.category}><h2>{group.category}</h2>{group.entries.map(([name,price,note])=><article className="dish-row"><div><h3>{name}</h3>{note&&<p>{note}</p>}</div><strong>Rs. {price.toLocaleString('en-NP')}</strong></article>)}</section>)}</div>:<div className="empty-state"><h2>No dishes found.</h2><p>Try another dish or category.</p><button className="btn primary" onClick={()=>{setCategory('All');setQuery('')}}>Clear filters</button></div>}</div>
      <div className="menu-enquiry"><div><strong>Looking for Korean favourites or today’s specials?</strong><p>Call us for the latest additions.</p></div><a className="btn primary" href={`tel:${tel}`}><Phone size={16}/> Ask about today’s menu</a></div>
    </section>
    <VisitCallout/>
  </main>
}

function Story() {
  return <main><PageHeading eyebrow="THE HEART OF PEACEFUL" title="A place to slow down." text="In the heart of Bhaktapur’s old city, there is a quieter kind of dining."/><section className="width story-layout"><img src="/assets/entrance-large.jpg" alt="Historic entrance and courtyard at Peaceful Restaurant"/><div><div className="eyebrow">DATTATREYA SQUARE · BHAKTAPUR</div><h2>Old city charm.<br/><em>A warm welcome.</em></h2><p>Peaceful Restaurant sits in Dattatreya Square, surrounded by the brickwork and carved wooden details that make Bhaktapur so special.</p><p>Come for Korean favourites, Asian dishes and European classics. Stay for the courtyard, the candlelight and the simple pleasure of a meal shared without a rush.</p><p>Whether you’re exploring the city or catching up with friends, there’s a place for you at our table.</p><button className="btn primary" onClick={()=>navigate('/visit')}>Find your way here <ArrowUpRight size={16}/></button></div></section><section className="width story-gallery"><img src="/assets/courtyard.jpg" alt="Bhaktapur courtyard"/><img src="/assets/interior.jpg" alt="Warm candlelit restaurant interior"/><img src="/assets/table.jpg" alt="Candlelit table"/></section></main>
}

function PhotoDialog({src,title,onClose}:{src:string,title:string,onClose:()=>void}) {
  useEffect(()=>{const on=(e:KeyboardEvent)=>e.key==='Escape'&&onClose();document.addEventListener('keydown',on);return()=>document.removeEventListener('keydown',on)},[onClose])
  return <div className="dialog-backdrop" role="dialog" aria-modal="true" aria-label={title} onMouseDown={onClose}><div className="photo-dialog" onMouseDown={e=>e.stopPropagation()}><button className="dialog-close" aria-label="Close photo" onClick={onClose}><X/></button><img src={src} alt={title}/><h3>{title}</h3></div></div>
}

function Gallery() {
  const [filter,setFilter]=useState('All moments')
  const [selected,setSelected]=useState<{src:string,title:string}|null>(null)
  const photos=[
    {src:'/assets/courtyard.jpg',title:'A courtyard that slows the time',category:'The space'},
    {src:'/assets/bibimbap.jpg',title:'Colourful, comforting bibimbap',category:'At the table'},
    {src:'/assets/wine.jpg',title:'A little time to sip and savour',category:'The space'},
    {src:'/assets/table.jpg',title:'Dinner by candlelight',category:'The space'},
    {src:'/assets/entrance.jpg',title:'A warm welcome starts here',category:'The space'},
    {src:'/assets/interior.jpg',title:'Warm interiors and evening lanterns',category:'The space'}
  ]
  const shown=photos.filter(p=>filter==='All moments'||p.category===filter)
  return <main><PageHeading eyebrow="A GLIMPSE OF PEACEFUL" title="Moments at our table." text="Our courtyard, our food, and the little details that make a meal feel special."/><section className="width gallery-section"><div className="category-tabs gallery-tabs">{['All moments','The space','At the table'].map(f=><button key={f} className={filter===f?'selected':''} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="photo-grid">{shown.map(p=><button key={p.src} className="gallery-photo" onClick={()=>setSelected(p)}><img src={p.src} alt={p.title}/><span>{p.title}<Plus/></span></button>)}</div></section>{selected&&<PhotoDialog {...selected} onClose={()=>setSelected(null)}/>}<VisitCallout/></main>
}

function Reviews() {
  const reviews=[
    ['Redmond','December 2019','“The setting was magical, the food delicious and the staff very friendly and obliging.”'],
    ['T-SGlobetrotters','November 2024','“Our choice of chicken sizzler was excellent, tender pieces of marinated chicken breast with small salad and rice.”'],
    ['Nimrod B','May 2024','“Great Korean food. The service was great. Very tasty final.”']
  ] as const
  return <main><PageHeading eyebrow="GOOD COMPANY, KIND WORDS" title="Loved by our guests." text="Real experiences from travellers who found their peaceful moment in Bhaktapur."/><section className="width reviews-section"><div className="review-summary"><div><Star/><strong>4.3 / 5</strong><span>89 reviews on Tripadvisor</span></div><a href="https://www.tripadvisor.com/Restaurant_Review-g424934-d7707787-Reviews-Peaceful_Restaurant-Bhaktapur_Kathmandu_Valley_Bagmati_Zone_Central_Region.html" target="_blank" rel="noreferrer">Read all reviews <ArrowUpRight size={14}/></a></div><div className="review-cards">{reviews.map(([name,date,quote])=><article key={name}><div className="stars">★★★★★</div><blockquote>{quote}</blockquote><h3>{name}</h3><p>{date}</p></article>)}</div></section><VisitCallout/></main>
}

function Visit() {
  return <main><PageHeading eyebrow="YOUR TABLE IS WAITING" title="Find us in the old city." text="Step away from the bustle and into our peaceful corner of Dattatreya Square."/><section className="width visit-layout"><img src="/assets/courtyard-large.jpg" alt="Courtyard at Peaceful Restaurant"/><div className="visit-details">
    <section><div className="visit-icon"><MapPin/></div><div><h2>Visit Peaceful</h2><p>{address}</p><a href="https://www.google.com/maps/search/?api=1&query=Peaceful+Restaurant+Dattatreya+Square+Bhaktapur" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={14}/></a></div></section>
    <section><div className="visit-icon"><Phone/></div><div><h2>Let’s save you a seat.</h2><p>Call for table reservations and current opening hours.</p><a href={`tel:${tel}`}>{phone}</a></div></section>
    <section><div className="visit-icon"><Mail/></div><div><h2>A little hello.</h2><a href="mailto:peacefulresto@gmail.com">peacefulresto@gmail.com</a></div></section>
    <p className="cash-note">Cash payments accepted. Please call ahead for group visits or dietary enquiries.</p><a className="btn primary" href={`tel:${tel}`}><Phone size={16}/> Call to Book a Table</a>
  </div></section></main>
}

export default function App(){
  const [route,setRoute]=useState(currentRoute())
  useEffect(()=>{const h=()=>{setRoute(currentRoute());window.scrollTo(0,0)};window.addEventListener('hashchange',h);return()=>window.removeEventListener('hashchange',h)},[])
  const page=route==='/'?<Home/>:route==='/'?null:null
  let content
  if(route==='/' ) content=<Home/>; else if(route==='/' ) content=null; else if(route==='/' ) content=null
  else if(route==='/menu') content=<RestaurantMenu/>;else if(route==='/story') content=<Story/>;else if(route==='/gallery') content=<Gallery/>;else if(route==='/reviews') content=<Reviews/>;else if(route==='/visit') content=<Visit/>;else content=<Home/>
  return <><Header/><div key={route}>{content}</div><Footer/></>
}
