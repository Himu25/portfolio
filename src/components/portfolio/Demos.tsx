import { useEffect, useState } from "react";

const price = (n: number) => "₹" + n.toLocaleString("en-IN");

export function Auction() {
  const [history, setHistory] = useState([8500, 8200, 7800]);
  const [bid, setBid] = useState("8600");
  const [message, setMessage] = useState("");
  return (
    <>
      <small>Studio Headphones · Highest bid</small>
      <h3>{price(history[0])}</h3>
      <form
        className="demo-row"
        onSubmit={(e) => {
          e.preventDefault();
          const amount = Number(bid);
          if (!Number.isSafeInteger(amount) || amount <= history[0] || amount > 999999999) {
            setMessage("Enter a higher bid in whole rupees, up to ₹99,99,99,999.");
            return;
          }
          setHistory([amount, ...history.slice(0, 2)]);
          setMessage("You’re the highest bidder.");
          setBid(String(amount + 100));
        }}
      >
        <input
          aria-label="Bid amount in rupees"
          inputMode="numeric"
          value={bid}
          onChange={(e) => setBid(e.target.value)}
        />
        <button className="btn">Place bid</button>
      </form>
      <p role="status">{message}</p>
      <small>Latest bids · {history.map(price).join(" → ")}</small>
    </>
  );
}

type TicketState = "Available" | "Reserved" | "Paid" | "Expired";
export function Ticket() {
  const [state, setState] = useState<TicketState>("Available");
  const [deadline, setDeadline] = useState(0);
  const [seconds, setSeconds] = useState(300);
  useEffect(() => {
    if (state !== "Reserved") return;
    const timer = setInterval(() => {
      const left = Math.ceil((deadline - Date.now()) / 1000);
      if (left <= 0) setState("Expired");
      else setSeconds(left);
    }, 250);
    return () => clearInterval(timer);
  }, [state, deadline]);
  return (
    <>
      <small>Indie Nights · General admission · ₹999</small>
      <h3 role="status">
        {state === "Reserved"
          ? `Reserved · ${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`
          : state === "Expired"
          ? "Hold expired · Available"
          : state}
      </h3>
      <div className="demo-row">
        {state === "Reserved" ? (
          <>
            <button className="btn" onClick={() => setState(Date.now() < deadline ? "Paid" : "Expired")}>
              Simulate payment
            </button>
            <button className="textlink" onClick={() => setState("Expired")}>
              Expire hold
            </button>
          </>
        ) : state === "Paid" ? (
          <button className="btn" onClick={() => setState("Available")}>
            Reset demo
          </button>
        ) : (
          <button
            className="btn"
            onClick={() => {
              setDeadline(Date.now() + 300000);
              setSeconds(300);
              setState("Reserved");
            }}
          >
            Reserve ticket
          </button>
        )}
      </div>
      <small>This demo never takes a payment.</small>
    </>
  );
}

export function Blog() {
  const [title, setTitle] = useState("A semester in the hills of Una");
  const [body, setBody] = useState(
    "Our first coding club meeting started with a question. What could we build that would help everyone on campus?"
  );
  const [preview, setPreview] = useState(false);
  return (
    <>
      {preview ? (
        <article>
          <h3>{title}</h3>
          <p>{body}</p>
        </article>
      ) : (
        <>
          <input
            value={title}
            aria-label="Post title"
            onChange={(e) => setTitle(e.target.value)}
            maxLength={100}
          />
          <textarea
            value={body}
            aria-label="Post body"
            onChange={(e) => setBody(e.target.value)}
            rows={4}
            maxLength={900}
          />
        </>
      )}
      <button className="btn" onClick={() => setPreview(!preview)} disabled={!title.trim() || !body.trim()}>
        {preview ? "Edit post" : "Preview post"}
      </button>
      <small>Local draft only. Closing the demo clears it.</small>
    </>
  );
}

type ReferralState = "Ready" | "Issued" | "Accepted" | "Completed";

export function Referral() {
  const [status, setStatus] = useState<ReferralState>("Ready");
  const [centre, setCentre] = useState("Centre A");
  const [released, setReleased] = useState(false);
  const done = status === "Completed";

  function reset() {
    setStatus("Ready");
    setCentre("Centre A");
    setReleased(false);
  }

  return (
    <div className="referral-demo">
      <small>
        {status === "Ready"
          ? "Government health centre"
          : done
          ? "Referral report"
          : "Private ultrasound centre"}
      </small>
      <h3 role="status">{status === "Ready" ? "New ultrasound referral" : `HP–0248 · ${status}`}</h3>
      <ol aria-label="Referral progress">
        {(["Issued", "Accepted", "Completed"] as const).map((step, i) => (
          <li
            key={step}
            aria-current={step === status ? "step" : undefined}
            className={["Ready", "Issued", "Accepted", "Completed"].indexOf(status) > i ? "reached" : ""}
          >
            {step}
          </li>
        ))}
      </ol>
      {status === "Ready" && (
        <>
          <p>Issue a referral token for a sample patient. A private centre can then accept the referral.</p>
          <button className="btn" onClick={() => setStatus("Issued")}>
            Issue token
          </button>
        </>
      )}
      {status === "Issued" && (
        <>
          <p>
            {released
              ? "The previous centre released the token. Choose a centre to accept it again."
              : "Choose which private centre will accept the token."}
          </p>
          <label>
            Receiving centre
            <select value={centre} onChange={(e) => setCentre(e.target.value)}>
              <option>Centre A</option>
              <option>Centre B</option>
            </select>
          </label>
          <button className="btn" onClick={() => setStatus("Accepted")}>
            Accept token
          </button>
        </>
      )}
      {status === "Accepted" && (
        <>
          <p>
            {centre} accepted the referral. Mark the visit complete or release the token for another centre.
          </p>
          <div className="demo-row">
            <button className="btn" onClick={() => setStatus("Completed")}>
              Complete visit
            </button>
            <button
              className="textlink"
              onClick={() => {
                setReleased(true);
                setCentre(centre === "Centre A" ? "Centre B" : "Centre A");
                setStatus("Issued");
              }}
            >
              Release token
            </button>
          </div>
        </>
      )}
      {done && (
        <>
          <p>{centre} completed the visit. The referral is closed and the token can no longer be used.</p>
          <button className="btn" onClick={reset}>
            Start over
          </button>
        </>
      )}
      <small>Simulation only. No patient records or messages are sent.</small>
    </div>
  );
}
