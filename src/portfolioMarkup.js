const portfolioMarkup = `
<div class="dot" id="dot" aria-hidden="true"></div>
<div class="orb" id="orb" aria-hidden="true"><i></i></div>
<header class="top">
  <a class="logo" href="#top">Maham</a>
  <nav aria-label="Sections"><a href="#about">About</a><a href="#work">Work</a><a href="#contact">Contact</a></nav>
</header>
<div class="side">
  <a href="https://github.com/mahamrao455-bit/" target="_blank" rel="noopener" aria-label="GitHub"><svg viewBox="0 0 24 24"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg></a>
  <a href="https://www.freelancer.com/u/mahamr85" target="_blank" rel="noopener" aria-label="Freelancer"><svg viewBox="0 0 24 24"><path d="M3 3h18v4H8v4h10v4H8v6H3z"/></svg></a>
</div>

<main id="top">
<section class="hero" id="hero">
  <div class="hc">
    <p class="hi">Hi, I’m Maham</p>
    <h1 aria-label="Full Stack Developer"><span id="tw" aria-hidden="true"></span><i class="caret" aria-hidden="true"></i></h1>
    <p class="sub">I build web products from the screen to the database.</p>
  </div>
</section>

<section class="ab" id="about" aria-label="About"><div class="abst">
  <p class="abp" id="abp">I’m Maham, a full stack developer from Pakistan. I work across the frontend, the backend and the database, so one person can take a feature from idea to working product. I specialise in React.js, Node.js, Express.js and REST APIs, and I love backend-integrated web development where the interface and the data stay in sync.</p>
</div></section>

<section class="dw" id="doit" aria-label="What I do"><div class="dst">
  <h2>What<br><b>I do</b></h2>
  <div class="pn" id="pn">
    <div class="glass"><h3>Frontend</h3><p>Responsive interfaces that feel fast and clear, built from reusable components.</p><ul class="chips"><li>React</li><li>Vue</li><li>Angular</li><li>Tailwind CSS</li><li>SCSS</li></ul></div>
    <div class="glass"><h3>Backend</h3><p>Servers and REST APIs that move data safely between the screen and the database.</p><ul class="chips"><li>Node.js</li><li>Express.js</li><li>FastAPI</li><li>JWT auth</li><li>WebSocket</li></ul></div>
    <div class="glass"><h3>Database</h3><p>Data models and queries that keep the whole app consistent.</p><ul class="chips"><li>SQLite</li><li>MySQL</li><li>MongoDB</li></ul></div>
  </div>
</div></section>

<section class="s exp" id="exp"><div class="wrap">
  <h2>My career and experience</h2>
  <p class="years"><span id="yr">0</span> years</p>
  <p class="yl">as a self-employed full stack developer on Freelancer.com</p>
  <div class="tl2" id="tl">
    <div class="row"><div class="l"><h3>Freelance Full Stack Developer</h3><p>Self-employed on Freelancer.com</p></div><div class="lb">3 years</div></div>
    <div class="row"><div class="l"><h3>Development Intern</h3><p>Zidio Development</p></div><div class="lb">Internship</div></div>
    <div class="row"><div class="l"><h3>Development Intern</h3><p>CodeAlpha, built a social media platform</p></div><div class="lb">Internship</div></div>
    <div class="row now"><div class="l"><h3>Front-End Web Developer Trainee</h3><p>Aptech Computer Education, ACCP AI 3rd semester</p></div><div class="lb">Now</div></div>
  </div>
</div></section>

<section id="work" aria-label="My work"><div class="hstick">
  <h2 class="wt">My work</h2>
  <div class="htrack" id="htrack"></div>
  <div class="hbar" aria-hidden="true"><i></i></div>
</div></section>

<section class="tech" id="tech" aria-label="My tech stack">
  <h2>Techstack</h2>
  <canvas id="balls" role="img" aria-label="Floating balls labelled with the technologies I use"></canvas>
</section>

<section class="contact" id="contact" aria-label="Contact"><div>
  <h2 class="sr">Let’s build something together</h2>
  <div class="mq" aria-hidden="true" id="mq"></div>
  <div class="btns">
    <a class="btn main" href="https://www.freelancer.com/u/mahamr85" target="_blank" rel="noopener">Hire me on Freelancer</a>
    <a class="btn" href="https://github.com/mahamrao455-bit/" target="_blank" rel="noopener">See my GitHub</a>
  </div>
</div></section>
</main>
<footer>© 2026 Maham</footer>

`;

export default portfolioMarkup;
