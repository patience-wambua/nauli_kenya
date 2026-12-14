const { useState } = React;

const places = ["Nairobi", "Thika", "Naivasha", "Nakuru", "Nyeri", "Eldoret", "Kisumu", "Mombasa"];

const fares = {
    "Nairobi-Thika": { km: 45, matatu: 150, taxi: 2500, time: "1 h 15 min" },
    "Nairobi-Naivasha": { km: 90, matatu: 400, taxi: 4500, time: "1 h 45 min" },
    "Nairobi-Nakuru": { km: 160, matatu: 600, taxi: 7000, time: "2 h 30 min" },
    "Nairobi-Nyeri": { km: 150, matatu: 600, taxi: 6500, time: "2 h 30 min" },
    "Nairobi-Eldoret": { km: 310, matatu: 1000, taxi: 12000, time: "5 h" },
    "Nairobi-Kisumu": { km: 340, matatu: 1300, taxi: 14000, time: "5 h 30 min" },
    "Nairobi-Mombasa": { km: 480, matatu: 1500, taxi: 18000, time: "8 h" },
    "Nakuru-Eldoret": { km: 150, matatu: 600, taxi: 6500, time: "2 h 30 min" },
    "Nakuru-Kisumu": { km: 180, matatu: 700, taxi: 7500, time: "3 h" },
    "Kisumu-Eldoret": { km: 140, matatu: 600, taxi: 6000, time: "2 h 30 min" }
};

function money(amount) {
    return "KES " + (Math.round(amount / 10) * 10).toLocaleString("en-KE");
}

function findRoute(a, b) {
    return fares[a + "-" + b] || fares[b + "-" + a];
}

function App() {
    const [from, setFrom] = useState("Nairobi");
    const [to, setTo] = useState("Nakuru");
    const [pax, setPax] = useState("2");
    const [peak, setPeak] = useState(false);
    const [copyLabel, setCopyLabel] = useState("Copy summary");

    const people = Math.max(1, parseInt(pax) || 1);
    const route = findRoute(from, to);
    let content;
    let summary = "";

    if (from === to) {
        content = <div className="empty">Pick two different places to see fares.</div>;
    } else if (!route) {
        content = <div className="empty">No fare for this route yet.</div>;
    } else {
        let matatuFare = route.matatu * people;
        let taxiFare = route.taxi;
        if (peak) {
            matatuFare = matatuFare * 1.2;
            taxiFare = taxiFare * 1.3;
        }
        const matatuIsCheaper = matatuFare <= taxiFare;

        summary = "Nauli Kenya: " + from + " to " + to + " (" + route.km + " km)\n" +
            "- Matatu / bus: " + money(matatuFare) + "\n" +
            "- Taxi: " + money(taxiFare);

        content = (
            <>
                <div className="sum">
                    <div className="big">{route.km} km</div>
                    <span>{from} to {to}</span>
                </div>
                <div className="modes">
                    <article className={"mode" + (matatuIsCheaper ? " best" : "")}>
                        <h2>Matatu / bus{matatuIsCheaper && <span className="tag t1">Cheapest</span>}</h2>
                        <div className="p">{money(matatuFare)}</div>
                        <small>About {route.time}</small>
                        <small>{people} {people > 1 ? "people" : "person"}</small>
                    </article>
                    <article className={"mode" + (!matatuIsCheaper ? " best" : "")}>
                        <h2>Taxi (Uber, Bolt){!matatuIsCheaper && <span className="tag t1">Cheapest</span>}</h2>
                        <div className="p">{money(taxiFare)}</div>
                        <small>About {route.time}</small>
                        <small>Whole car</small>
                    </article>
                </div>
            </>
        );
    }

    function swap() {
        setFrom(to);
        setTo(from);
    }

    async function copySummary() {
        try {
            await navigator.clipboard.writeText(summary);
            setCopyLabel("Copied");
        } catch (error) {
            setCopyLabel("Copy not available");
        }
        setTimeout(() => setCopyLabel("Copy summary"), 1800);
    }

    return (
        <>
            <section className="card" aria-label="Trip details">
                <div className="route">
                    <div>
                        <span className="pin"></span>
                        <label htmlFor="from">From</label>
                        <select id="from" value={from} onChange={(e) => setFrom(e.target.value)}>
                            {places.map((p) => <option key={p}>{p}</option>)}
                        </select>
                    </div>
                    <button className="swap" id="swap" type="button" aria-label="Swap places" onClick={swap}>Swap</button>
                    <div>
                        <span className="pin b"></span>
                        <label htmlFor="to">To</label>
                        <select id="to" value={to} onChange={(e) => setTo(e.target.value)}>
                            {places.map((p) => <option key={p}>{p}</option>)}
                        </select>
                    </div>
                </div>
                <div className="opts">
                    <div>
                        <label htmlFor="pax">Passengers</label>
                        <input id="pax" type="number" min="1" max="14" value={pax}
                            onChange={(e) => setPax(e.target.value)} />
                    </div>
                    <label className="chk">
                        <input type="checkbox" id="peak" checked={peak}
                            onChange={(e) => setPeak(e.target.checked)} /> Peak hour or rain
                    </label>
                </div>
            </section>

            <div id="out" aria-live="polite">{content}</div>

            <div className="foot">
                <p className="note">Estimates only. Real fares vary by operator, season and negotiation.</p>
                <button className="copy" id="copy" type="button" onClick={copySummary}>{copyLabel}</button>
            </div>
        </>
    );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);