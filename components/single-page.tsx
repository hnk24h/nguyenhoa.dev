"use client";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { useFtcoAnimate } from "@/lib/useFtcoAnimate";
import { singleNavItems } from "@/lib/site-data";

export function SinglePage() {
  useFtcoAnimate();
  return (
    <>
      <SiteHeader navItems={singleNavItems} homeLink="/" />
      <section className="hero-wrap hero-wrap-2" style={{ backgroundImage: "url('/images/bg_4.jpg')" }}>
        <div className="overlay" />
        <div className="container">
          <div className="row no-gutters slider-text align-items-end justify-content-center">
            <div className="col-md-9 pb-5 text-center">
              <p className="breadcrumbs"><span className="mr-2">Blog Single</span></p>
              <h1 className="mb-0 bread">Blog details</h1>
            </div>
          </div>
        </div>
      </section>
      <section className="ftco-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <h2 className="mb-3">It is a long established fact a reader be distracted</h2>
              <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
              <p><img src="/images/image_3.jpg" alt="" className="img-fluid" /></p>
              <p><img src="/images/image_4.jpg" alt="" className="img-fluid" /></p>
              <div className="tag-widget post-tag-container mb-5 mt-5">
                <div className="tagcloud">
                  <a href="#" className="tag-cloud-link">Life</a>
                  <a href="#" className="tag-cloud-link">Sport</a>
                  <a href="#" className="tag-cloud-link">Tech</a>
                </div>
              </div>
              <div className="comment-form-wrap pt-5">
                <h3 className="mb-5">Leave a comment</h3>
                <form className="p-5 bg-light" onSubmit={(e) => e.preventDefault()}>
                  <div className="form-group"><label htmlFor="name">Name *</label><input type="text" className="form-control" id="name" /></div>
                  <div className="form-group"><label htmlFor="email">Email *</label><input type="email" className="form-control" id="email" /></div>
                  <div className="form-group"><label htmlFor="message">Message</label><textarea id="message" cols={30} rows={10} className="form-control" /></div>
                  <div className="form-group"><button type="submit" className="btn py-3 px-4 btn-primary">Post Comment</button></div>
                </form>
              </div>
            </div>
            <div className="col-lg-4 sidebar ftco-animate">
              <div className="sidebar-box">
                <form action="#" className="search-form">
                  <div className="form-group">
                    <span className="icon icon-search" />
                    <input type="text" className="form-control" placeholder="Type a keyword and hit enter" />
                  </div>
                </form>
              </div>
              <div className="sidebar-box ftco-animate">
                <h3 className="heading-sidebar">Categories</h3>
                <ul className="categories">
                  <li><a href="#">Web Design <span>(12)</span></a></li>
                  <li><a href="#">Web Development <span>(22)</span></a></li>
                  <li><a href="#">Branding <span>(37)</span></a></li>
                  <li><a href="#">Graphic Design <span>(42)</span></a></li>
                </ul>
              </div>

              <div className="sidebar-box ftco-animate">
                <h3 className="heading-sidebar">Recent Blog</h3>
                <div className="block-21 mb-4 d-flex">
                  <a className="blog-img mr-4" href="#" style={{ backgroundImage: "url('/images/image_1.jpg')" }} />
                  <div className="text">
                    <h3 className="heading"><a href="#">Even the all-powerful Pointing has no control about the blind texts</a></h3>
                    <div className="meta">
                      <div><a href="#"><span className="icon-calendar" /> July 03, 2020</a></div>
                      <div><a href="#"><span className="icon-person" /> Admin</a></div>
                      <div><a href="#"><span className="icon-chat" /> 19</a></div>
                    </div>
                  </div>
                </div>
                <div className="block-21 mb-4 d-flex">
                  <a className="blog-img mr-4" href="#" style={{ backgroundImage: "url('/images/image_2.jpg')" }} />
                  <div className="text">
                    <h3 className="heading"><a href="#">Even the all-powerful Pointing has no control about the blind texts</a></h3>
                    <div className="meta">
                      <div><a href="#"><span className="icon-calendar" /> July 03, 2020</a></div>
                      <div><a href="#"><span className="icon-person" /> Admin</a></div>
                      <div><a href="#"><span className="icon-chat" /> 19</a></div>
                    </div>
                  </div>
                </div>
                <div className="block-21 mb-4 d-flex">
                  <a className="blog-img mr-4" href="#" style={{ backgroundImage: "url('/images/image_3.jpg')" }} />
                  <div className="text">
                    <h3 className="heading"><a href="#">Even the all-powerful Pointing has no control about the blind texts</a></h3>
                    <div className="meta">
                      <div><a href="#"><span className="icon-calendar" /> July 03, 2020</a></div>
                      <div><a href="#"><span className="icon-person" /> Admin</a></div>
                      <div><a href="#"><span className="icon-chat" /> 19</a></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="sidebar-box ftco-animate">
                <h3 className="heading-sidebar">Tag Cloud</h3>
                <div className="tagcloud">
                  <a href="#" className="tag-cloud-link">tech</a>
                  <a href="#" className="tag-cloud-link">office</a>
                  <a href="#" className="tag-cloud-link">building</a>
                  <a href="#" className="tag-cloud-link">land</a>
                  <a href="#" className="tag-cloud-link">table</a>
                  <a href="#" className="tag-cloud-link">web</a>
                  <a href="#" className="tag-cloud-link">design</a>
                  <a href="#" className="tag-cloud-link">application</a>
                </div>
              </div>

              <div className="sidebar-box ftco-animate">
                <h3 className="heading-sidebar">Paragraph</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus itaque, autem necessitatibus voluptate quod mollitia delectus aut, sunt placeat nam vero culpa sapiente consectetur similique, inventore eos fugit cupiditate numquam!</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
