

import React, { useEffect, useState } from 'react';

import {
    Routes,
    Route,
    Link,
    useLocation,
} from 'react-router-dom';

import { motion, AnimatePresence } from 'framer-motion';

import {
    Menu,
    X,
    ArrowUpRight,
    ArrowUp,
    Globe,
    BriefcaseBusiness,
    Code2,
    Mail,
    Phone,
    MapPin,
    Send,
    ChevronRight,
    Search,
    Clock,
    Calendar,
    ArrowLeft,
    Download,
    Sun,
    Moon,
} from 'lucide-react';

import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaGithub,
} from 'react-icons/fa';

import { FaXTwitter } from 'react-icons/fa6';

import {
    profile,
    services,
    posts,
    categories,
} from './config.js';



/* =========================================
   1. SOCIAL MEDIA LINKS
========================================= */


const socials = [
    {
        label: 'Facebook',
        icon: FaFacebookF,
        href: profile.facebook,
    },
    {
        label: 'Instagram',
        icon: FaInstagram,
        href: profile.instagram,
    },
    {
        label: 'LinkedIn',
        icon: FaLinkedinIn,
        href: profile.linkedin,
    },
    {
        label: 'GitHub',
        icon: FaGithub,
        href: profile.github,
    },
{
    label: 'X',
    icon: FaXTwitter,
    href: profile.x,
},
];


/* =========================================
   2. SOCIAL MEDIA COMPONENT
========================================= */

const animatedWords = [
    'Brand Growth.',
    'Creative Content.',
    'Digital Strategy.',
    'Online Impact.',
];

function AnimatedText() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % animatedWords.length);
        }, 2500);

        return () => clearInterval(timer);
    }, []);

    return (
        <span className="animated-text-wrapper">
            <AnimatePresence mode="wait">
                <motion.span
                    key={animatedWords[index]}
                    className="animated-text"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                >
                    {animatedWords[index]}
                </motion.span>
            </AnimatePresence>
        </span>
    );
}


function Reveal({ children, delay = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
                duration: 0.7,
                delay,
                ease: "easeOut",
            }}
        >
            {children}
        </motion.div>
    );
}


function Socials() {
    return (
        <div className="socials">
            {socials.map(({ label, icon: Icon, href }) => (
                <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                >
                    <Icon size={18} />
                </a>
            ))}
        </div>
    );
}


/* =========================================
   3. NAVIGATION BAR
========================================= */



function Header({ theme, onToggleTheme }) {
    const [open, setOpen] = useState(false);
    const location = useLocation();

    const [activeSection, setActiveSection] = useState('home');

useEffect(() => {
    setActiveSection('home');

    if (location.pathname !== '/') {
        return;
    }

    let observer;

    const timeoutId = setTimeout(() => {
        const sections = ['about', 'services', 'contact'];

        observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            {
                rootMargin: '-30% 0px -60% 0px',
            }
        );

        sections.forEach((id) => {
            const section = document.getElementById(id);

            if (section) {
                observer.observe(section);
            }
        });

        if (window.scrollY < 300) {
            setActiveSection('home');
        }
    }, 500);

    const handleScroll = () => {
        if (window.scrollY < 300) {
            setActiveSection('home');
        }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
        clearTimeout(timeoutId);

        if (observer) {
            observer.disconnect();
        }

        window.removeEventListener('scroll', handleScroll);
    };
}, [location.pathname, location.key]);

    const navigation = [
        ['Home', '/'],
        ['Blog', '/blog'],
        ['About', '/#about'],
        ['Services', '/#services'],
        ['Contact', '/#contact'],
    ];
    return (
      
<header className="nav">

    {/* Logo */}
    <Link to="/" className="logo">
        SM<span>.</span>
    </Link>

    {/* Navigation links */}
    <nav className={open ? 'navlinks open' : 'navlinks'}>

        {navigation.map(([name, url]) => {
           const isActive =
    url === '/blog'
        ? location.pathname === '/blog'
        : location.pathname === '/' &&
          (
              url === '/'
                  ? activeSection === 'home'
                  : activeSection === url.split('#')[1]
          );

            return (
                <Link
                    key={name}
                    to={url}
                    className={isActive ? 'active' : ''}
                    onClick={() => setOpen(false)}
                >
                    {name}

                    <motion.span
                        className="nav-underline"
                        initial={false}
                        animate={{
                            scaleX: isActive ? 1 : 0,
                        }}
                        transition={{
                            duration: 0.3,
                            ease: "easeOut",
                        }}
                    />

                </Link>
            );
        })}

    </nav>


    {/* Dark mode toggle */}
    <motion.button
        className="theme-toggle"
        type="button"
        onClick={onToggleTheme}
        aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
    >
        {theme === 'light' ? (
            <Moon size={20} />
        ) : (
            <Sun size={20} />
        )}
    </motion.button>


    {/* Contact button */}
    <motion.a
        className="navcta"
        href={`mailto:${profile.email}`}
        whileHover={{
            scale: 1.05,
            y: -2,
        }}
        whileTap={{
            scale: 0.95,
        }}
        transition={{
            duration: 0.2,
        }}
    >
        Let's Talk
        <ArrowUpRight size={16} />
    </motion.a>

    {/* Mobile menu button */}
    <button
        className="mobile-toggle"
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
        aria-expanded={open}
    >
        {open ? <X /> : <Menu />}
    </button>

</header>

    );
}


/* =========================================
   4. PAGE SCROLL HANDLER
========================================= */



function PageScrollHandler() {
    const location = useLocation();
    const { pathname, hash } = location;

    const [scrollProgress, setScrollProgress] = useState(0);
    const [showBackToTop, setShowBackToTop] = useState(false);

    // Handle page and section scrolling
    useEffect(() => {
        if (hash) {
            const sectionId = decodeURIComponent(hash.slice(1));

            const timer = window.setTimeout(() => {
                const section = document.getElementById(sectionId);

                if (section) {
                    section.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                    });
                }
            }, pathname === '/' ? 200 : 0);

            return () => window.clearTimeout(timer);
        }

        window.scrollTo({
            top: 0,
            behavior: 'instant',
        });

    }, [pathname, hash, location.key]);


    // Scroll progress and Back to Top button
    useEffect(() => {
        const updateProgress = () => {
            const scrollableHeight =
                document.documentElement.scrollHeight - window.innerHeight;

            const progress = scrollableHeight > 0
                ? (window.scrollY / scrollableHeight) * 100
                : 0;

            setScrollProgress(progress);
            setShowBackToTop(window.scrollY > 400);
        };

        updateProgress();

        window.addEventListener('scroll', updateProgress, {
            passive: true,
        });

        window.addEventListener('resize', updateProgress);

        return () => {
            window.removeEventListener('scroll', updateProgress);
            window.removeEventListener('resize', updateProgress);
        };

    }, [pathname, hash]);


    return (
        <>
            <div className="scroll-progress-track">
                <div
                    className="scroll-progress-bar"
                    style={{ width: `${scrollProgress}%` }}
                />
            </div>

            <AnimatePresence>
                {showBackToTop && (
                    <motion.button
                        className="back-to-top"
                        type="button"
                        aria-label="Back to top"
                        initial={{ opacity: 0, y: 20, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.8 }}
                        whileHover={{ y: -5, scale: 1.08 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => {
                            window.scrollTo({
                                top: 0,
                                behavior: 'smooth',
                            });
                        }}
                    >
                        <ArrowUp size={20} />
                    </motion.button>
                )}
            </AnimatePresence>
        </>
    );
}




/* =========================================
   5. FOOTER
========================================= */

function Footer() {
    return (
        <footer className="footer">

            <div className="foot-top">

                {/* Footer introduction */}
                <div>
                    <Link className="logo" to="/">
                        SM<span>.</span>
                    </Link>

                    <p>
                        Thoughtful social marketing.
                        <br />
                        Meaningful connections.
                    </p>

                    <Socials />
                </div>

                {/* Footer navigation */}
                <div className="footlinks">
                    <Link to="/">Home</Link>
                    <Link to="/blog">Blog</Link>
                    <Link to="/#about">About</Link>
                    <Link to="/#services">Services</Link>
                    <Link to="/#contact">Contact</Link>
                </div>

                {/* Contact information */}
                <div className="footcontact">

                    <a href={`mailto:${profile.email}`}>
                        <Mail size={16} />
                        {profile.email}
                    </a>

                    <a
                        href={`https://wa.me/${profile.phone.replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <Phone size={16} />
                        WhatsApp
                    </a>

                    <span>
                        <MapPin size={16} />
                        {profile.location}
                    </span>

                </div>

            </div>

            {/* Copyright */}
            <div className="foot-bottom">
                <span>
                    © {new Date().getFullYear()} {profile.name}
                </span>

                <span>Made with intention.</span>
            </div>

        </footer>
    );
}


/* =========================================
   6. HOME PAGE
========================================= */

function Home() {
    const [form, setForm] = useState({
        name: '',
        email: '',
        service: '',
        message: '',
    });

    const [status, setStatus] = useState('');
    const [loading, setLoading] = useState(false);



/* Contact form submission */
const handleSubmit = async (event) => {
    event.preventDefault();

    setStatus('');

    if (
        !form.name.trim() ||
        !form.email.includes('@') ||
        !form.message.trim()
    ) {
        setStatus(
            'Please complete your name, valid email, and message.'
        );
        return;
    }

    setLoading(true);

    try {
        const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

        if (!accessKey) {
            throw new Error('Web3Forms access key is missing.');
        }

        const response = await fetch(
            'https://api.web3forms.com/submit',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({
                    access_key: accessKey,
                    name: form.name,
                    email: form.email,
                    service: form.service,
                    message: form.message,
                }),
            }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || 'Message submission failed.'
            );
        }

        setStatus('Message sent successfully. Thank you!');

        setForm({
            name: '',
            email: '',
            service: '',
            message: '',
        });

    } catch (error) {
        console.error('Contact form error:', error);

        setStatus(
            'Could not send your message. Please try again or email me directly.'
        );

    } finally {
        setLoading(false);
    }
};



    /* Update contact form fields */
    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    };


    return (
        <>

            {/* =================================
                HERO SECTION
            ================================= */}

            <section className="hero">

                {/* Hero text */}
                <div className="hero-copy">

                    <div className="eyebrow">
                        <span className="dot" />
                        AVAILABLE FOR OPPORTUNITIES
                    </div>

                    
                    <h1>
                        Turning Social Media Into{' '}
                        <AnimatedText />
                    </h1>


                    <p className="lead">
                        I'm {profile.name}, a Social Media Marketing
                        Specialist passionate about helping brands
                        build meaningful connections, strengthen
                        their online presence, and achieve business
                        goals through creative content and strategic
                        social media marketing.
                    </p>

                    
<div className="buttons">

    <a className="btn primary" href="#services">
        Explore My Services
        <ArrowUpRight />
    </a>

    <a className="btn secondary" href="#contact">
        Let's Work Together
        <ChevronRight />
    </a>


<a
    className="btn secondary"
    href="/Shaktibya-Munikar-CV.pdf"
    target="_blank"
    rel="noopener noreferrer"
>
    Download My CV
    <Download />
</a>


</div>


                    <Socials />

                    <div className="hero-meta">

                        <span>
                            <MapPin size={15} />
                            Kathmandu, Nepal
                        </span>

                        <span>
                            Social Media · Content · Meta Ads
                        </span>

                    </div>

                </div>




{/* Hero profile image */}
<motion.div
    className="hero-visual"
    animate={{
        y: [0, -12, 0],
        rotate: [0, 1, 0, -1, 0],
    }}
    transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
    }}
>

    <div className="halo" />

    <div className="portrait">

        <img
            src={profile.photo}
            alt={`${profile.name}, Social Media Marketing Specialist`}
            onError={(event) => {
                event.currentTarget.style.opacity = 0;
            }}
        />

        <div className="portrait-placeholder">
            Profile photo unavailable
        </div>

    </div>

    {/* Floating information cards */}
    <div className="floating-tag tag-one">
        <span className="tag-icon">✳</span>

        <span>
            Strategy
            <br />
            <b>with purpose</b>
        </span>
    </div>

    <div className="floating-tag tag-two">
        <span className="tag-icon">↗</span>

        <span>
            Creative content
            <br />
            <b>and connection</b>
        </span>
    </div>

    <div className="visual-label">
        SHAKTIBYA / MARKETING
    </div>

</motion.div>

</section>


            {/* =================================
                SKILLS TICKER
            ================================= */}

            <div className="ticker">
                <span>CONTENT STRATEGY</span>
                ✳
                <span>COMMUNITY</span>
                ✳
                <span>PAID SOCIAL</span>
                ✳
                <span>BRAND STORY</span>
                ✳
                <span>CONTENT STRATEGY</span>
                ✳
            </div>


          
            {/* =================================
                ABOUT SECTION
            ================================= */}

<motion.section
    id="about"
    className="section about"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{
        once: true,
        amount: 0.1,
    }}
    transition={{
        duration: 1,
        ease: "easeOut",
    }}
>

                <div className="section-label">
                    01 / ABOUT ME
                </div>

                <div className="section-grid">

                    <h2>
                        Marketing that
                        <br />
                        <em>connects</em> people.
                    </h2>

                    <div>

                        <p className="bigtext">
                            Successful social media marketing is
                            more than posting. It's about
                            understanding audiences, building
                            meaningful connections, communicating
                            a brand's value, and creating strategies
                            that support real business objectives.
                        </p>

                        <p>
                            With {profile.experience} at {profile.company},
                            I've worked across social campaign
                            planning, content creation, paid social,
                            audience interaction, and community
                            management. I enjoy turning ideas into
                            purposeful content and practical
                            strategies that help brands show up
                            with clarity.
                        </p>

                        <a className="textlink" href="#contact">
                            Let's connect
                            <ArrowUpRight />
                        </a>

                    </div>

                </div>

                {/* About facts */}
                <div className="about-facts">

                    <div>
                        <span>EXPERIENCE</span>
                        <strong>{profile.experience}</strong>
                        <small>{profile.company}</small>
                    </div>

                    <div>
                        <span>FOCUS</span>
                        <strong>Social-first</strong>
                        <small>Content & campaigns</small>
                    </div>

                    <div>
                        <span>LOCATION</span>
                        <strong>Kathmandu</strong>
                        <small>Nepal</small>
                    </div>

                </div>

            </motion.section>



            {/* =================================
                SERVICES SECTION
            ================================= */}

           <motion.section
    id="services"
    className="section services"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{
        once: true,
        amount: 0.1,
    }}
    transition={{
        duration: 1,
        ease: "easeOut",
    }}
>

                <div className="section-label">
                    02 / WHAT I DO
                </div>

                <div className="section-heading">

                    <h2>
                        Services built around
                        <br />
                        <em>your brand.</em>
                    </h2>

                    <p>
                        From planning to publishing and performance
                        review, practical support for your social
                        presence.
                    </p>

                </div>

                
<div className="service-grid">

    {services.map(([name, description], index) => (
        <motion.article
            key={name}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
                duration: 0.7,
                delay: index * 0.2,
                ease: "easeOut",
            }}
            whileHover={{ y: -5 }}
            className="service-card"
        >
            <span className="service-no">
                {String(index + 1).padStart(2, '0')}
            </span>

            <h3>{name}</h3>

            <p>{description}</p>

            <ArrowUpRight className="service-arrow" />

        </motion.article>
    ))}

</div>

</motion.section>



            {/* =================================
                EXPERIENCE SECTION
            ================================= */}

            
<motion.section
    id="experience"
    className="section experience"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{
        once: true,
        amount: 0.1,
    }}
    transition={{
        duration: 1,
        ease: "easeOut",
    }}
>

    <div className="section-label">
        03 / EXPERIENCE
    </div>

    <div className="exp-card">

        <motion.div
            className="exp-top"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
        >

            <div>

                <div className="eyebrow purple">
                    PROFESSIONAL EXPERIENCE
                </div>

                <h2>{profile.role}</h2>

                <h3>
                    {profile.company}
                    <span> · Kathmandu, Nepal</span>
                </h3>

            </div>

            <div className="exp-date">
                {profile.experience.toUpperCase()}
            </div>

        </motion.div>

        <ul>
            {[
                'Developed social media plans to strengthen awareness, visibility, and audience engagement.',

                'Planned and executed campaigns to reach relevant audiences and encourage interaction.',

                'Created engaging content, captions, promotional copy, and platform-specific campaigns.',

                'Managed communities by responding to inquiries, feedback, and concerns.',

                'Collaborated with sales and marketing teams to align activities with business goals.',

                'Promoted products and services through videos, tutorials, and creative content.',
            ].map((item, index) => (
                <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                        duration: 0.6,
                        delay: index * 0.15,
                        ease: "easeOut",
                    }}
                >
                    {item}
                </motion.li>
            ))}
        </ul>

    </div>

</motion.section>



            {/* =================================
                SKILLS & TOOLS SECTION
            ================================= */}

           
<motion.section
    id="skills"
    className="section skills"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{
        once: true,
        amount: 0.1,
    }}
    transition={{
        duration: 1,
        ease: "easeOut",
    }}
>

    <div className="section-label">
        04 / SKILLS & TOOLS
    </div>

    <h2>
        Things I work <em>with.</em>
    </h2>

    <div className="skill-groups">

        {[
            [
                'Marketing & Strategy',
                [
                    'Social Media Strategy',
                    'Campaign Planning',
                    'Paid Social Advertising',
                    'Audience Engagement',
                    'Community Management',
                    'Brand Management',
                    
                ],
            ],

            [
                'Platforms & Tools',
                [
                    'Meta Ads Manager',
                    'Facebook',
                    'Instagram',
                    'Social Media Analytics',
                    'Scheduling Tools',
                ],
            ],

            [
                'Creative',
                [
                    'Content Creation',
                    'Video Production',
                    'Basic Video Editing',
                    'Promotional Content',
                    'Marketing Copywriting',
                ],
            ],
        ].map(([label, tags], groupIndex) => (

            <motion.div
                className="skill-group"
                key={label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                    duration: 0.7,
                    delay: groupIndex * 0.2,
                    ease: "easeOut",
                }}
            >

               <h3>
    <span className="skill-icon">
        {label === 'Marketing & Strategy' && '🎯'}
        {label === 'Platforms & Tools' && '💻'}
        {label === 'Creative' && '🎬'}
    </span>

    {label}
</h3>

                <div className="chips">

                    {tags.map((tag, index) => (
                        <motion.span
                            key={tag}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.4,
                                delay: index * 0.08,
                            }}
                        >
                            {tag}
                        </motion.span>
                    ))}

                </div>

            </motion.div>

        ))}

    </div>

    {/* Languages */}
<motion.div
    className="languages"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{
        duration: 0.8,
        delay: 0.3,
    }}
>

    <div className="languages-heading">
        <span>LANGUAGES</span>
        <p>Communication across cultures.</p>
    </div>

    <div className="language-list">

        {[
            ['Nepali', 'Fluent'],
            ['English', 'Proficient'],
            ['Hindi', 'Proficient'],
            ['Newari', 'Proficient'],
        ].map(([language, level], index) => (
            <motion.div
                className="language-item"
                key={language}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                }}
            >
                <div className="language-info">
                    <h4>{language}</h4>
                    <span>{level}</span>
                </div>

                <div className="language-dot">
                    <span />
                </div>
            </motion.div>
        ))}

    </div>

</motion.div>

</motion.section>


            {/* =================================
                WORK PROCESS SECTION
            ================================= */}

           
<motion.section
    id="process"
    className="section process"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{
        once: true,
        amount: 0.1,
    }}
    transition={{
        duration: 1,
        ease: "easeOut",
    }}
>

    <div className="section-label">
        05 / HOW I WORK
    </div>

    <h2>
        A thoughtful process.
        <br />
        <em>Clear direction.</em>
    </h2>

    <div className="process-grid">

        {[
            [
                '01',
                'Research & Discovery',
                'Understand the business, audience, competitors, and goals.',
            ],
            [
                '02',
                'Strategy & Planning',
                'Set content direction, priorities, and a campaign plan.',
            ],
            [
                '03',
                'Create & Execute',
                'Create content, organize publishing, and run campaigns.',
            ],
            [
                '04',
                'Analyze & Optimize',
                'Review performance and use learning to improve.',
            ],
        ].map(([number, title, description], index) => (

            <motion.article
                key={number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                    duration: 0.7,
                    delay: index * 0.2,
                    ease: "easeOut",
                }}
                whileHover={{ y: -5 }}
            >

                <span>{number}</span>

                <h3>{title}</h3>

                <p>{description}</p>

            </motion.article>

        ))}

    </div>

</motion.section>



            {/* =================================
                CONTACT SECTION
            ================================= */}

           
<motion.section
    id="contact"
    className="section contact"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{
        once: true,
        amount: 0.1,
    }}
    transition={{
        duration: 1,
        ease: "easeOut",
    }}
>

    <div className="section-label">
        06 / CONTACT
    </div>

    <div className="contact-grid">

        {/* Contact introduction */}
        <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >

            <h2>
                Have a Project in Mind?
                <br />
                <em>Let's Make It Happen.</em>
            </h2>

            <p>
                Whether you're looking to strengthen your
                brand's online presence, improve audience
                engagement, or launch effective social
                media campaigns, I'd love to hear about
                your project.
            </p>

            <motion.div
                className="contact-links"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
            >

<a href={`mailto:${profile.email}`}>
    <span className="contact-icon">
        <Mail />
    </span>
    {profile.email}
</a>

<a
    href={`https://wa.me/${profile.phone.replace(/\D/g, '')}`}
    target="_blank"
    rel="noopener noreferrer"
>
    <span className="contact-icon">
        <Phone />
    </span>
    Chat on WhatsApp
</a>

<span>
    <span className="contact-icon">
        <MapPin />
    </span>
    {profile.location}
</span>

            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.4 }}
            >
                <Socials />
            </motion.div>

        </motion.div>


        {/* Contact form */}
        <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
                duration: 0.8,
                delay: 0.2,
            }}
        >

            <label>
                Full Name

                <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                />
            </label>

            <label>
                Email Address

                <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                />
            </label>

            <label>
                Service Required

                <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                >
                    <option value="">
                        Choose a service
                    </option>

                    {services.map(([service]) => (
                        <option key={service} value={service}>
                            {service}
                        </option>
                    ))}
                </select>
            </label>

            <label>
                Project Details

                <textarea
                    name="message"
                    rows="4"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me a little about your project..."
                    required
                />
            </label>

            <button
                className="btn primary"
                type="submit"
                disabled={loading}
            >
                {loading ? 'Sending...' : 'Send Message'}
                <Send />
            </button>

            {status && (
                <p className="form-status" role="status">
                    {status}
                </p>
            )}

        </motion.form>

    </div>

</motion.section>



            {/* Footer */}
            <Footer />

        </>
    );
}


/* =========================================
   7. BLOG PAGE
========================================= */

function Blog() {
    const [category, setCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const featuredPost = posts.find((post) => post.featured);

    const filteredPosts = posts.filter((post) => {
        const matchesCategory =
            category === 'All' || post.category === category;

        const searchText = (
            `${post.title} ${post.excerpt} ${post.category}`
        ).toLowerCase();

        const matchesSearch = searchText.includes(
            searchQuery.toLowerCase()
        );

        return matchesCategory && matchesSearch;
    });

    return (
        <>

            {/* Blog introduction */}
            <section className="bloghero">

                <div className="eyebrow">
                    <span className="dot" />
                    THE MARKETING JOURNAL
                </div>

                <h1>
                    Insights on Social Media
                    <em> & Marketing.</em>
                </h1>

                <p>
                    Thoughts, strategies, practical tips, and
                    insights on social media marketing, content
                    creation, Meta advertising, and building
                    stronger brands online.
                </p>

            </section>


            {/* Featured article */}
            {featuredPost && (

                <section className="featured">

                    <Link
                        to={`/blog/${featuredPost.id}`}
                        className="featured-image"
                    >
                        <img
                            src={featuredPost.image}
                            alt={featuredPost.title}
                        />
                    </Link>

                    <div className="featured-copy">

                        <span className="eyebrow purple">
                            FEATURED ARTICLE · {featuredPost.category}
                        </span>

                        <h2>
                            <Link to={`/blog/${featuredPost.id}`}>
                                {featuredPost.title}
                            </Link>
                        </h2>

                        <p>{featuredPost.excerpt}</p>

                        <div className="post-meta">

                            <span>
                                <Calendar />
                                {featuredPost.date}
                            </span>

                            <span>
                                <Clock />
                                {featuredPost.minutes} min read
                            </span>

                        </div>

                        <Link
                            className="textlink"
                            to={`/blog/${featuredPost.id}`}
                        >
                            Read article
                            <ArrowUpRight />
                        </Link>

                    </div>

                </section>

            )}


            {/* Blog listing */}
            <section className="section bloglist">

                <div className="blog-list-head">

                    <div>
                        <div className="section-label">
                            THE LATEST
                        </div>

                        <h2>Recent articles</h2>
                    </div>

                    {/* Search */}
                    <label className="search">

                        <Search />

                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(event) =>
                                setSearchQuery(event.target.value)
                            }
                            placeholder="Search articles"
                        />

                    </label>

                </div>


                {/* Category filters */}
                <div className="filters">

                    {categories.map((item) => (

                        <button
                            type="button"
                            className={
                                category === item ? 'selected' : ''
                            }
                            key={item}
                            onClick={() => setCategory(item)}
                        >
                            {item}
                        </button>

                    ))}

                </div>


                {/* Blog cards */}
                <div className="blog-grid">

                    {filteredPosts
                        .filter((post) => post !== featuredPost)
                        .map((post) => (
                            <BlogCard key={post.id} post={post} />
                        ))}

                    {filteredPosts.length === 0 && (
                        <p>No articles match this search.</p>
                    )}

                    {category === 'All' &&
                        !searchQuery &&
                        featuredPost && (
                            <BlogCard post={featuredPost} />
                        )}

                </div>

                <p className="sample-note">
                    Sample articles for layout demonstration.
                    Replace or edit article content in
                    {' '}
                    <code>src/config.js</code>
                    {' '}
                    before publishing.
                </p>

            </section>

            <Footer />

        </>
    );
}


/* =========================================
   8. BLOG CARD COMPONENT
========================================= */

function BlogCard({ post }) {
    return (
        <Link
            className="blog-card"
            to={`/blog/${post.id}`}
        >

            <div className="blog-thumb">

                <img
                    loading="lazy"
                    src={post.image}
                    alt={post.title}
                />

            </div>

            <div className="blog-card-copy">

                <span className="category">
                    {post.category}
                </span>

                <h3>{post.title}</h3>

                <p>{post.excerpt}</p>

                <div className="post-meta">

                    <span>{post.date}</span>

                    <span>
                        <Clock />
                        {post.minutes} min
                    </span>

                </div>

                <span className="textlink">
                    Read article
                    <ArrowUpRight />
                </span>

            </div>

        </Link>
    );
}


/* =========================================
   9. SINGLE BLOG ARTICLE PAGE
========================================= */

function Article() {
    const location = useLocation();

    const articleId = location.pathname
        .split('/')
        .filter(Boolean)
        .at(-1);

    const post = posts.find((item) => item.id === articleId);


    /* Article not found */
    if (!post) {
        return (
            <>
                <section className="article">

                    <Link to="/blog" className="textlink">
                        <ArrowLeft />
                        Back to Blog
                    </Link>

                    <h1>Article not found</h1>

                </section>

                <Footer />
            </>
        );
    }


    return (
        <>

            <article className="article">

                {/* Back button */}
                <Link to="/blog" className="textlink">
                    <ArrowLeft />
                    Back to Blog
                </Link>


                {/* Article heading */}
                <div className="article-head">

                    <span className="category">
                        {post.category}
                    </span>

                    <h1>{post.title}</h1>

                    <p>{post.excerpt}</p>

                    <div className="post-meta">

                        <span>By {profile.name}</span>

                        <span>{post.date}</span>

                        <span>
                            <Clock />
                            {post.minutes} min read
                        </span>

                    </div>

                </div>


                {/* Article image */}
                <img
                    className="article-cover"
                    src={post.image}
                    alt={post.title}
                />


                {/* Article content */}
                <div className="article-body">

                    {post.body.map(([heading, content]) => (

                        <section key={heading}>

                            <h2>{heading}</h2>

                            <p>{content}</p>

                        </section>

                    ))}


                    {/* Article ending */}
                    <div className="article-end">

                        <p>
                            Thanks for reading. More practical
                            marketing insights coming soon.
                        </p>

                        <Socials />

                    </div>

                </div>


                {/* Related articles */}
                <div className="related">

                    <h2>More insights</h2>

                    <div className="blog-grid">

                        {posts
                            .filter((item) => item.id !== post.id)
                            .slice(0, 2)
                            .map((item) => (
                                <BlogCard
                                    key={item.id}
                                    post={item}
                                />
                            ))}

                    </div>

                </div>

            </article>

            <Footer />

        </>
    );
}


/* =========================================
   10. MAIN APP COMPONENT
========================================= */


export default function App() {

    const location = useLocation();

    // Light and dark theme
const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme) {
        return savedTheme;
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
});

    // Apply and remember the selected theme
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    // Switch between light and dark mode
    const toggleTheme = () => {
        setTheme((currentTheme) =>
            currentTheme === 'light' ? 'dark' : 'light'
        );
    };

    return (
        <>
            <Header
                theme={theme}
                onToggleTheme={toggleTheme}
            />

            <PageScrollHandler />

            <AnimatePresence mode="wait" initial={false}>
                <motion.div
                    key={location.pathname}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{
                        duration: 0.6,
                        ease: "easeInOut",
                    }}
                >
                    <Routes location={location} key={location.pathname}>

                        <Route
                            path="/"
                            element={<Home />}
                        />

                        <Route
                            path="/blog"
                            element={<Blog />}
                        />

                        <Route
                            path="/blog/:id"
                            element={<Article />}
                        />

                    </Routes>
                </motion.div>
            </AnimatePresence>
        </>
    );
}

