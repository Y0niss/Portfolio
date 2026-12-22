import type { CSSProperties } from "react";
import Logo from "@/components/Logo";
import Scene from "@/components/Scene";
import { links, projects, skills } from "@/lib/data";

const delay = (d: string) => ({ "--d": d }) as CSSProperties;
const out = { target: "_blank", rel: "noreferrer" };

export default function Home() {
  return (
    <>
      <Scene />
      <i className="lid a" />
      <i className="lid b" />

      <header className="top">
        <a className="logo" href="#top"><Logo />Younis</a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section id="top">
          <div className="pin"><div>
            <h1 className="rise" style={delay(".7s")}>I design interfaces people actually enjoy using.</h1>
            <p className="say rise" style={delay("1s")}>
              I’m Younis, a UI/UX designer in Cairo. I take websites, stores and menus from first sketch to live code.
            </p>
            <div className="go rise" style={delay("1.2s")}>
              <a className="btn" href="#work">See the work</a>
              <a className="btn q" href="#contact">Contact me</a>
            </div>
          </div></div>
        </section>

        {projects.map((p, i) => (
          <section key={p.title} id={i === 0 ? "work" : undefined}>
            <div className={i % 2 ? "pin" : "pin r"}><div>
              <h2>{p.title}</h2>
              <p className="say">{p.text}</p>
              <div className="go">
                {p.links.map((l, n) => (
                  <a key={l.url} className={n ? "btn q" : "btn"} href={l.url} {...out}>{l.label}</a>
                ))}
              </div>
            </div></div>
            <div className="shots">
              {p.shots.map((s) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={s.src} loading="lazy" src={`/shots/${s.src}.jpg`} alt={s.alt} />
              ))}
            </div>
          </section>
        ))}

        <section id="about">
          <div className="pin"><div>
            <h2>I draw it, then I ship it.</h2>
            <p className="say">
              I work in IT and study Management Information Systems, so I care how a product runs as much as how it
              looks. Clear hierarchy, fast flows, clean responsive code.
            </p>
            <div className="kit">
              {Object.entries(skills).map(([k, v]) => <p key={k}><b>{k}</b>{v}</p>)}
            </div>
          </div></div>
        </section>

        <section id="contact">
          <div className="pin c">
            <div>
              <h2>Have a project in mind? Let’s build it.</h2>
              <p className="say">I’m available for freelance work. WhatsApp is the fastest way to reach me.</p>
              <div className="go"><a className="btn" href={links.whatsapp} {...out}>WhatsApp {links.phone}</a></div>
            </div>
            <footer className="foot">
              <span>© 2026 Younis Ibrahim</span>
              {links.social.map(([l, h]) => <a key={l} href={h} {...out}>{l}</a>)}
            </footer>
          </div>
        </section>
      </main>
    </>
  );
}
