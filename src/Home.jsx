import { ContactForm } from "./ContactForm.jsx";
import { HomePosts } from "./Blog.jsx";
import { SiteHeader } from "./SiteHeader.jsx";
import { HeroRays, useReveals } from "./motion.jsx";

export function Home() {
  const main = useReveals();
  return (
    <>
      <SiteHeader />

      <main ref={main} id="main-content" tabIndex="-1">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <HeroRays />
          <div className="hero-layout section-wrap">
            <div className="hero-copy">
              <h1 id="hero-title">Frontend<br />developer <span>&amp; UI designer</span></h1>
              <p className="hero-intro">Omar Yagoub <span>Kigali, Rwanda</span></p>
              <p className="hero-description">I design interfaces in Figma and build responsive websites with HTML, CSS, JavaScript and React.</p>
              <div className="hero-actions">
                <a className="button button-dark" href="#work">View my work</a>
                <a className="button button-outline" href="#contact">Let’s work together</a>
              </div>
            </div>
            <figure className="portrait">
              <svg className="portrait-mask" width={0} height={0} aria-hidden="true" focusable="false">
                <defs>
                  <clipPath id="portrait-cutout" clipPathUnits="objectBoundingBox">
                    {/* The lower circle crops the shoulders. The image alpha defines the exposed head. */}
                    <ellipse cx=".5" cy=".625" rx=".5" ry=".375" />
                    <rect x=".2" y=".13" width=".6" height=".27" />
                  </clipPath>
                </defs>
              </svg>
              <img src="images/omar.webp" alt="Portrait of Omar" width={1086} height={1448} fetchPriority="high" decoding="async" />
            </figure>
          </div>
        </section>

        <section className="work section-wrap" id="work" aria-labelledby="work-title">
          <h2 className="section-title" id="work-title" data-reveal="left">Selected work</h2>
          <article className="project project-dessert">
            <div className="project-copy" data-reveal="left">
              <h3>Dessert cart &amp; checkout</h3>
              <p className="project-category">Commerce <span>•</span> UI/UX / Checkout</p>
              <p>An interactive bakery confectionery shop featuring real-time basket updates, responsive product catalog cards, dynamic quantity steppers, and accessible cart modal flows.</p>
              <ul className="tag-list" aria-label="Project technologies"><li>UI/UX</li><li>JavaScript</li><li>Commerce</li><li>Responsive</li></ul>

            </div>
            <div className="project-gallery" data-reveal="right" role="group" aria-label="Dessert cart project preview">
              <ProjectPreview href="https://omaryagoub77.github.io/cart/" label="Open dessert cart project" image="cart" alt="Dessert cart storefront" width={1267} height={635}>Dessert cart</ProjectPreview>
            </div>
          </article>

          <article className="project project-react project-habit">
            <div className="project-copy" data-reveal="left">
              <h3>HabitFlow habit tracker</h3>
              <p className="project-category">Android <span>•</span> Productivity / Habit tracking</p>
              <p>A focused habit tracker for building daily consistency, with a clean dashboard, streaks, and calendar-based progress tracking.</p>
              <ul className="tag-list" aria-label="Project features"><li>Android app</li><li>Habit tracking</li><li>Streaks</li><li>Calendar</li></ul>
            </div>
            <div className="project-gallery" data-reveal="right" role="group" aria-label="HabitFlow website and app screenshots">
              <ProjectPreview href="https://omaryagoub77.github.io/Habits-Tracker-site/" label="HabitFlow website &amp; APK download" image="habitstrackersite" alt="HabitFlow website landing page" width={1338} height={633} wide>Website &amp; APK</ProjectPreview>
              <details className="project-screens">
                <summary>See HabitFlow’s app screens</summary>
                <div className="project-screens-grid">
                  <figure><img src="images/Screenshot%202026-10-10%20135057.png" alt="HabitFlow app dashboard showing daily habits and completion progress" width={274} height={535} loading="lazy" decoding="async" /><figcaption>Daily dashboard</figcaption></figure>
                  <figure><img src="images/Screenshot%202026-10-10%20135132.png" alt="HabitFlow app calendar showing consistency, streaks, and monthly trends" width={272} height={534} loading="lazy" decoding="async" /><figcaption>Progress calendar</figcaption></figure>
                </div>
              </details>

            </div>
          </article>

          <article className="project project-react">
            <div className="project-copy" data-reveal="left">
              <h3>Salon booking platform</h3>
              <p className="project-category">React + Vite <span>•</span> Booking / Dashboard</p>
              <p>A salon booking experience paired with an admin dashboard, built with React and Vite.</p>
              <ul className="tag-list" aria-label="Project technologies"><li>React</li><li>Vite</li><li>Booking</li><li>Admin dashboard</li></ul>
            </div>
            <div className="project-gallery" data-reveal="right" role="group" aria-label="Salon platform screenshots">
              <ProjectPreview href="https://omaryagoub77.github.io/Salon/#/" label="Open salon booking website" image="Salon" alt="Salon booking website" width={1282} height={616}>Booking website</ProjectPreview>
              <ProjectPreview href="https://omaryagoub77.github.io/Salon-admin/" label="Open salon admin dashboard" image="Salon-admin" alt="Salon administration dashboard" width={1276} height={617}>Admin dashboard</ProjectPreview>
            </div>
          </article>
          <article className="project project-react">
            <div className="project-copy" data-reveal="left">
              <h3>E-commerce platform</h3>
              <p className="project-category">React + Vite <span>•</span> Commerce / Dashboard</p>
              <p>A storefront and companion admin dashboard for managing an online shop, built with React and Vite.</p>
              <ul className="tag-list" aria-label="Project technologies"><li>React</li><li>Vite</li><li>Storefront</li><li>Admin dashboard</li></ul>
            </div>
            <div className="project-gallery" data-reveal="right" role="group" aria-label="E-commerce platform screenshots">
              <ProjectPreview href="https://omaryagoub77.github.io/Ecommerce/" label="Open e-commerce storefront" image="Ecommerce" alt="E-commerce storefront" width={456} height={624}>Storefront</ProjectPreview>
              <ProjectPreview href="https://omaryagoub77.github.io/Ecommerce-admin/#/add-hero" label="Open e-commerce admin dashboard" image="Ecommerce-admin" alt="E-commerce administration dashboard" width={1301} height={626}>Admin dashboard</ProjectPreview>
            </div>
          </article>
          <article className="project project-react">
            <div className="project-copy" data-reveal="left">
              <h3>LockIn screen time limiter</h3>
              <p className="project-category">Android <span>•</span> Screen time / Accountability</p>
              <p>An Android app for setting daily app limits, with an accountability partner to help you stay on track.</p>
              <ul className="tag-list" aria-label="Project features"><li>Android</li><li>App limits</li><li>Accountability</li></ul>
            </div>
            <div className="project-gallery" data-reveal="right" role="group" aria-label="LockIn screen time limiter website preview">
              <ProjectPreview href="https://omaryagoub77.github.io/lockin/" label="Open LockIn website" image="lockin" alt="LockIn website promoting screen-time limits and accountability" width={1336} height={611}>LockIn website</ProjectPreview>
            </div>
          </article>
        </section>

        <section className="skills section-wrap" id="skills" aria-labelledby="skills-title">
          <div className="section-heading skills-heading">
            <h2 id="skills-title" data-reveal="left">My skills</h2>
            <p>Core skills for building polished, responsive web experiences.</p>
          </div>
          <div className="skill-grid" data-reveal="right">
            <article className="skill-card"><h3>HTML &amp; CSS</h3><p>Mastered · 100% — I build accessible, semantic pages and polished, responsive layouts that bring designs to life.</p></article>
            <article className="skill-card"><h3>JavaScript</h3><p>Advanced · 90% — I create interactive features and dynamic experiences with clean, reliable modern JavaScript.</p></article>
            <article className="skill-card"><h3>React.js</h3><p>Proficient · 80% — I develop reusable components and responsive interfaces with clear, maintainable application logic.</p></article>
            <article className="skill-card"><h3>Figma</h3><p>Mastered · 100% — I design cohesive interfaces, build component systems, and turn wireframes into polished prototypes.</p></article>
          </div>
        </section>

        <section className="about" id="about" aria-labelledby="about-title">
          <div className="about-inner section-wrap">
            <div className="about-facts">
              <h2 id="about-title" data-reveal="left">A little about me</h2>
              <dl>
                <div><dt>Location</dt><dd>Kigali, Rwanda</dd></div>
                <div><dt>Role</dt><dd>Frontend &amp; UI/UX</dd></div>
                <div><dt>Focus</dt><dd>Clean, Maintainable Code</dd></div>
              </dl>
            </div>
            <div className="about-copy" data-reveal="right">
              <p className="about-lead">I am a frontend developer and UI/UX designer based in Rwanda, passionate about transforming ideas into rigorous, elegant digital interfaces.</p>
              <p>My practice centers around meticulous attention to visual details, deliberate typographical rhythm, and writing semantic, performant frontend code. I believe great digital products do not require excess ornamentation; they thrive through clarity, purposeful whitespace, and rock-solid usability.</p>
              <p>Whether conceptualizing interfaces from scratch in Figma or engineering production-grade code with HTML, CSS, and modern JavaScript, I treat every project with craft and intent.</p>
              <div className="about-columns">
                <div><span className="eyebrow">Disciplines</span><p>Design Systems<br />Web Standards<br />Prototyping</p></div>
                <div><span className="eyebrow">Philosophy</span><p>Simplicity<br />Performance<br />Authenticity</p></div>
                <div><span className="eyebrow">Inquiries</span><p>Freelance<br />Contract<br />Advisory</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="education" id="education" aria-labelledby="education-title">
          <div className="education-inner section-wrap">
            <div className="education-heading">
              <div>
                <h2 id="education-title" data-reveal="left">Education &amp; learning journey</h2>
              </div>
              <p>Originally from Sudan and building my future in Rwanda, I learn through curiosity and hands-on practice. My high-school studies were interrupted by the ongoing war in Sudan; I continue exploring programming, UI/UX design, and mobile development by turning ideas into practical projects. My goal is to build useful digital products and contribute to my community.</p>
            </div>
            <div className="education-content">
              <section className="formal-education" data-reveal="left" aria-labelledby="formal-education-title">
                <h3 id="formal-education-title">Academic studies</h3>
                <div className="education-timeline">
                  <article className="education-entry">
                    <h4>Al Nagah High School</h4>
                    <p className="education-location">El Obeid, South Kordofan State, Sudan</p>
                    <p className="education-level">Studied through Senior 6</p>
                    <p>My university education was interrupted by the ongoing war in Sudan. I could not complete my studies.</p>
                  </article>
                </div>
              </section>
              <section className="self-learning" data-reveal="right" aria-labelledby="self-learning-title">
                <h3 id="self-learning-title">Learning by building</h3>
                <div className="learning-grid">
                  <article className="learning-card">
                    <div className="learning-card-heading">
                      <h4>Web development</h4>
                    </div>
                    <p>Building interactive, responsive websites while continuing to develop my frontend foundations.</p>
                    <ul className="learning-tags" aria-label="Web development learning areas"><li>HTML</li><li>CSS</li><li>JavaScript</li></ul>
                  </article>
                  <article className="learning-card">
                    <div className="learning-card-heading">
                      <h4>UI/UX design</h4>
                    </div>
                    <p>Exploring interface design, visual hierarchy, usability, and thoughtful page layouts.</p>
                    <ul className="learning-tags" aria-label="UI/UX design learning areas"><li>Interfaces</li><li>Layout</li><li>Usability</li></ul>
                  </article>
                  <article className="learning-card">
                    <div className="learning-card-heading">
                      <h4>Mobile app development</h4>
                    </div>
                    <p>Learning to design and build mobile applications, including Android-focused projects.</p>
                    <ul className="learning-tags" aria-label="Mobile app development learning areas"><li>Mobile UI</li><li>Android</li><li>App building</li></ul>
                  </article>
                  <article className="learning-card">
                    <div className="learning-card-heading">
                      <h4>Practical projects</h4>
                    </div>
                    <p>Applying what I learn by building, debugging, trying new tools, and improving each iteration.</p>
                    <ul className="learning-tags" aria-label="Practical project learning areas"><li>Building</li><li>Debugging</li><li>Iteration</li></ul>
                  </article>
                </div>
              </section>
            </div>
          </div>
        </section>

        <section className="writing section-wrap" id="writing" aria-labelledby="writing-title">
          <div className="writing-heading">
            <div>
              <h2 id="writing-title" data-reveal="left">Writings &amp; insights</h2>
              <p>Perspectives on scalable frontend architecture, typography, micro-interactions, and interface engineering.</p>
            </div>
            <a className="button button-outline" href="blog.html">Read all posts <span aria-hidden="true">↗</span></a>
          </div>
          <HomePosts />
        </section>

        <section className="contact section-wrap" id="contact" aria-labelledby="contact-title">
          <div className="contact-main" data-reveal="left">
            <h2 id="contact-title">Have a project in mind? Let’s talk.</h2>
            <p>I am currently taking on selective freelance work, website redesigns, and frontend engineering contracts. Use the form to tell me what you have in mind.</p>
            <p className="contact-response">Typically replies within 24 hours</p>
          </div>
          <ContactForm />
          <noscript><p>Enable JavaScript to use the contact form, or reach out on LinkedIn below.</p></noscript>
        </section>
      </main>
      <footer className="contact-foot section-wrap">
        <nav className="social-links" aria-label="Social links">
          <a href="https://www.linkedin.com/in/omar-yagoub-5a180b391/" target="_blank" rel="noopener noreferrer"><svg width={15} height={15} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S.02 4.88.02 3.5 1.13 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.31h4.52V23H.24zM8.34 8.31h4.33v2h.06c.6-1.14 2.08-2.34 4.28-2.34 4.58 0 5.42 3.01 5.42 6.92V23h-4.51v-7.1c0-1.7-.03-3.88-2.37-3.88-2.37 0-2.73 1.85-2.73 3.76V23H8.34z" /></svg> LinkedIn</a>
          <a href="https://github.com/omaryagoub77/" target="_blank" rel="noopener noreferrer"><svg width={15} height={15} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.73.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.66.41.36.78 1.06.78 2.14 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" /></svg> GitHub</a>
        </nav>
        <p className="copyright">© 2026 Omar Yagoub — Kigali, Rwanda</p>
      </footer>
    </>
  );
}


function ProjectPreview({ href, label, image, alt, width, height, wide, children }) {
  return (
    <a className={wide ? 'project-preview project-preview-wide' : 'project-preview'} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
      <picture>
        <source srcSet={`images/${image}.webp`} type="image/webp" />
        <img src={`images/${image}.png`} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      </picture>
      <span className="project-preview-label">{children} <span aria-hidden="true">↗</span></span>
    </a>
  );
}
