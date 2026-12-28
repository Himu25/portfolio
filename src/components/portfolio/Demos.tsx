import { useEffect, useState, type ComponentProps, type ReactNode } from "react";
import { Headphones } from "./Artwork";
import { Icon } from "./Icons";

function Workspace({
  icon,
  label,
  status,
  children,
}: {
  icon: ComponentProps<typeof Icon>["name"];
  label: string;
  status: string;
  children: ReactNode;
}) {
  return (
    <div className="demo">
      <div className="d-bar">
        <strong>
          <Icon name={icon} /> {label}
        </strong>
        <span className="state-badge" role="status">
          {status}
        </span>
      </div>
      <div className="demo-panes">{children}</div>
    </div>
  );
}

function Panorama({ sunset = false, clinic = false }: { sunset?: boolean; clinic?: boolean }) {
  return (
    <svg viewBox="0 0 460 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="panorama">
      <rect width="460" height="180" fill={sunset ? "#ffdec2" : "#cbdefc"} />
      <circle cx="336" cy="58" r="34" fill={sunset ? "#fe9361" : "#fff4d3"} />
      <path
        fill="white"
        opacity=".7"
        d="M16 40q8-9 29-7 16-21 39-2 17-2 26 9Zm194 23q11-12 28-7 12-16 28-3 18-3 29 10Z"
      />
      <path
        fill={sunset ? "#cb8792" : "#90aad9"}
        d="M0 93 85 42 117 61 192 15 270 94 302 77 350 101 438 46 460 60V181H0Z"
      />
      <path
        fill="#f5f7ff"
        d="M142 46 192 15 235 59 206 44 210 55 186 34 166 50 174 37ZM58 59 85 42 107 55 88 51 78 56 80 50Z"
      />
      <path fill={sunset ? "#925877" : "#5679b1"} d="M0 79Q100 139 194 96T342 119L460 76V181H0Z" />
      <path fill={sunset ? "#502f55" : "#254b7f"} d="M0 122Q87 90 229 142T460 105V181H0Z" />
      {Array.from({ length: 23 }, (_, i) => (
        <path
          key={i}
          transform={`translate(${i * 22} 180) scale(${0.4 + ((i * 17) % 15) * 0.06})`}
          fill={sunset ? "#382541" : "#17365d"}
          d="M-19 0-7-23h-6L-4-42h-4L0-63 9-42H5L15-23H8L19 0Z"
        />
      ))}
      {clinic && (
        <g transform="translate(155 78)">
          <rect x="-27" y="36" width="202" height="71" fill="#d9e8ff" />
          <rect x="31" width="86" height="108" rx="4" fill="#fff" />
          <path fill="#2962c7" d="M69 12h11v10h10v11H80v10H69V33H59V22h10Z" />
          <path fill="#1e488c" d="M52 66h44v37H52zM40 55h67v10H40Z" />
          <path stroke="white" d="M74 65v38" />
          {[-16, 7, 128, 151].map((x) => (
            <path key={x} fill="#6a94ca" d={`M${x} 47h14v17h-14zm0 28h14v17h-14z`} />
          ))}
        </g>
      )}
    </svg>
  );
}

const steps = ["Ready", "Issued", "Accepted", "Completed"] as const;
export function Referral() {
  const [step, setStep] = useState(0);
  const [centre, setCentre] = useState("Centre A");
  const [released, setReleased] = useState("");
  const detail = [
    "Choose the sample referral to begin.",
    "A private centre can now accept the token.",
    centre + " is handling this visit.",
    centre + " completed the visit.",
  ];
  function reset() {
    setStep(0);
    setCentre("Centre A");
    setReleased("");
  }
  return (
    <Workspace icon="plus" label="Himachal Pradesh" status={steps[step]}>
      <div className="demo-visual referral-view">
        <Panorama clinic />
        <div className="token-card">
          <div className="demo-eyebrow">Ultrasound referral</div>
          <div className="token-code">
            <b>{step ? "HP–0248" : "New token"}</b>
            <Icon name="shield" size={24} />
          </div>
          <dl>
            <div>
              <dt>Patient ID</dt>
              <dd>Sample 0248</dd>
            </div>
            <div>
              <dt>Referred by</dt>
              <dd>Una Health Centre</dd>
            </div>
            <div>
              <dt>Assigned to</dt>
              <dd>{step >= 2 ? centre : "Unassigned"}</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="demo-controls referral-demo">
        <span className="demo-eyebrow">
          {step === 0
            ? "Government health centre"
            : step === 3
            ? "Visit report"
            : "Private ultrasound centre"}
        </span>
        <h3>{["Issue a referral", "Select a centre", "Manage the visit", "Referral closed"][step]}</h3>
        <ol className="ref-steps" aria-label="Referral progress">
          {steps.slice(1).map((s, i) => (
            <li
              key={s}
              className={step > i ? "reached" : ""}
              aria-current={step === i + 1 ? "step" : undefined}
            >
              <b>{step > i ? <Icon name="check" size={16} /> : i + 1}</b>
              {s}
            </li>
          ))}
        </ol>
        <p className="hint" aria-live="polite">
          {step === 0
            ? "Create a token that a private ultrasound centre can accept. This demo uses a fictional patient."
            : step === 1 && released
            ? released + " released the token. Choose the next centre."
            : detail[step]}
        </p>
        {step === 1 && (
          <div className="centre-options" role="group" aria-label="Receiving centre">
            {["Centre A", "Centre B"].map((name) => (
              <button key={name} aria-pressed={name === centre} onClick={() => setCentre(name)}>
                <Icon name="pin" size={16} />
                {name}
              </button>
            ))}
          </div>
        )}
        <div className="d-actions">
          <button className="d-btn" onClick={() => (step === 3 ? reset() : setStep(step + 1))}>
            {["Issue token", "Accept token", "Complete visit", "Start over"][step]}
            <Icon name={step === 3 ? "reset" : "right"} size={16} />
          </button>
          {step === 2 && (
            <button
              className="d-btn ghost"
              onClick={() => {
                setReleased(centre);
                setCentre(centre === "Centre A" ? "Centre B" : "Centre A");
                setStep(1);
              }}
            >
              Release token
            </button>
          )}
        </div>
      </div>
    </Workspace>
  );
}

const price = (n: number) => "₹" + n.toLocaleString("en-IN");
const initialBids = [
  { name: "Ananya", value: 8500 },
  { name: "Karan", value: 8200 },
  { name: "Riya", value: 7800 },
];
export function Auction() {
  const [bids, setBids] = useState(initialBids);
  const [bid, setBid] = useState("8600");
  const [error, setError] = useState("");
  const highest = bids[0].value;
  const leading = bids[0].name === "You";
  function offer(name: string, value: number) {
    if (!Number.isSafeInteger(value) || value <= highest || value > 999999999) {
      setError("Enter a higher bid in whole rupees, up to ₹99,99,99,999.");
      return;
    }
    setBids([{ name, value }, ...bids.slice(0, 3)]);
    setBid(String(value + 100));
    setError("");
  }
  return (
    <Workspace icon="gavel" label="Live auction" status={leading ? "You’re leading" : "Bidding open"}>
      <div className="demo-visual lot">
        <span className="demo-eyebrow">Lot 07 · Audio</span>
        <Headphones />
        <div>
          <h3>Studio Headphones</h3>
          <p>Over-ear · Graphite</p>
        </div>
      </div>
      <div className="demo-controls">
        <span className="demo-eyebrow">Highest bid</span>
        <h3 className="amount changing" key={highest}>
          {price(highest)}
        </h3>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            offer("You", Number(bid));
          }}
        >
          <div className="bid-entry">
            <label>
              ₹
              <input
                value={bid}
                inputMode="numeric"
                maxLength={9}
                aria-label="Bid amount in rupees"
                onChange={(e) => {
                  setBid(e.target.value);
                  setError("");
                }}
              />
            </label>
            <button className="d-btn">Place bid</button>
          </div>
          <div className="increments">
            {[100, 250, 500].map((n) => (
              <button
                type="button"
                key={n}
                onClick={() => {
                  setBid(String(highest + n));
                  setError("");
                }}
              >
                +{price(n)}
              </button>
            ))}
          </div>
          {error && <p role="alert">{error}</p>}
        </form>
        <div className="bid-heading">
          <b>Recent bids</b>
          <button className="d-link" onClick={() => offer(leading ? "Karan" : "Ananya", highest + 200)}>
            Simulate rival bid
          </button>
        </div>
        <ol className="bids" aria-label="Bid history">
          {bids.map((b, i) => (
            <li key={b.value}>
              <span>{b.name[0]}</span>
              {b.name}
              {!i && <small>Leading</small>}
              <b>{price(b.value)}</b>
            </li>
          ))}
        </ol>
        <button
          className="d-link reset-bids"
          onClick={() => {
            setBids(initialBids);
            setBid("8600");
            setError("");
          }}
        >
          <Icon name="reset" size={14} />
          Reset auction
        </button>
      </div>
    </Workspace>
  );
}

type TicketState = "Available" | "Reserved" | "Paid" | "Expired";
const seats = [
  "A1",
  "A2",
  "A3",
  "A4",
  "A5",
  "A6",
  "B1",
  "B2",
  "B3",
  "B4",
  "B5",
  "B6",
  "C1",
  "C2",
  "C3",
  "C4",
  "C5",
  "C6",
];
export function Ticket() {
  const [seat, setSeat] = useState("B3");
  const [state, setState] = useState<TicketState>("Available");
  const [deadline, setDeadline] = useState(0);
  const [seconds, setSeconds] = useState(300);
  const held = state === "Reserved",
    paid = state === "Paid";
  useEffect(() => {
    if (!held) return;
    const timer = setInterval(() => {
      const left = Math.ceil((deadline - Date.now()) / 1000);
      if (left <= 0) setState("Expired");
      else setSeconds(left);
    }, 250);
    return () => clearInterval(timer);
  }, [held, deadline]);
  return (
    <Workspace
      icon="ticket"
      label="Ticket checkout"
      status={paid ? "Payment simulated" : held ? "On hold" : state}
    >
      <div className="demo-visual concert">
        <div className="concert-pass">
          <div className="poster">
            <span>Delhi · Main stage</span>
            <b>
              Indie
              <br />
              Nights
            </b>
            <svg viewBox="0 0 300 160" preserveAspectRatio="none" aria-hidden="true">
              {Array.from({ length: 30 }, (_, i) => (
                <path
                  key={i}
                  d={`M-10 ${40 + i * 4} C104 ${240 - i * 3} 172 ${-40 + i * 7} 310 ${32 + i * 4}`}
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="1.4"
                />
              ))}
            </svg>
          </div>
          <div className="ticket-stub">
            <span>
              Admit one<b>Seat {seat}</b>
            </span>
            <i aria-hidden="true" />
          </div>
        </div>
      </div>
      <div className="demo-controls">
        <span className="demo-eyebrow">Indie Nights · Delhi</span>
        <h3>{paid ? "Your ticket is ready" : held ? "Seat reserved" : "Choose a seat"}</h3>
        <div className="seat-map" role="group" aria-label="Seats">
          {seats.map((s) => (
            <button
              key={s}
              disabled={held || paid || ["A1", "A4", "A5", "B2", "C6"].includes(s)}
              aria-pressed={s === seat}
              onClick={() => setSeat(s)}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="order-line">
          <span>Seat {seat} · 1 ticket</span>
          <b>₹999</b>
        </div>
        {held ? (
          <>
            <div className="clock-line">
              <Icon name="clock" size={16} />
              Hold expires in {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
            </div>
            <div className="d-actions">
              <button
                className="d-btn"
                onClick={() => setState(Date.now() < deadline ? "Paid" : "Expired")}
              >
                Simulate payment
              </button>
              <button className="d-link" onClick={() => setState("Expired")}>
                Expire hold
              </button>
            </div>
          </>
        ) : paid ? (
          <button
            className="d-btn"
            onClick={() => {
              setSeat("B3");
              setState("Available");
            }}
          >
            Reset demo
          </button>
        ) : (
          <button
            className="d-btn"
            onClick={() => {
              setDeadline(Date.now() + 300000);
              setSeconds(300);
              setState("Reserved");
            }}
          >
            Reserve ticket <Icon name="right" size={16} />
          </button>
        )}
        <p className="fineprint">
          {state === "Expired"
            ? "Hold expired. Pick any available seat to try again."
            : paid
            ? "Sample ticket confirmed. No payment was taken."
            : "Five-minute hold · No real payment"}
        </p>
      </div>
    </Workspace>
  );
}

const suggestions = [
  "A semester in the hills of Una",
  "The idea that started at coding club",
  "What we built between lectures",
];
export function Blog() {
  const [title, setTitle] = useState(suggestions[0]);
  const [body, setBody] = useState(
    "Our first coding club meeting started with a question. What could we build that would help everyone on campus?"
  );
  const [category, setCategory] = useState("Campus life");
  const [published, setPublished] = useState(false);
  const [suggesting, setSuggesting] = useState(false);
  return (
    <Workspace icon="pen" label="IIIT Una Journal" status={published ? "Published locally" : "Draft"}>
      <div className="demo-visual journal">
        <article className="page-proof">
          <Panorama sunset={category === "Campus life"} />
          <div>
            <span className="demo-eyebrow">
              {category} · {published ? "Published" : "Live preview"}
            </span>
            <h3>{title || "Untitled"}</h3>
            <p>{body || "Start writing to see your story here."}</p>
          </div>
        </article>
      </div>
      <div className="demo-controls">
        {published ? (
          <div className="changing">
            <span className="demo-eyebrow">Local preview</span>
            <h3>Story published</h3>
            <p className="hint">
              Your post appears in {category} for this session. It hasn’t been uploaded.
            </p>
            <button className="d-btn" onClick={() => setPublished(false)}>
              Edit post
            </button>
          </div>
        ) : (
          <>
            <div className="editor-heading">
              <b>Story editor</b>
              <button
                className="d-link"
                aria-expanded={suggesting}
                onClick={() => setSuggesting(!suggesting)}
              >
                <Icon name="sparkle" size={16} />
                Suggest title
              </button>
            </div>
            {suggesting && (
              <div className="suggestions changing">
                <small>Sample AI suggestions</small>
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      setTitle(s);
                      setSuggesting(false);
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            <label>
              Title
              <input
                value={title}
                aria-label="Post title"
                onChange={(e) => setTitle(e.target.value)}
                maxLength={100}
              />
            </label>
            <label>
              Category
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option>Campus life</option>
                <option>Technology</option>
                <option>Student projects</option>
              </select>
            </label>
            <label>
              Story
              <textarea
                rows={4}
                maxLength={900}
                value={body}
                aria-label="Post body"
                onChange={(e) => setBody(e.target.value)}
              />
            </label>
            <div className="d-actions">
              <button
                className="d-btn"
                disabled={!title.trim() || !body.trim()}
                onClick={() => {
                  setSuggesting(false);
                  setPublished(true);
                }}
              >
                Publish locally
              </button>
              <span>{body.trim() ? body.trim().split(/\s+/).length : 0} words</span>
            </div>
          </>
        )}
      </div>
    </Workspace>
  );
}
