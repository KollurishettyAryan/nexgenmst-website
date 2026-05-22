document.addEventListener("DOMContentLoaded", function () {

    // This data structure holds all the text content for each language.
    const languageData = {
        en: { 
            nav_about: 'About',
            nav_sectors: 'Sectors',
            nav_offerings: 'Offerings',
            nav_contact: 'Contact',
            schedule_call: 'Schedule Call',
            hero_heading: 'Reimagining the Future of <br> Work<span class="yellow"> Through AI</span>',
            hero_text: 'At NexGen MST, a Nordic-based Investment and AI solutions company, we are driven by a mission to build meaningful connections between businesses, individuals, and society through the transformative power of artificial intelligence. Rooted in the innovation rich Nordic ecosystem, we combine strategic investment with cutting-edge technology to deliver intelligent, purpose driven solutions that foster collaboration, <br>accelerate innovation, and create long term impact.',
            about_heading: 'Who we are',
            about_text_1: 'We empower organizations across key sectors like <b>Healthcare, Legal, Mergers & Acquisitions, and Information Technology</b> with robust software platforms and enterprise grade systems designed to enhance productivity, accelerate growth, and ensure a sustainable digital future. With a team of seasoned experts and a client first approach, we are committed to transforming your digital landscape with precision, empathy, and strategic insight.',
            about_text_2: 'We are a multidisciplinary team united by a shared purpose: to use technology for good. Our collective expertise spans IT, healthcare, legal, and Finance—allowing us to build solutions that are not only intelligent but deeply empathetic and industry-aware.',
            mission_vision_heading: 'Mission & Vision',
            mission_text: 'We harness AI to bridge gaps between individuals, organizations, and communities. By building intelligent solutions grounded in empathy and real-world needs, we empower professionals to create more connected, inclusive, and effective ecosystems in healthcare, law, finance, and technology.',
            vision_text: 'We want to use the power of AI to foster meaningful connections between people, systems, and society enabling smarter collaboration, deeper understanding, and lasting positive change across industries.',
            offerings_heading: 'Our Core Offerings',
            offering1_title: 'AI-Based Solutions & Integration',
            offering1_text: 'Bringing AI to life, from custom models to seamless integration, tailored for your industry’s real-world needs.',
            offering1_list1: 'Custom AI Models',
            offering1_list2: 'System Integration',
            offering1_list3: 'Industry-Specific Solutions',
            offering2_title: 'Software Development',
            offering2_text: 'Building future-ready software, from full-stack to cloud-native, designed to grow with you.',
            offering2_list1: 'Full Stack Development',
            offering2_list2: 'Cloud-Native Apps',
            offering2_list3: 'Scalable Architecture',
            offering3_title: 'Co-Creation & Partnerships',
            offering3_text: 'Partnering with startups to break into Nordic and EU markets, fuel growth with smart funding, and guide every step with technical expertise.',
            offering3_list1: 'Unlocking Access to Nordic and EU Market',
            offering3_list2: 'Fuel Growth with Nordic VC Opportunities',
            offering3_list3: 'Flexible Equity Models',
            startup_title: 'Startup Co-Creation',
            startup_text: 'We believe in the power of collaboration to spark groundbreaking ideas. By partnering with startups across the Nordics, we combine entrepreneurial vision with our technical expertise to create solutions that truly stand out.',
            strategic_title: 'Strategic Partnerships',
            strategic_text: 'Through close collaboration with Nordic startups, we fuse innovation with expertise to bring visionary ideas to life. Our tailored mentorship, market access and flexible equity models ensure every partnership is built for shared growth and lasting impact.',
            sectors_heading: '4 Key Sectors',
            sectors_subtitle: 'Industries we serve',
            sector1_title: 'IT',
            sector1_text: 'Smart infrastructure, automation platforms',
            sector2_title: 'Healthcare Tech',
            sector2_text: 'Care pathways automation<br>Scalable Healthcare Solutions',
            sector3_title: 'Mergers & Acquisitions',
            sector3_text: 'Data-Driven deal sourcing, risk profiling',
            sector4_title: 'Legal',
            sector4_text: 'Intelligent document analysis, compliance automation',
            why_nordics_heading: 'Why Nordics?',
            why_nordics_text: 'The Nordics have rapidly emerged as a launchpad for AI-driven innovation, blending cutting-edge technology with a highly collaborative business environment.<br> With deep connections across Europe and a culture that embraces digital transformation, the region offers fertile ground for scaling impactful, future ready solutions.',
            stat1: 'AI market doubled from $2B (2020) to $4B (2024)',
            stat2: 'AI budgets rising to 27% of IT spend by 2025',
            stat3: 'Strong SaaS adoption in Healthtech, Fintech, Legaltech',
            stat4: 'Gateway to EU via harmonized regulations',
            values_heading: 'Our Core Values',
            value1_title: 'Trust',
            value1_text: 'Building relationships rooted in transparency, reliability, and integrity',
            value2_title: 'Co-Creation',
            value2_text: 'Impactful and scalable solutions through shared vision and close collaboration.',
            value3_title: 'Innovation',
            value3_text: 'Pushing boundaries with cutting-edge AI technology',
            contact_heading: "Let's Build Together...",
            contact_us_heading: 'Contact Us',
            email_label: '<strong>Email:</strong>',
            footer_text: '© 2025 NexGen MST Technologies. All Rights Reserved.'
        },

        no: {
            nav_about: 'Om oss',
            nav_sectors: 'Sektorer',
            nav_offerings: 'Tilbud',
            nav_contact: 'Kontakt',
            schedule_call: 'Avtale samtale',
            hero_heading: 'Transformerer Fremtidens<br> Arbeidsliv<span class="yellow"> Med AI</span>',
            hero_text: 'Hos NexGen MST, et nordisk investerings- og AI-løsningsselskap, er vår misjon å bygge meningsfulle forbindelser mellom bedrifter, enkeltpersoner og samfunnet gjennom den transformative kraften av kunstig intelligens.',
            about_heading: 'Hvem vi er',
            about_text_1: 'Vi styrker organisasjoner i viktige sektorer...',
            about_text_2: 'Vi er et tverrfaglig team...',
            mission_vision_heading: 'Misjon & Visjon',
            mission_text: 'Vi bruker AI til å bygge bro...',
            vision_text: 'Vi ønsker å bruke kraften av AI...',
            offerings_heading: 'Våre Kjernetilbud',
            footer_text: '© 2025 NexGen MST Technologies. Alle rettigheter reservert.'
        }
    };

    const languageButtons = document.querySelectorAll('.lang-btn');
    const elementsToTranslate = document.querySelectorAll('[data-lang-key]');

    function setLanguage(lang) {

        languageButtons.forEach(button => {
            button.setAttribute(
                'aria-pressed',
                button.dataset.lang === lang
            );
        });

        elementsToTranslate.forEach(element => {
            const key = element.dataset.langKey;
            if (languageData[lang] && languageData[lang][key]) {
                element.innerHTML = languageData[lang][key];
            }
        });

        localStorage.setItem('preferredLanguage', lang);
        document.documentElement.lang = lang;
    }

    languageButtons.forEach(button => {
        button.addEventListener('click', function () {
            setLanguage(this.dataset.lang);
        });
    });

    const savedLanguage = localStorage.getItem('preferredLanguage') || 'en';
    setLanguage(savedLanguage);

});
