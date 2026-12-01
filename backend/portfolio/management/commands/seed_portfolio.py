from datetime import date

from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand

from portfolio.models import (
    Certification,
    CustomSection,
    CustomSectionItem,
    Education,
    Experience,
    Profile,
    Project,
    ProjectLink,
    Service,
    SiteSettings,
    Skill,
    SkillCategory,
    SocialLink,
)

User = get_user_model()


class Command(BaseCommand):
    help = "Seed resume content plus placeholder CMS data that can be edited later in admin."

    def handle(self, *args, **options):
        admin_user, created = User.objects.get_or_create(
            username="admin",
            defaults={"email": "resakkiraja125@gmail.com", "is_staff": True, "is_superuser": True},
        )
        if created:
            admin_user.set_password("Admin@12345")
            admin_user.save()
            self.stdout.write(self.style.SUCCESS("Created admin user admin / Admin@12345"))
        else:
            admin_user.is_staff = True
            admin_user.is_superuser = True
            admin_user.save()

        SiteSettings.objects.update_or_create(
            id=1,
            defaults={
                "site_name": "Esakki Raja",
                "logo_text": "ER",
                "accent_color": "#6d5efc",
                "theme": "dark",
                "footer_note": "Tirunelveli-based digital marketer blending engineering thinking with creative campaigns.",
                "whatsapp_number": "+919787512406",
                "seo_title": "Esakki Raja | Digital Marketing Portfolio",
                "seo_description": "Electronics and Communication Engineering graduate focused on digital marketing, SEO, social media and creative strategy.",
            },
        )

        profile, _ = Profile.objects.update_or_create(
            id=1,
            defaults={
                "full_name": "Esakki Raja",
                "greeting": "Hello, I'm Raja.",
                "designation": "Digital Marketing Specialist | SEO Enthusiast | Social Media Strategist",
                "tagline": "I help businesses grow their online presence through creative digital strategies, performance marketing and data-driven solutions.",
                "short_intro": "Electronics and Communication Engineering graduate with a strong interest in digital marketing and emerging technologies.",
                "biography": (
                    "Electronics and Communication Engineering graduate with strong interest in digital marketing and emerging technologies. "
                    "Skilled in communication, problem-solving and creative thinking, with hands-on experience from internships and project development. "
                    "Passionate about combining technical knowledge with marketing strategies to create effective digital solutions. "
                    "Eager to contribute innovative ideas and grow in a dynamic professional environment."
                ),
                "career_objectives": (
                    "To build a career in digital marketing where I can apply communication skills, creative thinking and technical fundamentals "
                    "to grow brands through SEO, social media, paid ads and content. Open to internships, freelance assignments and full-time roles."
                ),
                "location": "Tirunelveli, Tamil Nadu",
                "years_of_experience": "Internship experience",
                "achievements": (
                    "Completed internship training in UI/UX Design at Blue Rio.\n"
                    "NPTEL certification in Introduction to Industry 4.0 and Industrial IoT.\n"
                    "Spoken Tutorial in Cloud Computing conducted by IIT Bombay.\n"
                    "Built a voice-operated fire extinguisher vehicle as an academic project."
                ),
                "interests": "Digital marketing, social media strategy, UI/UX, creative design, IoT and emerging technology.",
                "email": "resakkiraja125@gmail.com",
                "phone": "+91 9787512406",
            },
        )
        SocialLink.objects.filter(profile=profile).delete()
        for order, (platform, url) in enumerate(
            [
                ("Email", "mailto:resakkiraja125@gmail.com"),
                ("LinkedIn", "https://www.linkedin.com/in/esakki-raja"),
                ("Instagram", "https://www.instagram.com/esakkiraja"),
                ("WhatsApp", "https://wa.me/919787512406"),
            ],
            start=1,
        ):
            SocialLink.objects.create(profile=profile, platform=platform, url=url, display_order=order)

        Skill.objects.all().delete()
        SkillCategory.objects.all().delete()
        categories = [
            (
                "Digital Marketing",
                [
                    ("Digital Strategy", "Campaign planning for local and online brands.", 72, "target"),
                    ("Marketing Campaigns", "End-to-end campaign ideas from brief to report.", 68, "spark"),
                ],
            ),
            (
                "SEO",
                [
                    ("On-page SEO", "Keyword mapping, titles, meta and content structure.", 70, "search"),
                    ("Off-page SEO", "Basic outreach and citation building.", 60, "link"),
                    ("Technical SEO", "Crawlability and page-speed awareness from an engineering background.", 62, "cpu"),
                ],
            ),
            (
                "Social Media",
                [
                    ("Instagram Marketing", "Content calendars, reels ideas and community replies.", 74, "camera"),
                    ("Facebook Marketing", "Page setup, organic posts and basic ads.", 66, "users"),
                    ("Social Media Marketing", "Hands-on interest listed in resume as core digital skill.", 75, "share"),
                ],
            ),
            (
                "Paid Advertising",
                [
                    ("Meta Ads", "Campaign structure, creatives and audience basics.", 68, "megaphone"),
                    ("Google Ads", "Placeholder skill to be updated after live campaigns.", 55, "chart"),
                ],
            ),
            (
                "Content & Design",
                [
                    ("Photoshop", "Visual edits and campaign creatives.", 70, "image"),
                    ("Copywriting", "Short-form captions and landing page copy.", 64, "pen"),
                    ("UI/UX Fundamentals", "From Blue Rio internship training.", 67, "layout"),
                ],
            ),
            (
                "Technical",
                [
                    ("Embedded Systems Basics", "Academic foundation from ECE coursework.", 65, "chip"),
                    ("Speech Recognition", "Applied in the voice-operated fire extinguisher vehicle.", 60, "mic"),
                    ("Industrial IoT", "NPTEL Industry 4.0 and IIoT exposure.", 58, "network"),
                ],
            ),
            (
                "Soft Skills",
                [
                    ("Communication & Teamwork", "Core strength from resume.", 85, "message"),
                    ("Problem Solving", "Used across academic projects and internships.", 82, "light"),
                    ("Time Management", "Balancing academics, internships and portfolio work.", 78, "clock"),
                    ("Adaptability", "Comfortable learning new tools quickly.", 80, "refresh"),
                ],
            ),
        ]
        for cat_order, (cat_name, skills) in enumerate(categories, start=1):
            category = SkillCategory.objects.create(name=cat_name, display_order=cat_order)
            for skill_order, (name, desc, proficiency, icon) in enumerate(skills, start=1):
                Skill.objects.create(
                    category=category,
                    name=name,
                    description=desc,
                    proficiency=proficiency,
                    icon=icon,
                    display_order=skill_order,
                )

        Project.objects.all().delete()
        academic = Project.objects.create(
            title="Voice Operated Fire Extinguisher Vehicle",
            slug="voice-operated-fire-extinguisher-vehicle",
            short_description="Academic prototype that navigates and extinguishes fire using speech commands, flame sensors and a pump system.",
            detailed_description=(
                "Built a voice-controlled fire-extinguisher vehicle using speech recognition for hands-free navigation and fire-fighting operations. "
                "The compact robotic prototype was designed for reliable operation, quick response and safe remote control."
            ),
            objective="Create a hands-free fire-response prototype that can detect flames and activate an extinguishing mechanism.",
            client_name="PSN College of Engineering and Technology (Academic Project)",
            challenges="Integrating speech commands with motor control, flame sensing and a compact pump in a single prototype.",
            strategy=(
                "Integrated flame sensors, motor drivers and a pump system so the vehicle could automatically detect fire and activate the extinguishing mechanism. "
                "Tested navigation, response time and remote-control reliability."
            ),
            results="Demonstrated a working compact prototype with voice navigation and automated fire detection.",
            category="Academic / IoT",
            tools="Embedded systems, speech recognition, flame sensors, motor drivers",
            completed_on=date(2025, 12, 1),
            is_featured=True,
            is_published=True,
            display_order=1,
        )
        ProjectLink.objects.create(
            project=academic,
            label="Project overview",
            url="https://example.com/voice-fire-vehicle",
            display_order=1,
        )

        placeholders = [
            {
                "title": "Local Brand Social Media Starter Plan",
                "slug": "local-brand-social-media-starter-plan",
                "short_description": "Placeholder campaign showing how a 30-day Instagram content system could look for a Tirunelveli business.",
                "detailed_description": "Sample social media plan created as portfolio filler. Replace with a live client campaign from the admin dashboard.",
                "objective": "Increase brand awareness and weekly enquiries through consistent social content.",
                "client_name": "Sample local retailer (placeholder)",
                "challenges": "Low posting consistency and no clear content pillars.",
                "strategy": "Defined three content pillars, a weekly reel cadence and simple CTA tracking.",
                "results": "Placeholder metric: +40% profile visits in 30 days. Update after a real campaign.",
                "category": "Social Media",
                "tools": "Instagram, Canva, Meta Business Suite",
                "completed_on": date(2025, 10, 15),
            },
            {
                "title": "SEO Content Map for a Service Website",
                "slug": "seo-content-map-service-website",
                "short_description": "Placeholder on-page SEO and keyword map for a service-business website.",
                "detailed_description": "Example SEO structure covering homepage, service pages and a local blog plan. Replace with audited client work.",
                "objective": "Help a service brand rank for high-intent local keywords.",
                "client_name": "Sample service brand (placeholder)",
                "challenges": "Thin pages and no keyword targeting.",
                "strategy": "Mapped search intent, suggested titles, internal links and a 8-week content calendar.",
                "results": "Placeholder: 12 keyword targets and 6 page briefs ready for production.",
                "category": "SEO",
                "tools": "Keyword research, on-page SEO, content strategy",
                "completed_on": date(2025, 8, 20),
            },
            {
                "title": "Meta Ads Awareness Sprint",
                "slug": "meta-ads-awareness-sprint",
                "short_description": "Placeholder Meta Ads structure for a two-week awareness campaign.",
                "detailed_description": "Sample ad sets, creative angles and reporting outline. Replace with actual ad account results.",
                "objective": "Reach a defined city audience with three creative variations.",
                "client_name": "Sample D2C brand (placeholder)",
                "challenges": "No creative testing framework.",
                "strategy": "One campaign, three ad sets, weekly creative refresh and simple ROAS notes.",
                "results": "Placeholder CTR and CPC to be updated after a live spend.",
                "category": "Paid Advertising",
                "tools": "Meta Ads, Photoshop, reporting sheets",
                "completed_on": date(2025, 6, 10),
            },
        ]
        for index, item in enumerate(placeholders, start=2):
            project = Project.objects.create(is_featured=index == 2, is_published=True, display_order=index, **item)
            ProjectLink.objects.create(
                project=project,
                label="Campaign notes",
                url="https://example.com/placeholder-campaign",
                display_order=1,
            )

        Service.objects.all().delete()
        services = [
            ("Search Engine Optimization", "search", "Keyword research, on-page fixes and content outlines for discoverability.", "Keyword map\nOn-page recommendations\nMonthly SEO notes", "Starts at ₹8,000"),
            ("Social Media Marketing", "share", "Content calendars, captions and community management for Instagram and Facebook.", "30-day calendar\nCreative directions\nWeekly reporting", "Starts at ₹10,000"),
            ("Meta Ads Management", "megaphone", "Campaign setup, creative testing and basic performance reporting.", "Account setup\n3 creative angles\nWeekly optimisation", "Starts at ₹7,500 + ad spend"),
            ("Google Ads Management", "chart", "Search campaign structure for high-intent service keywords.", "Keyword groups\nAd copy\nConversion tracking checklist", "Starts at ₹7,500 + ad spend"),
            ("Content Marketing", "pen", "Blog, caption and landing-page copy aligned to a campaign goal.", "Briefs\nDraft copy\nRevision round", "Starts at ₹5,000"),
            ("Branding and Strategy", "spark", "Positioning, offer messaging and a simple go-to-market plan.", "Brand story\nOffer messaging\nChannel plan", "Starts at ₹12,000"),
            ("Digital Marketing Consulting", "message", "A focused working session to review current channels and next actions.", "Audit call\nPriority list\n30-day action plan", "Starts at ₹2,500"),
        ]
        for order, (title, icon, description, deliverables, price) in enumerate(services, start=1):
            Service.objects.create(
                title=title,
                icon=icon,
                description=description,
                deliverables=deliverables,
                starting_price=price,
                is_enabled=True,
                display_order=order,
            )

        Experience.objects.all().delete()
        Experience.objects.create(
            company_name="Blue Rio",
            designation="UI/UX Design Intern",
            employment_type="Internship",
            start_date=date(2025, 5, 1),
            end_date=date(2025, 6, 30),
            is_current=False,
            responsibilities="Completed internship training in UI/UX design, covering user flows, visual hierarchy and interface basics.",
            achievements="Successfully completed internship training in UI/UX Design at Blue Rio.",
            skills_used="UI/UX, Photoshop, communication",
            display_order=1,
        )
        Experience.objects.create(
            company_name="Northstar Digital Studio",
            designation="Digital Marketing Intern",
            employment_type="Internship (placeholder)",
            start_date=date(2025, 7, 1),
            end_date=None,
            is_current=True,
            responsibilities=(
                "Placeholder internship entry for the live site.\n"
                "Assisted with social media calendars, basic SEO checks and campaign reporting.\n"
                "Replace this entry with a real role from the admin dashboard."
            ),
            achievements="Built sample campaign reports and content calendars for training brands.",
            skills_used="Social media, Meta Ads, SEO, reporting",
            display_order=2,
        )

        Education.objects.all().delete()
        Education.objects.create(
            institution_name="PSN College of Engineering and Technology",
            qualification="Bachelor of Electronics and Communication Engineering",
            department="Electronics and Communication Engineering",
            start_year="2022",
            graduation_year="2026",
            grade="",
            achievements="Academic project: Voice Operated Fire Extinguisher Vehicle.",
            display_order=1,
        )
        Education.objects.create(
            institution_name="AUPET Chinmaya Vidyalaya Matric Higher Secondary School",
            qualification="Higher Secondary Education (HSC)",
            department="",
            start_year="",
            graduation_year="2022",
            display_order=2,
        )
        Education.objects.create(
            institution_name="Rose Mary Matric Higher Secondary School",
            qualification="Secondary Education (SSLC)",
            department="",
            start_year="",
            graduation_year="2020",
            display_order=3,
        )

        Certification.objects.all().delete()
        Certification.objects.create(
            title="Introduction to Industry 4.0 and Industrial IoT",
            issuer="NPTEL",
            year="2025",
            display_order=1,
        )
        Certification.objects.create(
            title="Spoken Tutorial in Cloud Computing",
            issuer="IIT Bombay",
            year="2025",
            display_order=2,
        )
        Certification.objects.create(
            title="UI/UX Design Internship Training",
            issuer="Blue Rio",
            year="2025",
            display_order=3,
        )

        CustomSection.objects.all().delete()
        awards = CustomSection.objects.create(
            title="Awards & Highlights",
            slug="awards",
            description="Placeholder highlights until live awards are added from admin.",
            is_enabled=True,
            display_order=1,
        )
        CustomSectionItem.objects.create(
            section=awards,
            title="Academic prototype showcase",
            content="Presented the voice-operated fire extinguisher vehicle as a working academic prototype.",
            display_order=1,
        )
        CustomSectionItem.objects.create(
            section=awards,
            title="Ready for client work",
            content="Portfolio structure is live so real campaigns, testimonials and case studies can be added anytime.",
            display_order=2,
        )

        self.stdout.write(self.style.SUCCESS("Portfolio content seeded from resume plus placeholders."))
