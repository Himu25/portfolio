import { useEffect, useState } from "react";
import { TrackingMap } from "./Artwork";

const updates = ["Pickup confirmed", "On the way · 25 min", "Nearby · 12 min", "Delivered"];

export function Shipment() {
  const [step, setStep] = useState(0);
  return (
    <>
      <TrackingMap step={step} />
      <div className="demo-row">
        <div>
          <small>Noida → Delhi</small>
          <b aria-live="polite">{updates[step]}</b>
        </div>
        <button className="btn" onClick={() => setStep((step + 1) % updates.length)}>
          {step === 3 ? "Replay" : "Next update"}
        </button>
      </div>
    </>
  );
}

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
