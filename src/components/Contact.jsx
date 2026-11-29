import { LINKS } from '../data.js';

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-label="Contact">
      <div>
        <h2 className="sr">Let’s build something together</h2>
        <div className="mq" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => <span key={i}>Let’s build something together</span>)}
        </div>
        <div className="btns">
          <a className="btn main" href={LINKS.freelancer} target="_blank" rel="noopener noreferrer">Hire me on Freelancer</a>
          <a className="btn" href={LINKS.github} target="_blank" rel="noopener noreferrer">See my GitHub</a>
        </div>
      </div>
    </section>
  );
}
