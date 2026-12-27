import { AutoDemo, AutoCover } from "./AutoML";
import { useState, useEffect, useRef } from "react";
import {
  profile,
  films,
  choose,
  skills,
  experience,
  certifications,
} from "./data";
import Lab from "./Lab";
const pdf = "./Virendra_Kshirsagar_Resume.pdf";
function Symbol({ kind }) {
  const paths = {
    sun: "M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0",
    moon: "M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z",
    doc: "M5 2h9l5 5v15H5ZM14 2v6h5M9 12h6M9 16h5",
    menu: "M2 7h20M2 17h20",
    close: "M4 4l16 16M20 4 4 20",
    mail: "M2 5h20v14H2ZM2 6l10 8L22 6",
    pin: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
    play: "M6 4l13 8-13 8Z",
  };
  return (
    <svg
      aria-hidden="true"
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[kind]} />
    </svg>
  );
}
function Poster({ title }) {
  return (
    <img
      className="poster"
      src={"./movie-" + films.findIndex((f) => f[0] === title) + ".webp"}
      alt=""
    />
  );
}
function Discover() {
  const [history, save] = useState([films]),
    pool = history.at(-1),
    final = pool.length === 1;
  const first = useRef(),
    started = useRef(false);
  useEffect(() => {
    if (started.current) first.current?.focus({ preventScroll: true });
  }, [history]);
  function pick(i) {
    started.current = true;
    save([...history, choose(pool, i)]);
  }
  return (
    <div
      className="game"
      onKeyDown={(e) => {
        if (!final && ["ArrowLeft", "ArrowRight"].includes(e.key)) {
          e.preventDefault();
          first.current.parentNode.children[
            e.key === "ArrowLeft" ? 0 : 1
          ].focus();
        }
      }}
    >
      <small>
        AURA Discover · Demo ·{" "}
        {final
          ? "Your pick"
          : pool.length > 4
            ? "Quarterfinals"
            : pool.length > 2
              ? "Semifinals"
              : "Final"}
      </small>
      <h3>{final ? pool[0][0] : "Which would you watch?"}</h3>
      {final ? (
        <p className="winner">
          <Poster title={pool[0][0]} />
          {pool[0][1]} · {pool[0][2]}
        </p>
      ) : (
        <div className="choices posters">
          {pool.slice(0, 2).map(([title, genre, year], i) => (
            <button ref={i ? null : first} key={title} onClick={() => pick(i)}>
              <Poster title={title} />
              {title}
              <span>
                {genre} · {year}
              </span>
            </button>
          ))}
        </div>
      )}
      <p aria-live="polite">{history.length - 1} of 7 decisions</p>
      <div className="choices">
        <button
          disabled={history.length === 1}
          onClick={() => save(history.slice(0, -1))}
        >
          Undo
        </button>
        <button ref={final ? first : null} onClick={() => save([films])}>
          Start over
        </button>
      </div>
    </div>
  );
}
function ContactLinks() {
  return (
    <div className="contactLinks">
      <a href={"tel:" + profile.phone.replaceAll(" ", "")}>{profile.phone}</a>
      <a href={profile.linkedin}>LinkedIn ↗</a>
      <a href={profile.github}>GitHub ↗</a>
    </div>
  );
}

function Skills() {
  const [current, select] = useState(0);
  const skill = skills[current];
  const next = (current + 1) % skills.length;
  return (
    <section className="wrap block" id="skills">
      <h2>
        Skills<span>.</span>
      </h2>
      <div className="brew">
        <button
          type="button"
          className="cup"
          aria-label={"Next skill group: " + skills[next].name}
          onClick={() => select(next)}
        >
          <span className="aroma" key={current} aria-hidden="true">
            {skill.keywords.slice(0, 3).map((word) => (
              <span key={word}>{word}</span>
            ))}
          </span>
          <span className="cup-art" aria-hidden="true">
            <span className="mug">VK.</span>
          </span>
          <span className="refill">Refill coffee ↻</span>
        </button>
        <div className="skillList">
          <h3>Technical skills</h3>
          {skills.map(({ name, keywords }, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={i === current}
              onClick={() => select(i)}
            >
              <strong>{name}</strong>
              <span>{keywords.join(" · ")}</span>
            </button>
          ))}
        </div>
      </div>
      <h3>Courses &amp; certifications</h3>
      <ul className="courses">
        {certifications.map(([a, b, c]) => (
          <li key={a}>
            <strong>{a}</strong>
            <span>{b}</span>
            <time>{c}</time>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  const [status, set] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      set("Email copied");
    } catch {
      set("Select the email address above to copy it manually.");
    }
  }
  return (
    <>
      <h2>Get in touch</h2>
      <p>
        <a href={"mailto:" + profile.email}>{profile.email}</a>
      </p>
      <ContactLinks />
      <button className="line" onClick={copy}>
        Copy email
      </button>{" "}
      <span role="status">{status}</span>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          let form = new FormData(e.currentTarget);
          location.href =
            "mailto:" +
            profile.email +
            "?subject=" +
            encodeURIComponent(form.get("subject")) +
            "&body=" +
            encodeURIComponent(form.get("message"));
          set(
            "Finish sending in your email app. If it didn’t open, use the address above.",
          );
        }}
      >
        <label>
          Subject
          <input name="subject" required maxLength="120" />
        </label>
        <label>
          Message
          <textarea name="message" rows="5" required maxLength="1100" />
        </label>
        <button className="fill">Open in email app</button>
      </form>
    </>
  );
}
function App() {
  const [light, theme] = useState(() => {
    try {
      return localStorage.theme === "light";
    } catch {
      return false;
    }
  });
  const [menu, expand] = useState(false),
    [modal, open] = useState("");
  const dialog = useRef();
  function toggle() {
    theme(!light);
    try {
      localStorage.theme = light ? "dark" : "light";
    } catch {}
  }
  useEffect(() => {
    if (modal) {
      if (!dialog.current.open) dialog.current.showModal();
      dialog.current.scrollTop = 0;
    }
  }, [modal]);
  const nav = (
    <>
      {["Work", "Experience", "Skills", "About", "Contacts"].map((x) => (
        <a
          key={x}
          href={x === "Contacts" ? "#contact" : "#" + x.toLowerCase()}
          onClick={() => expand(false)}
        >
          {x}
        </a>
      ))}
    </>
  );
  const switchLabel = light ? "Dark mode" : "Light mode";
  return (
    <div className={light ? "page light" : "page"} id="top">
      <a className="skip" href="#work">
        Skip to projects
      </a>
      <header>
        <div className="wrap bar">
          <a className="logo" href="#top" aria-label="Virendra Kshirsagar home">
            VK<span>.</span>
          </a>
          <nav>{nav}</nav>
          <div className="right">
            <button className="icon" onClick={toggle} aria-label={switchLabel}>
              <Symbol kind={light ? "moon" : "sun"} />
            </button>
            <button className="outline" onClick={() => open("Résumé")}>
              <Symbol kind="doc" />
              Résumé
            </button>
            <button
              className="icon menu"
              aria-label="Navigation"
              aria-expanded={menu}
              onClick={() => expand(!menu)}
            >
              <Symbol kind={menu ? "close" : "menu"} />
            </button>
          </div>
        </div>
        {menu && <nav className="mobile wrap">{nav}</nav>}
      </header>
      <main>
        <section className="hero wrap">
          <div className="intro">
            <div className="available">
              <i />
              Open to work
            </div>
            <h1>
              Virendra
              <br />
              <em>Kshirsagar</em>
              <span>.</span>
            </h1>
            <h3>AI &amp; Machine Learning Engineer</h3>
            <p>
              I build software for the problems I run into, from choosing a
              movie to making sense of a dataset.
            </p>
            <div className="actions">
              <a className="fill" href="#work">
                View work
              </a>
              <button className="outline" onClick={() => open("Contact")}>
                <Symbol kind="mail" />
                Get in touch
              </button>
            </div>
          </div>
          <div className="desk">
            <img
              src={light ? "./day.webp" : "./studio.webp"}
              alt="An imagined desk with a chess knight, a laptop showing the Moon, an orange lamp and headphones"
              fetchPriority="high"
            />
            <a href="#about" className="spot knight" aria-label="About me">
              <b>+</b>
              <span>About me</span>
            </a>
            <a
              href="#lab"
              className="spot moon"
              aria-label="Explore clustering"
            >
              <b>+</b>
              <span>ML lab</span>
            </a>
            <button
              onClick={toggle}
              className="spot lamp"
              aria-label={"Desk lamp · " + switchLabel}
            >
              <b>+</b>
              <span>{light ? "Lights off" : "Lights on"}</span>
            </button>
            <a
              className="spot headphones"
              href="#skills"
              aria-label="Headphones · Skills"
            >
              <b>+</b>
              <span>Skills</span>
            </a>
          </div>
        </section>
        <div className="meta wrap">
          <span>
            <Symbol kind="pin" />
            Pune, India
          </span>
          <div>
            <a href={profile.github}>GitHub</a>
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={"mailto:" + profile.email}>Email</a>
          </div>
        </div>
        <section className="wrap block" id="work">
          <h2>
            Selected work<span>.</span>
          </h2>
          <article className="feature">
            <div className="tv">
              <img
                loading="lazy"
                alt="AURA TV splash artwork"
                src="./aura.webp"
              />
              <button onClick={() => open("Discover")}>
                <Symbol kind="play" />
                Play Discover demo
              </button>
            </div>
            <div>
              <small>Android TV · Personal project</small>
              <h3>AURA TV &amp; Discover</h3>
              <p>
                I wanted a quieter home screen on my old TV. I built an ad-free
                Android launcher, then added a way to pick a film in seven
                decisions.
              </p>
              <p className="stack">
                Kotlin · Android · TypeScript · Cloudflare Workers
              </p>
              <button className="line" onClick={() => open("AURA TV")}>
                Read the build story
              </button>
            </div>
          </article>
          <article className="feature">
            <AutoCover open={open} />
            <div>
              <small>Machine learning · Capstone</small>
              <h3>Dynamic AutoML Platform</h3>
              <p>
                My capstone brings data preparation, model comparison and tuning
                into a single workflow for business datasets. Try the demo to
                see why different datasets favour different models.
              </p>
              <p className="stack">
                Python · Pandas · Scikit-learn · PyCaret · PostgreSQL
              </p>
              <button className="line" onClick={() => open("Dynamic AutoML")}>
                Read the build story
              </button>
            </div>
          </article>
          <article id="lab" className="feature">
            <Lab />
            <div>
              <small>Interactive experiment · Machine learning</small>
              <h3>K-means in 3D</h3>
              <p>
                Can an algorithm find four groups without seeing their labels?
                Change the cluster count and press Run, or step through one
                iteration at a time.
              </p>
              <p>
                Each point joins its closest centre. The crosses move to the
                average of their groups. Drag to rotate the plot.
              </p>
              <details>
                <summary>How to read the result</summary>
                <p>
                  The points are synthetic. SSE is the sum of squared distances
                  to the assigned centres. Lower values mean a tighter fit, but
                  more clusters can lower the score by themselves. Convergence
                  means the assignments stopped changing.
                </p>
              </details>
            </div>
          </article>
          <div className="more">
            <h3>Other projects</h3>
            <details>
              <summary>Credit Card Fraud Detection</summary>
              <p>
                Fraudulent transactions are rare, so a model can appear accurate
                even if it misses most fraud. I explored this classification
                problem in Python and built a Streamlit interface to show the
                model’s predictions.
              </p>
              <p className="stack">
                Python · Scikit-learn · Pandas · Streamlit
              </p>
            </details>
            <details>
              <summary>Time Series Forecasting</summary>
              <p>
                For a hackathon, I explored two ways to predict future values
                from past observations. ARIMA models patterns in earlier values
                and errors, while an LSTM learns from sequences of observations.
              </p>
              <p className="stack">Python · ARIMA · LSTM</p>
            </details>
            <details>
              <summary>Teacher Resource Management System</summary>
              <p>
                I built a shared workspace where teachers could manage
                assignments, schedules and announcements. I used REST endpoints
                for records and Socket.IO for live messages.
              </p>
              <p className="stack">React · Node.js · MongoDB · Socket.IO</p>
            </details>
          </div>
        </section>
        <section className="wrap block split" id="experience">
          <h2>
            Experience<span>.</span>
          </h2>
          <div>
            {experience.map((e) => (
              <article className="job" key={e.employer}>
                <small>{e.date}</small>
                <h3>{e.employer}</h3>
                <strong>{e.role}</strong>
                <p>{e.text}</p>
              </article>
            ))}
            <button className="line" onClick={() => open("Résumé")}>
              View résumé
            </button>
          </div>
        </section>
        <Skills />
        <section className="wrap block split" id="about">
          <h2>
            About me<span>.</span>
          </h2>
          <div>
            <p className="lead">
              I’m Virendra, an AI &amp; Data Science graduate in Pune. I like
              projects where I can test a decision myself, preferably from the
              sofa with a TV remote.
            </p>
            <p>
              My interests include machine learning, data analysis and building
              the software around a model. Away from the keyboard, I play table
              tennis and chess, listen to music, watch films and study Japanese.
              The Moon on my desk is a nod to my fascination with space.
            </p>
            <div className="edu">
              <strong>
                B.Tech · Artificial Intelligence &amp; Data Science
              </strong>
              <p>
                Maharashtra Institute of Technology, Chhatrapati Sambhajinagar
                <br />
                2022–2026 · 8.38 CGPA
              </p>
            </div>
          </div>
        </section>
        <section className="wrap block split" id="contact">
          <h2>
            Get in touch<span>.</span>
          </h2>
          <div>
            <p className="lead">
              I’m looking for early-career roles in AI, machine learning and
              data science.
            </p>
            <a className="email" href={"mailto:" + profile.email}>
              {profile.email}
            </a>
            <ContactLinks />
            <div className="actions">
              <button className="fill" onClick={() => open("Contact")}>
                Write a message
              </button>
              <a className="outline" href={pdf} download>
                Download résumé
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap meta">
        © 2026 Virendra Kshirsagar<a href="#top">Back to top</a>
      </footer>
      <dialog
        ref={dialog}
        aria-label={modal}
        onClose={() => open("")}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="inside">
          <button
            className="icon close"
            aria-label="Close"
            onClick={() => dialog.current.close()}
          >
            <Symbol kind="close" />
          </button>
          {modal === "Résumé" && (
            <>
              <div className="actions">
                <a className="fill" href={pdf} download>
                  Download PDF
                </a>
                <a href={pdf} target="_blank" rel="noopener">
                  Open PDF
                </a>
              </div>
              <iframe title="Virendra’s résumé" src={pdf} />
            </>
          )}
          {modal === "AutoML demo" && <AutoDemo />}
          {modal === "Dynamic AutoML" && (
            <>
              <small>Capstone · Build story</small>
              <h2>Dynamic AutoML</h2>
              <h3>Start with a business question</h3>
              <p>
                Suppose a café needs to plan tomorrow’s stock. It has a
                spreadsheet of daily orders and temperatures. The first decision
                is which column to predict. That choice determines what the
                model can learn from the other columns.
              </p>
              <h3>Make comparisons fair</h3>
              <p>
                My project brings exploratory analysis, cleaning and model
                tuning into one interface. The demo focuses on model selection.
                It uses the same validation rows for linear regression and three
                nearest-neighbour configurations, then ranks them by average
                absolute prediction error.
              </p>
              <h3>What changes the result?</h3>
              <p>
                Try both datasets. Café orders rise steadily with temperature.
                Delivery times jump at distance thresholds. A straight line fits
                one pattern better than the other. These are illustrative
                validation results on synthetic data, not production benchmarks.
              </p>
              <button className="fill" onClick={() => open("AutoML demo")}>
                Try AutoML demo
              </button>
            </>
          )}
          {modal === "Contact" && <Contact />}
          {modal === "Discover" && (
            <>
              <Discover />
              <p className="note">
                Demo with eight sample films and AI-generated poster art. Pick a
                title in each pair, or use left and right, then Enter.
              </p>
            </>
          )}
          {modal === "AURA TV" && (
            <>
              <small>Build story</small>
              <h2>AURA TV</h2>
              <h3>One remote, very little RAM</h3>
              <p>
                My Xiaomi TV has roughly 1.4 GB of RAM. I wanted the first thing
                I saw to be a wallpaper and a clock. I wrote a native Kotlin
                launcher and tested it on the TV over wireless ADB.
              </p>
              <h3>Where should focus go?</h3>
              <p>
                On a TV, every wrong turn costs a button press. I gave the
                wallpaper a neutral focus target. Down takes me to the first app
                every time. Up restores the wallpaper and clears the previous
                app’s backdrop. Right opens Discover.
              </p>
              <h3>Eight titles, seven choices</h3>
              <p>
                I built a catalogue API in TypeScript for Cloudflare Workers.
                Discover takes language preferences and turns a shortlist into
                head-to-head choices. The Android app saves tournament progress
                so I can come back later. Each choice eliminates one title, so
                eight titles need just seven decisions.
              </p>
              <button className="fill" onClick={() => open("Discover")}>
                Try the demo
              </button>
            </>
          )}
        </div>
      </dialog>
    </div>
  );
}
export default App;
