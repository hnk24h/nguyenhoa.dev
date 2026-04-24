"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { homeNavItems } from "@/lib/site-data";
import { useFtcoAnimate } from "@/lib/useFtcoAnimate";

type HeroSlide = {
  image: string;
  rowClass: string;
  subtitle: string;
  heading: ReactNode;
};

const slides: HeroSlide[] = [
  {
    image: "/images/bg_1.jpg",
    rowClass: "row d-md-flex no-gutters slider-text align-items-end justify-content-end",
    subtitle: "Hello! This is Clyde",
    heading: (
      <>
        Creative <span>UI/UX</span> Designer &amp; Developer
      </>
    ),
  },
  {
    image: "/images/bg_2.jpg",
    rowClass: "row d-flex no-gutters slider-text align-items-end justify-content-end",
    subtitle: "We Design & Build Brands",
    heading: (
      <>
        Hi, I am <span>Clyde</span> This is my favorite work.
      </>
    ),
  },
];

const counters = [
  { icon: "flaticon-suitcase", label: "Project Complete", value: 750 },
  { icon: "flaticon-loyalty", label: "Happy Clients", value: 568 },
  { icon: "flaticon-coffee", label: "Cups of coffee", value: 478 },
  { icon: "flaticon-calendar", label: "Years experienced", value: 780 },
];

const skillCards = [
  { title: "CSS", value: 95 },
  { title: "HTML", value: 98 },
  { title: "jQuery", value: 68 },
  { title: "Photoshop", value: 92 },
  { title: "WordPress", value: 83 },
  { title: "SEO", value: 95 },
] as const;

export function HomePage() {
  useFtcoAnimate();
  const [activeSlide, setActiveSlide] = useState(0);
  const [counts, setCounts] = useState(counters.map(() => 0));
  const [counterSeen, setCounterSeen] = useState(false);
  const counterRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    if (!hash) return;
    const id = hash.replace(/^#/, "");
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fallback = window.setTimeout(() => setCounterSeen(true), 1500);
    const el = counterRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      return () => window.clearTimeout(fallback);
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCounterSeen(true);
        });
      },
      { root: null, rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => {
      window.clearTimeout(fallback);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!counterSeen) return;
    let cancelled = false;
    setCounts(counters.map(() => 0));
    const start = performance.now();
    const duration = 2000;
    const tick = (time: number) => {
      if (cancelled) return;
      const progress = Math.min((time - start) / duration, 1);
      setCounts(counters.map((item) => Math.round(item.value * progress)));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    return () => {
      cancelled = true;
    };
  }, [counterSeen]);

  const progressStyles = useMemo(
    () =>
      skillCards.map(({ value }) => ({
        right: { transform: `rotate(${Math.min(value, 50) * 3.6}deg)` },
        left: { transform: `rotate(${Math.max(value - 50, 0) * 3.6}deg)` },
      })),
    [],
  );

  return (
    <>
      <SiteHeader navItems={homeNavItems} homeLink="/" />
      <section id="home-section" className="hero">
        <div className="home-slider owl-carousel owl-loaded">
          {slides.map((slide, index) => (
            <div key={slide.image} className={`slider-item ${index === activeSlide ? "is-active" : ""}`}>
              <div className="overlay" />
              <div className="container-fluid px-md-0">
                <div className={slide.rowClass} data-scrollax-parent="true">
                  <div className="one-third order-md-last img" style={{ backgroundImage: `url(${slide.image})` }}>
                    <div className="overlay" />
                    <div className="overlay-1" />
                  </div>
                  <div className="one-forth d-flex align-items-center ftco-animate">
                    <div className="text">
                      <span className="subheading">{slide.subtitle}</span>
                      <h1 className="mb-4 mt-3">{slide.heading}</h1>
                      <p>
                        <a href="#" className="btn btn-primary">Hire me</a>{" "}
                        <a href="#" className="btn btn-primary btn-outline-primary">Download CV</a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      

      <section
        ref={counterRef}
        className="ftco-counter img bg-light"
        id="section-counter"
      >
        <div className="container">
          <div className="row">
            {counters.map((counter, index) => (
              <div
                key={counter.label}
                className="col-md-3 justify-content-center counter-wrap ftco-animate"
              >
                <div className="block-18 d-flex">
                  <div className="icon d-flex justify-content-center align-items-center">
                    <span className={counter.icon} aria-hidden />
                  </div>
                  <div className="text">
                    <strong className="number" data-number={counter.value}>
                      {counts[index]}
                    </strong>
                    <span>{counter.label}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ftco-about ftco-section ftco-no-pt ftco-no-pb" id="about-section">
        <div className="container">
          <div className="row d-flex no-gutters">
            <div className="col-md-6 col-lg-5 d-flex">
              <div className="img-about img d-flex align-items-stretch">
                <div className="overlay" />
                <div
                  className="img d-flex align-self-stretch align-items-center"
                  style={{ backgroundImage: "url('/images/about-1.jpg')" }}
                />
              </div>
            </div>
            <div className="col-md-6 col-lg-7 pl-md-4 pl-lg-5 py-5">
              <div className="py-md-5">
                <div className="row justify-content-start pb-3">
                  <div className="col-md-12 heading-section ftco-animate">
                    <span className="subheading">My Intro</span>
                    <h2 className="mb-4" style={{ fontSize: "34px", textTransform: "capitalize" }}>About Me</h2>
                    <p>
                      A small river named Duden flows by their place and supplies it with the necessary regelialia.
                      It is a paradisematic country, in which roasted parts of sentences fly into your mouth.
                    </p>
                    <ul className="about-info mt-4 px-md-0 px-2">
                      <li className="d-flex"><span>Name:</span> <span>Clyde Nowitzki</span></li>
                      <li className="d-flex"><span>Date of birth:</span> <span>January 01, 1990</span></li>
                      <li className="d-flex"><span>Address:</span> <span>San Francisco CA 97987 USA</span></li>
                      <li className="d-flex"><span>Zip code:</span> <span>1000</span></li>
                      <li className="d-flex"><span>Email:</span> <span>cydenowitzki@gmail.com</span></li>
                      <li className="d-flex"><span>Phone: </span> <span>+1-2234-5678-9-0</span></li>
                    </ul>
                  </div>
                  <div className="col-md-12">
                    <div className="my-interest d-lg-flex w-100">
                      <div className="interest-wrap d-flex align-items-center">
                        <div className="icon d-flex align-items-center justify-content-center">
                          <span className="flaticon-listening" />
                        </div>
                        <div className="text">Music</div>
                      </div>
                      <div className="interest-wrap d-flex align-items-center">
                        <div className="icon d-flex align-items-center justify-content-center">
                          <span className="flaticon-suitcases" />
                        </div>
                        <div className="text">Travel</div>
                      </div>
                      <div className="interest-wrap d-flex align-items-center">
                        <div className="icon d-flex align-items-center justify-content-center">
                          <span className="flaticon-video-player" />
                        </div>
                        <div className="text">Movie</div>
                      </div>
                      <div className="interest-wrap d-flex align-items-center">
                        <div className="icon d-flex align-items-center justify-content-center">
                          <span className="flaticon-football" />
                        </div>
                        <div className="text">Sports</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-section bg-light" id="skills-section">
        <div className="container">
          <div className="row justify-content-center pb-5">
            <div className="col-md-12 heading-section text-center ftco-animate">
              <span className="subheading">Skills</span>
              <h2 className="mb-4">My Skills</h2>
              <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</p>
            </div>
          </div>
          <div className="row progress-circle mb-5">
            {skillCards.map((card, index) => (
              <div key={card.title} className="col-lg-4 mb-4">
                <div className="bg-white rounded-lg shadow p-4">
                  <h2 className="h5 font-weight-bold text-center mb-4">{card.title}</h2>
                  <div className="progress mx-auto" data-value={card.value}>
                    <span className="progress-left">
                      <span className="progress-bar border-primary" style={progressStyles[index].left} />
                    </span>
                    <span className="progress-right">
                      <span className="progress-bar border-primary" style={progressStyles[index].right} />
                    </span>
                    <div className="progress-value w-100 h-100 rounded-circle d-flex align-items-center justify-content-center">
                      <div className="h2 font-weight-bold">
                        {card.value}
                        <sup className="small">%</sup>
                      </div>
                    </div>
                  </div>
                  <div className="row text-center mt-4">
                    <div className="col-6 border-right">
                      <div className="h4 font-weight-bold mb-0">28%</div>
                      <span className="small text-gray">Last week</span>
                    </div>
                    <div className="col-6">
                      <div className="h4 font-weight-bold mb-0">60%</div>
                      <span className="small text-gray">Last month</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ftco-section" id="services-section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-12 heading-section text-center ftco-animate mb-5">
              <span className="subheading">I am grat at</span>
              <h2 className="mb-4">We do awesome services for our clients</h2>
              <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</p>
            </div>
          </div>
          <div className="row">
            <div className="col-md-6 col-lg-3">
              <div className="media block-6 services d-block bg-white rounded-lg shadow ftco-animate">
                <div className="icon d-flex align-items-center justify-content-center"><span className="flaticon-3d-design" /></div>
                <div className="media-body">
                  <h3 className="heading mb-3">Web Design</h3>
                  <p>A small river named Duden flows by their place and supplies.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="media block-6 services d-block bg-white rounded-lg shadow ftco-animate">
                <div className="icon shadow d-flex align-items-center justify-content-center"><span className="flaticon-app-development" /></div>
                <div className="media-body">
                  <h3 className="heading mb-3">Web Application</h3>
                  <p>A small river named Duden flows by their place and supplies.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="media block-6 services d-block bg-white rounded-lg shadow ftco-animate">
                <div className="icon shadow d-flex align-items-center justify-content-center"><span className="flaticon-web-programming" /></div>
                <div className="media-body">
                  <h3 className="heading mb-3">Web Development</h3>
                  <p>A small river named Duden flows by their place and supplies.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="media block-6 services d-block bg-white rounded-lg shadow ftco-animate">
                <div className="icon shadow d-flex align-items-center justify-content-center"><span className="flaticon-branding" /></div>
                <div className="media-body">
                  <h3 className="heading mb-3">Banner Design</h3>
                  <p>A small river named Duden flows by their place and supplies.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-md-6 col-lg-3">
              <div className="media block-6 services d-block bg-white rounded-lg shadow ftco-animate">
                <div className="icon shadow d-flex align-items-center justify-content-center"><span className="flaticon-computer" /></div>
                <div className="media-body">
                  <h3 className="heading mb-3">Branding</h3>
                  <p>A small river named Duden flows by their place and supplies.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="media block-6 services d-block bg-white rounded-lg shadow ftco-animate">
                <div className="icon shadow d-flex align-items-center justify-content-center"><span className="flaticon-vector" /></div>
                <div className="media-body">
                  <h3 className="heading mb-3">Icon Design</h3>
                  <p>A small river named Duden flows by their place and supplies.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="media block-6 services d-block bg-white rounded-lg shadow ftco-animate">
                <div className="icon shadow d-flex align-items-center justify-content-center"><span className="flaticon-vector" /></div>
                <div className="media-body">
                  <h3 className="heading mb-3">Graphic Design</h3>
                  <p>A small river named Duden flows by their place and supplies.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="media block-6 services d-block bg-white rounded-lg shadow ftco-animate">
                <div className="icon shadow d-flex align-items-center justify-content-center"><span className="flaticon-zoom" /></div>
                <div className="media-body">
                  <h3 className="heading mb-3">SEO</h3>
                  <p>A small river named Duden flows by their place and supplies.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-hireme">
        <div className="container">
          <div className="row justify-content-between">
            <div className="col-md-8 col-lg-8 d-flex align-items-center">
              <div className="w-100 py-4">
                <h2>Have a project on your mind.</h2>
                <p>
                  A small river named Duden flows by their place and supplies it with the necessary regelialia.
                  It is a paradisematic country, in which roasted parts of sentences fly.
                </p>
                <p className="mb-0"><a href="#" className="btn btn-white py-3 px-4">Contact me</a></p>
              </div>
            </div>
            <div className="col-md-4 col-lg-4 d-flex align-items-end">
              <img src="/images/author.png" className="img-fluid" alt="" />
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-section ftco-project" id="projects-section">
        <div className="container-fluid px-md-4">
          <div className="row justify-content-center pb-5">
            <div className="col-md-12 heading-section text-center ftco-animate">
              <span className="subheading">Accomplishments</span>
              <h2 className="mb-4">Our Projects</h2>
              <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</p>
            </div>
          </div>
          <div className="row">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div key={n} className="col-md-3">
                <div className="project img shadow d-flex justify-content-center align-items-center" style={{ backgroundImage: `url('/images/work-${n}.jpg')` }}>
                  <div className="overlay" />
                  <div className="text text-center p-4">
                    <h3><a href="#">Branding &amp; Illustration Design</a></h3>
                    <span>Web Design</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ftco-section testimony-section bg-primary">
        <div className="container">
          <div className="row justify-content-center pb-5">
            <div className="col-md-12 heading-section heading-section-white text-center ftco-animate">
              <span className="subheading">Testimonies</span>
              <h2 className="mb-4">What client says about?</h2>
              <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</p>
            </div>
          </div>
          <div className="row ftco-animate">
            <div className="col-md-12">
              <div className="carousel-testimony">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="item">
                    <div className="testimony-wrap py-4">
                      <div className="text">
                        <span className="fa fa-quote-left" />
                        <p className="mb-4 pl-5">Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                        <div className="d-flex align-items-center">
                          <div className="user-img" style={{ backgroundImage: `url('/images/person_${(i % 3) + 1}.jpg')` }} />
                          <div className="pl-3">
                            <p className="name">Roger Scott</p>
                            <span className="position">Marketing Manager</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ftco-section bg-light" id="blog-section">
        <div className="container">
          <div className="row justify-content-center mb-5 pb-5">
            <div className="col-md-7 heading-section text-center ftco-animate">
              <span className="subheading">Blog</span>
              <h2 className="mb-4">Our Blog</h2>
              <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</p>
            </div>
          </div>
          <div className="row d-flex">
            {[1, 2, 3].map((n) => (
              <div key={n} className="col-md-4 d-flex ftco-animate">
                <div className="blog-entry justify-content-end">
                  <Link href="/single" className="block-20" style={{ backgroundImage: `url('/images/image_${n}.jpg')` }} />
                  <div className="text mt-3 float-right d-block">
                    <div className="d-flex align-items-center mb-3 meta">
                      <p className="mb-0">
                        <span className="mr-2">July 03, 2020</span>
                        <a href="#" className="mr-2">Admin</a>
                        <a href="#" className="meta-chat"><span className="icon-chat" /> 3</a>
                      </p>
                    </div>
                    <h3 className="heading"><Link href="/single">Why Lead Generation is Key for Business Growth</Link></h3>
                    <p>A small river named Duden flows by their place and supplies it with the necessary regelialia.</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ftco-section contact-section ftco-no-pb" id="contact-section">
        <div className="container">
          <div className="row block-9">
            <div className="col-md-8">
              <form className="bg-light p-4 p-md-5 contact-form" onSubmit={(e) => e.preventDefault()}>
                <div className="form-group"><input type="text" className="form-control" placeholder="Your Name" /></div>
                <div className="form-group"><input type="email" className="form-control" placeholder="Your Email" /></div>
                <div className="form-group"><textarea cols={30} rows={7} className="form-control" placeholder="Message" /></div>
                <div className="form-group"><button type="submit" className="btn btn-primary py-3 px-5">Send Message</button></div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
