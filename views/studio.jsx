// Studio variation — asymmetric grid, bold typographic rhythm
const StudioView = () => {
  const P = window.PORTFOLIO;
  const [active, setActive] = React.useState(0);

  const mailto = (subject, body) =>
    `mailto:${P.email}?subject=${encodeURIComponent(subject)}` +
    (body ? `&body=${encodeURIComponent(body)}` : "");
  const waLink = (msg) =>
    `https://wa.me/917405604341?text=${encodeURIComponent(msg)}`;

  return (
    <div className="st-root" id="top">
      {/* floating nav */}
      <nav className="st-nav">
        <div className="st-nav-brand">
          <div className="st-nav-sq" />
          <span>RS</span>
        </div>
        <div className="st-nav-links">
          <a href="#now">Now</a>
          <a href="#work">Work</a>
          <a href="#experience">Track</a>
          <a href="#practice">Practice</a>
          <a href="#contact">Contact</a>
        </div>
        <a href={`mailto:${P.email}`} className="st-nav-cta">
          <span className="st-dot-live" /> Say hi
        </a>
      </nav>

      {/* HERO — asymmetric */}
      <section className="st-hero">
        <div className="st-hero-kicker">
          <div className="st-hero-year">—— 2026</div>
          <div className="st-hero-role">
            Founding engineer · Engineering manager
          </div>
        </div>

        <h1 className="st-hero-name">
          <span className="st-name-first">Rajan</span>
          <span className="st-name-last">
            Surani<span className="st-name-punct">.</span>
          </span>
        </h1>

        <div className="st-hero-grid">
          <div className="st-hero-statement">
            <a href="#contact" className="st-hero-label st-hero-label-link">
              Let's catch up →
            </a>
            <p>
              Founding engineer shipping <em>real-time</em> systems, mobile
              &amp; web for 5+ years — including polished <em>WordPress</em>{" "}
              &amp; <em>Webflow</em> builds. Open to consulting, project work
              and fractional engineering leadership.
            </p>
          </div>

          <div className="st-hero-discipline">
            <div className="st-hero-label">Discipline</div>
            <ul>
              <li>WebRTC &amp; signalling</li>
              <li>WordPress / Webflow</li>
              <li>SDK design</li>
              <li>Observability</li>
              <li>Team leadership</li>
            </ul>
          </div>

          <div className="st-hero-located">
            <div className="st-hero-label">Located</div>
            <div className="st-hero-where">
              Surat
              <br />
              Gujarat, India
            </div>
            <div className="st-hero-time">UTC+5:30</div>
          </div>
        </div>

        {/* big visual placeholder */}
        <div className="st-hero-visual">
          <div className="st-orbit">
            <div className="st-orbit-ring r1"></div>
            <div className="st-orbit-ring r2"></div>
            <div className="st-orbit-ring r3"></div>
            <div className="st-orbit-core">
              <div className="st-orbit-latency">
                250<span>ms</span>
              </div>
              <div className="st-orbit-caption">global media path</div>
            </div>
            <div className="st-orbit-node n1" />
            <div className="st-orbit-node n2" />
            <div className="st-orbit-node n3" />
            <div className="st-orbit-node n4" />
            <div className="st-orbit-node n5" />
          </div>
          <div className="st-visual-meta">
            <div className="st-visual-meta-l">
              fig.01 · real-time media routing
            </div>
            <div className="st-visual-meta-r">diagrammatic</div>
          </div>
        </div>
      </section>

      {/* MARQUEE BAND */}
      <div className="st-marquee">
        <div className="st-marquee-track">
          {[...Array(2)].map((_, k) => (
            <span key={k}>
              WebRTC · <em>mediasoup</em> · SIP · Voice AI agents · TTS ·
              Android · React · Next.js · Observability · SDK Design ·{" "}
              <em>Low-bandwidth adaptation</em> · Auto-healing systems · Global
              distribution · WebSocket ·&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* NOW — current highlights */}
      {P.nowWorking && (
        <section className="st-now" id="now">
          <div className="st-section-head">
            <div className="st-section-tag">—— Now</div>
            <h2>
              Currently <em>building</em>.
            </h2>
            <div className="st-section-note">Live bets · Q2 2026</div>
          </div>
          <div className="st-now-grid">
            {P.nowWorking.map((n, i) => (
              <a
                key={i}
                className="st-now-card"
                href={n.link || "#contact"}
                target={n.link ? "_blank" : "_self"}
                rel="noopener"
              >
                <div className="st-now-kicker">
                  <span className="st-now-dot" />
                  {n.kicker}
                </div>
                <div className="st-now-title">{n.title}</div>
                <div className="st-now-desc">{n.desc}</div>
                <div className="st-now-foot">
                  {n.link ? "View on store ↗" : "In progress"}
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* METRICS */}
      <section className="st-metrics" id="metrics">
        <div className="st-metrics-head">
          <div className="st-section-tag">01 · Record</div>
          <h2>Outcomes I've shipped.</h2>
        </div>
        <div className="st-metrics-grid">
          {P.metrics.map((m, i) => (
            <div key={i} className="st-metric-card">
              <div className="st-metric-num">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="st-metric-value">{m.value}</div>
              <div className="st-metric-label">{m.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* WORK — featured projects */}
      <section className="st-work" id="work">
        <div className="st-section-head">
          <div className="st-section-tag">02 · Work</div>
          <h2>
            Three projects, <em>handpicked</em>.
          </h2>
          <div className="st-section-note">Switch to preview each</div>
        </div>

        <div className="st-work-switcher">
          {P.projects.map((p, i) => (
            <button
              key={i}
              className={`st-work-tab ${active === i ? "active" : ""}`}
              onClick={() => setActive(i)}
            >
              <span className="st-work-tab-num">0{i + 1}</span>
              <span className="st-work-tab-name">{p.name.split(" —")[0]}</span>
              <span className="st-work-tab-year">{p.years}</span>
            </button>
          ))}
        </div>

        <div className="st-work-showcase">
          {P.projects.map((p, i) => (
            <div
              key={i}
              className={`st-work-card ${active === i ? "active" : ""}`}
            >
              <div className="st-work-left">
                <div className="st-work-years">{p.years}</div>
                <h3>{p.name}</h3>
                <div className="st-work-role">{p.role}</div>
                <p>{p.blurb}</p>
                <div className="st-work-wins">
                  {p.wins.map((w, j) => (
                    <div key={j} className="st-work-win">
                      <span className="st-work-win-idx">→</span>
                      {w}
                    </div>
                  ))}
                </div>
                <div className="st-work-stack">
                  {p.stack.map((s, j) => (
                    <span key={j}>{s}</span>
                  ))}
                </div>
              </div>
              <div className="st-work-right">
                <div className="st-work-screen">
                  <div className="st-work-screen-bar">
                    <span />
                    <span />
                    <span />
                    <div className="st-work-screen-url">
                      {i === 0
                        ? "videosdk.live"
                        : i === 1
                          ? "play.google.com · keeto"
                          : "getactyv.com"}
                    </div>
                  </div>
                  <div className="st-work-screen-body">
                    {i === 0 && (
                      <div className="st-vsdk">
                        <div className="st-vsdk-glow a" />
                        <div className="st-vsdk-glow b" />
                        <div className="st-vsdk-nav">
                          <div className="st-vsdk-brand">
                            <div className="st-vsdk-logo" />
                            VideoSDK
                          </div>
                          <div className="st-vsdk-nav-links">
                            <span>Products</span>
                            <span>Developer</span>
                            <span>Pricing</span>
                          </div>
                          <div className="st-vsdk-nav-cta">Try free →</div>
                        </div>
                        <div className="st-vsdk-hero">
                          <div className="st-vsdk-kicker">
                            <span className="st-vsdk-pulse" />
                            Real-time infrastructure · 40+ countries
                          </div>
                          <div className="st-vsdk-head">
                            Your complete platform for <em>real-time</em>{" "}
                            communication.
                          </div>
                          <div className="st-vsdk-sub">
                            Developer tools &amp; low-latency infra for audio /
                            video / AI agents.
                          </div>
                          <div className="st-vsdk-ctas">
                            <span className="st-vsdk-btn primary">
                              Start building
                            </span>
                            <span className="st-vsdk-btn ghost">
                              Book a demo
                            </span>
                          </div>
                        </div>
                        <div className="st-vsdk-stats">
                          <div className="st-vsdk-stat">
                            <div className="st-vsdk-stat-v">
                              &lt;150<span>ms</span>
                            </div>
                            <div className="st-vsdk-stat-l">Global latency</div>
                          </div>
                          <div className="st-vsdk-stat">
                            <div className="st-vsdk-stat-v">
                              99.99<span>%</span>
                            </div>
                            <div className="st-vsdk-stat-l">Uptime SLA</div>
                          </div>
                          <div className="st-vsdk-stat">
                            <div className="st-vsdk-stat-v">
                              20K<span>+</span>
                            </div>
                            <div className="st-vsdk-stat-l">Developers</div>
                          </div>
                          <div className="st-vsdk-stat">
                            <div className="st-vsdk-stat-v">
                              300<span>+</span>
                            </div>
                            <div className="st-vsdk-stat-l">Enterprises</div>
                          </div>
                        </div>
                        <div className="st-vsdk-code">
                          <div className="st-vsdk-code-head">
                            <span className="st-vsdk-cd d1" />
                            <span className="st-vsdk-cd d2" />
                            <span className="st-vsdk-cd d3" />
                            <span className="st-vsdk-code-fn">agent.py</span>
                          </div>
                          <div className="st-vsdk-code-body">
                            <div>
                              <span className="vk">from</span> videosdk.agents{" "}
                              <span className="vk">import</span> Agent
                            </div>
                            <div>
                              <span className="vc">
                                # low-latency voice pipeline
                              </span>
                            </div>
                            <div>
                              agent = Agent(stt, llm, tts).join(
                              <span className="vs">"room"</span>)
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {i === 1 && (
                      <div className="st-kto">
                        <div className="st-kto-glow a" />
                        <div className="st-kto-glow b" />
                        <div className="st-kto-meta">
                          <div className="st-kto-kicker">
                            <span className="st-kto-kdot" />
                            Android · Java · Firebase
                          </div>
                          <div className="st-kto-head">
                            Personal finance, <em>on autopilot.</em>
                          </div>
                          <div className="st-kto-sub">
                            Budgeting, spend insights &amp; in-app payments —
                            native Android.
                          </div>
                          <div className="st-kto-feat">
                            <div className="st-kto-feat-row">
                              <span className="st-kto-check">✓</span>Smart spend
                              categorization
                            </div>
                            <div className="st-kto-feat-row">
                              <span className="st-kto-check">✓</span>Rule-based
                              advice engine
                            </div>
                            <div className="st-kto-feat-row">
                              <span className="st-kto-check">✓</span>Cashfree ·
                              UPI &amp; cards
                            </div>
                          </div>
                          <div className="st-kto-badge">
                            <span className="st-kto-badge-ic">▶</span>
                            Live on Google Play
                          </div>
                        </div>
                        <div className="st-kto-phone">
                          <div className="st-kto-phone-notch" />
                          <div className="st-kto-pscr">
                            <div className="st-kto-pscr-top">
                              <div className="st-kto-pscr-hi">
                                <div className="st-kto-pscr-hi-l">Hi,</div>
                                <div className="st-kto-pscr-hi-n">Rajan</div>
                              </div>
                              <div className="st-kto-pscr-av">RS</div>
                            </div>
                            <div className="st-kto-pscr-card">
                              <div className="st-kto-pscr-l">
                                Available balance
                              </div>
                              <div className="st-kto-pscr-v">₹ 2,84,512</div>
                              <div className="st-kto-pscr-d">
                                <span className="st-kto-pscr-arr">↑</span> ₹
                                12.4k this month
                              </div>
                            </div>
                            <div className="st-kto-pscr-sec">Recent</div>
                            <div className="st-kto-pscr-list">
                              <div className="st-kto-pscr-row">
                                <div className="st-kto-pscr-ic f">Z</div>
                                <div className="st-kto-pscr-nm">
                                  <div>Zomato</div>
                                  <div className="st-kto-pscr-t">Food · 2h</div>
                                </div>
                                <div className="st-kto-pscr-a minus">-₹485</div>
                              </div>
                              <div className="st-kto-pscr-row">
                                <div className="st-kto-pscr-ic t">U</div>
                                <div className="st-kto-pscr-nm">
                                  <div>Uber</div>
                                  <div className="st-kto-pscr-t">
                                    Transit · 6h
                                  </div>
                                </div>
                                <div className="st-kto-pscr-a minus">-₹312</div>
                              </div>
                              <div className="st-kto-pscr-row">
                                <div className="st-kto-pscr-ic s">S</div>
                                <div className="st-kto-pscr-nm">
                                  <div>Salary</div>
                                  <div className="st-kto-pscr-t">
                                    Income · 1d
                                  </div>
                                </div>
                                <div className="st-kto-pscr-a plus">+₹85k</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {i === 2 && (
                      <div className="st-gta">
                        <div className="st-gta-grid" />
                        <div className="st-gta-glow" />
                        <div className="st-gta-nav">
                          <div className="st-gta-brand">
                            <div className="st-gta-logo" />
                            Getactyv
                          </div>
                          <div className="st-gta-nav-pill">
                            <span className="st-gta-live" />
                            AI coach · live
                          </div>
                        </div>
                        <div className="st-gta-hero">
                          <div className="st-gta-kicker">
                            Session 14 · Upper body
                          </div>
                          <div className="st-gta-head">
                            Today's workout — <em>AI-tracked form</em> &amp;
                            tempo.
                          </div>
                        </div>
                        <div className="st-gta-panel">
                          <div className="st-gta-rings">
                            <div className="st-gta-ring">
                              <svg viewBox="0 0 36 36">
                                <circle
                                  className="st-gta-ring-bg"
                                  cx="18"
                                  cy="18"
                                  r="15.5"
                                />
                                <circle
                                  className="st-gta-ring-fg r1"
                                  cx="18"
                                  cy="18"
                                  r="15.5"
                                />
                              </svg>
                              <div className="st-gta-ring-t">
                                <div className="st-gta-ring-v">
                                  86<span>%</span>
                                </div>
                                <div className="st-gta-ring-l">Form</div>
                              </div>
                            </div>
                            <div className="st-gta-ring">
                              <svg viewBox="0 0 36 36">
                                <circle
                                  className="st-gta-ring-bg"
                                  cx="18"
                                  cy="18"
                                  r="15.5"
                                />
                                <circle
                                  className="st-gta-ring-fg r2"
                                  cx="18"
                                  cy="18"
                                  r="15.5"
                                />
                              </svg>
                              <div className="st-gta-ring-t">
                                <div className="st-gta-ring-v">
                                  142<span>bpm</span>
                                </div>
                                <div className="st-gta-ring-l">Heart</div>
                              </div>
                            </div>
                            <div className="st-gta-ring">
                              <svg viewBox="0 0 36 36">
                                <circle
                                  className="st-gta-ring-bg"
                                  cx="18"
                                  cy="18"
                                  r="15.5"
                                />
                                <circle
                                  className="st-gta-ring-fg r3"
                                  cx="18"
                                  cy="18"
                                  r="15.5"
                                />
                              </svg>
                              <div className="st-gta-ring-t">
                                <div className="st-gta-ring-v">
                                  28<span>/32</span>
                                </div>
                                <div className="st-gta-ring-l">Reps</div>
                              </div>
                            </div>
                          </div>
                          <div className="st-gta-feedback">
                            <div className="st-gta-fb-kicker">
                              Live AI feedback
                            </div>
                            <div className="st-gta-fb-row">
                              <span className="st-gta-dot good" />
                              Elbow alignment — locked
                            </div>
                            <div className="st-gta-fb-row">
                              <span className="st-gta-dot warn" />
                              Drop shoulder ~3 cm
                            </div>
                            <div className="st-gta-fb-row">
                              <span className="st-gta-dot good" />
                              Tempo 2:1 on target
                            </div>
                          </div>
                        </div>
                        <div className="st-gta-cta">
                          <div className="st-gta-cta-l">
                            <div className="st-gta-cta-s">Next set in</div>
                            <div className="st-gta-cta-t">00:12</div>
                          </div>
                          <div className="st-gta-cta-btn">Start set →</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="st-work-caption">
                  {i === 0 && "fig.01 · videosdk.live · real-time media platform — <150ms global path, 99.99% uptime, Python agent SDK"}
                  {i === 1 && "fig.02 · Keeto · personal finance — balance tracking, spend categorization, Cashfree UPI"}
                  {i === 2 && "fig.03 · Getactyv · live session — form / heart / rep rings + AI feedback feed"}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE TIMELINE */}
      <section className="st-exp" id="experience">
        <div className="st-section-head">
          <div className="st-section-tag">03 · Track record</div>
          <h2>Six years, shipping.</h2>
        </div>
        <div className="st-timeline">
          {P.experience.map((job, i) => (
            <div
              key={i}
              className={`st-tl-item ${job.current ? "current" : ""}`}
            >
              <div className="st-tl-marker">
                <div className="st-tl-dot" />
                {i < P.experience.length - 1 && <div className="st-tl-line" />}
              </div>
              <div className="st-tl-date">
                <div className="st-tl-period">{job.period}</div>
                <div className="st-tl-duration">{job.duration}</div>
              </div>
              <div className="st-tl-body">
                <div className="st-tl-co-row">
                  <h4>{job.role}</h4>
                  {job.current && <div className="st-tl-current">Now</div>}
                </div>
                <div className="st-tl-co">
                  {job.company} · {job.location}
                </div>
                <p>{job.summary}</p>
                {job.highlights.length > 0 && (
                  <div className="st-tl-wins">
                    {job.highlights.map((h, j) => (
                      <div key={j} className="st-tl-win">
                        <span className="st-tl-win-metric">{h.metric}</span>
                        <span>{h.text}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section className="st-practice" id="practice">
        <div className="st-section-head">
          <div className="st-section-tag">04 · Practice</div>
          <h2>What I reach for.</h2>
        </div>
        <div className="st-practice-grid">
          {Object.entries(P.skills).map(([group, items], i) => (
            <div
              key={group}
              className="st-practice-card"
              style={{ gridColumn: i === 0 ? "span 2" : "auto" }}
            >
              <div className="st-practice-num">0{i + 1}</div>
              <div className="st-practice-group">{group}</div>
              <div className="st-practice-items">
                {items.map((it, j) => (
                  <span key={j}>{it}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="st-contact" id="contact">
        <div className="st-contact-label">—— Open for catch-ups · Q2 2026</div>
        <h2 className="st-contact-big">
          Let's catch up
          <br />
          &amp; build <em>real-time</em>.
        </h2>
        <p className="st-contact-lede">
          WebRTC systems, SDKs, scaling bottlenecks — or a polished WordPress /
          Webflow build. Happy to trade notes, scope a project, or just chat
          about what you're building. I usually write back within a business day.
        </p>

        <div className="st-hire-grid">
          <a
            className="st-hire-card"
            href={mailto(
              "Consulting call — Rajan Surani",
              "Hi Rajan, I'd like to book a consulting call. Here's the context:\n\n- Problem area (WebRTC / voice AI / SIP / scaling / SDK / other):\n- Stack:\n- Timeline:\n",
            )}
          >
            <div className="st-hire-num">01</div>
            <div className="st-hire-title">Consulting call</div>
            <div className="st-hire-desc">
              2 hours · architecture review, scaling second-opinion, WebRTC,
              SIP &amp; voice-AI agent deep-dive.
            </div>
            <div className="st-hire-price">From $100 · book →</div>
          </a>
          <a
            className="st-hire-card"
            href={mailto(
              "Project engagement — Rajan Surani",
              "Hi Rajan, I'd like to scope a project engagement. Here's the context:\n\n- Goal:\n- Stack / platform:\n- Timeline:\n- Budget range:\n",
            )}
          >
            <div className="st-hire-num">02</div>
            <div className="st-hire-title">Project engagement</div>
            <div className="st-hire-desc">
              2–8 wks · SDK work, WordPress / Webflow builds, frontend delivery.
            </div>
            <div className="st-hire-price">Scoped · inquire →</div>
          </a>
          <a
            className="st-hire-card st-hire-card-accent"
            href={mailto(
              "Fractional engineering lead — Rajan Surani",
              "Hi Rajan, we're looking for fractional engineering leadership. Here's the context:\n\n- Stage / size of team:\n- Domain:\n- Expected hours / week:\n- Start date:\n",
            )}
          >
            <div className="st-hire-num">03</div>
            <div className="st-hire-title">Fractional eng lead</div>
            <div className="st-hire-desc">
              Ongoing · part-time engineering leadership for seed/early-stage
              teams.
            </div>
            <div className="st-hire-price">Monthly retainer · talk →</div>
          </a>
        </div>

        <div className="st-contact-actions">
          <a
            href={mailto(
              "Let's catch up — Rajan Surani",
              "Hey Rajan,\n\nCame across your portfolio and wanted to say hi. Here's a bit of context:\n\n- What I'm working on:\n- What I'd love to chat about:\n\n",
            )}
            className="st-contact-primary"
          >
            <span>Let's catch up — email now</span>
            <span className="st-contact-arrow">↗</span>
          </a>
          <div className="st-contact-secondary">
            <a
              href={waLink("Hi Rajan, I'd like to discuss a project.")}
              className="st-contact-alt"
              target="_blank"
              rel="noopener"
            >
              <span className="st-label-small">WhatsApp</span>
              <span>{P.phone}</span>
            </a>
            <a
              href={`https://${P.linkedin}`}
              className="st-contact-alt"
              target="_blank"
              rel="noopener"
            >
              <span className="st-label-small">LinkedIn</span>
              <span>{P.linkedin}</span>
            </a>
            <a href={`mailto:${P.email}`} className="st-contact-alt">
              <span className="st-label-small">Email</span>
              <span>{P.email}</span>
            </a>
            <a href={`tel:${P.phone.replace(/\s+/g, "")}`} className="st-contact-alt">
              <span className="st-label-small">Phone</span>
              <span>{P.phone}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Sticky hire pill */}
      <a href="#contact" className="st-sticky-hire" aria-label="Let's catch up">
        <span className="st-sticky-dot" />
        <span>Let's catch up</span>
        <span className="st-sticky-arr">→</span>
      </a>

      <footer className="st-foot">
        <div className="st-foot-row">
          <div className="st-foot-l">{P.name} — 2026</div>
          <div className="st-foot-links">
            <a href={`mailto:${P.email}`}>Email</a>
            <span className="st-foot-sep">·</span>
            <a
              href={waLink("Hi Rajan, I came from your portfolio.")}
              target="_blank"
              rel="noopener"
            >
              WhatsApp
            </a>
            <span className="st-foot-sep">·</span>
            <a
              href={`https://${P.linkedin}`}
              target="_blank"
              rel="noopener"
            >
              LinkedIn
            </a>
            <span className="st-foot-sep">·</span>
            <a href={`tel:${P.phone.replace(/\s+/g, "")}`}>Phone</a>
          </div>
          <a href="#top" className="st-foot-r">⇧ Back to top</a>
        </div>
      </footer>
    </div>
  );
};

window.StudioView = StudioView;
