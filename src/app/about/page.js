
import Link from "next/link";
import Image from "next/image";
import CurrentYear from "../components/CurrentYear";
import "./about.css";
import Navbar from "../components/Navbar";

export const metadata = {
    title: "About RIHVA | Indian Clothing Brand from Delhi",
    description:
        "Discover RIHVA, an emerging clothing brand based in Delhi, India. Explore our vision for contemporary unisex fashion, everyday clothing, comfort and individual expression.",
    keywords: [
        "RIHVA",
        "RIHVA India",
        "RIHVA Delhi",
        "RIHVA clothing",
        "Indian clothing brand",
        "Delhi clothing brand",
        "unisex clothing India",
        "contemporary fashion India",
        "streetwear brand India",
    ],
    alternates: {
        canonical: "/about",
    },
    openGraph: {
        title: "About RIHVA | Born in Delhi, Made for Expression",
        description:
            "Meet RIHVA, an emerging Indian clothing brand based in Delhi, bringing contemporary fashion and individual expression together.",
        type: "website",
        locale: "en_IN",
    },
};

export default function AboutPage() {
    return (
        <main className="about-page">

            {/* NAVIGATION */}
             <Navbar/>

            {/* HERO SECTION */}
            <section className="about-hero">

                <span className="about-eyebrow">
                    AN INDIAN CLOTHING BRAND · DELHI, INDIA
                </span>

                <h1>
                    Born in Delhi.
                    <br />
                    <span>Made for Expression.</span>
                </h1>

                <p>
                    RIHVA is an emerging Indian clothing brand
                    bringing contemporary fashion, everyday
                    comfort and individual expression together.
                </p>

                <div className="about-hero-bottom">
                    <span>DELHI, INDIA</span>
                    <span>CONTEMPORARY / UNISEX / EVERYDAY</span>
                </div>

            </section>

            {/* WHO WE ARE */}
            <section className="about-intro" id="story">

                <div className="section-label">
                    01 / WHO WE ARE
                </div>

                <div className="intro-content">

                    <h2>
                        A different perspective on
                        <span> everyday fashion.</span>
                    </h2>

                    <div className="intro-description">

                        <p>
                            RIHVA is an emerging clothing brand based
                            in Delhi, India. Built around contemporary
                            fashion and individuality, we aim to bring
                            modern everyday clothing to people who
                            express themselves through personal style.
                        </p>

                        <p>
                            Inspired by evolving fashion culture and
                            everyday lifestyles, our vision is to bring
                            together comfort, versatility and
                            contemporary design.
                        </p>

                        <p>
                            We believe clothing is more than something
                            you wear. It is a reflection of your
                            personality, confidence and individuality.
                        </p>

                    </div>
                </div>
            </section>

            {/* OUR STORY */}
            <section className="about-story">

                <div className="story-text">

                    <span className="section-label">
                        02 / OUR STORY
                    </span>

                    <h2>
                        Every brand
                        <br />
                        begins with
                        <span> an idea.</span>
                    </h2>

                    <p>
                        RIHVA started with a simple thought:
                        everyday clothing should feel comfortable,
                        look contemporary and let people express
                        themselves.
                    </p>

                    <p>
                        What began as an ambition to build a
                        clothing brand is growing into a vision
                        of bringing together thoughtfully selected
                        styles and a distinct brand identity.
                    </p>

                    <p>
                        Based in Delhi, India, we are at the
                        beginning of our journey, building RIHVA
                        one step at a time.
                    </p>

                </div>

                <div className="story-visual">

                    <div className="story-visual-inner">

                        <Image
                            src="/rihva-logo.png"
                            alt="RIHVA brand logo"
                            width={300}
                            height={110}
                        />

                        <h3>
                            THE BEGINNING
                            <br />
                            OF SOMETHING NEW.
                        </h3>

                        <span className="story-year">
                            DELHI, INDIA · 2026
                        </span>

                    </div>

                </div>

            </section>

            {/* WHAT WE STAND FOR */}
            <section className="values-section">

                <div className="section-label">
                    03 / WHAT WE STAND FOR
                </div>

                <h2>
                    The values behind
                    <br />
                    <span>everything we do.</span>
                </h2>

                <div className="values-grid">

                    <article className="value-card">
                        <span>01</span>
                        <h3>Individuality</h3>
                        <p>
                            Your style is your own. We believe
                            clothing should give you the freedom
                            to express it.
                        </p>
                    </article>

                    <article className="value-card">
                        <span>02</span>
                        <h3>Comfort</h3>
                        <p>
                            Everyday fashion should feel as good
                            as it looks, fitting naturally into
                            your lifestyle.
                        </p>
                    </article>

                    <article className="value-card">
                        <span>03</span>
                        <h3>Contemporary Style</h3>
                        <p>
                            Modern silhouettes and versatile
                            styles inspired by the way people
                            dress today.
                        </p>
                    </article>

                    <article className="value-card">
                        <span>04</span>
                        <h3>Attention to Detail</h3>
                        <p>
                            We value the little things that
                            contribute to the overall look
                            and feel of clothing.
                        </p>
                    </article>

                </div>
            </section>

            {/* WHAT WE DO */}
            <section className="what-we-do">

                <div className="section-label">
                    04 / WHAT WE DO
                </div>

                <div className="what-we-do-content">

                    <h2>
                        Bringing style
                        <br />
                        into <span>everyday life.</span>
                    </h2>

                    <div>
                        <p>
                            At RIHVA, we focus on bringing together
                            contemporary clothing styles for people
                            who appreciate comfort and personal
                            expression.
                        </p>

                        <p>
                            From everyday essentials to modern
                            streetwear-inspired looks, our aim is
                            to make discovering your personal style
                            a more meaningful experience.
                        </p>
                    </div>

                </div>

            </section>

            {/* OUR APPROACH */}
            <section className="approach-section">

                <div className="approach-heading">

                    <span className="section-label">
                        05 / OUR APPROACH
                    </span>

                    <h2>
                        Fashion should feel
                        <span> like you.</span>
                    </h2>

                    <p>
                        We are building RIHVA around a simple
                        approach: clothing that works with your
                        lifestyle, not against it.
                    </p>

                </div>

                <div className="approach-list">

                    <div>
                        <span>01</span>
                        <h3>Explore</h3>
                        <p>
                            Discover styles that reflect
                            contemporary fashion.
                        </p>
                    </div>

                    <div>
                        <span>02</span>
                        <h3>Select</h3>
                        <p>
                            Bring together pieces that fit
                            our brand direction.
                        </p>
                    </div>

                    <div>
                        <span>03</span>
                        <h3>Express</h3>
                        <p>
                            Make everyday clothing part
                            of your identity.
                        </p>
                    </div>

                </div>

            </section>

            {/* CLOSING SECTION */}
            <section className="about-closing">

                <span>THIS IS RIHVA · DELHI, INDIA</span>

                <h2>
                    Wear your
                    <br />
                    <span>own expression.</span>
                </h2>

                <p>
                    We are just getting started.
                    Join us at the beginning of our journey.
                </p>

                <Link href="/" className="closing-link">
                    BACK TO HOME ↗
                </Link>

            </section>

            {/* FOOTER */}
            <footer className="about-footer">

                <Link href="/">
                    <Image
                        src="/rihva-logo.png"
                        alt="RIHVA"
                        width={110}
                        height={42}
                    />
                </Link>

                <span>
                    © <CurrentYear /> RIHVA. ALL RIGHTS RESERVED.
                </span>

                <span>
                    DELHI, INDIA · CONTEMPORARY FASHION
                </span>

            </footer>

        </main>
    );
}
