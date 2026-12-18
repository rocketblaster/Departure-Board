import { createMemo, Errored, Loading, For, createSignal, isPending, onSettled } from "solid-js";
import styles from "./Departures.module.css"

const API_KEY = import.meta.env.VITE_OBA_API_KEY || "TEST";

interface Arrival {
  routeShortName: string;
  tripHeadsign: string;
  predicted: boolean;
  predictedArrivalTime: number;
  scheduledArrivalTime: number;
}

async function fetchArrivals(id: string) {
    const res = await fetch(`https://api.pugetsound.onebusaway.org/api/where/arrivals-and-departures-for-stop/${id}.json?key=${API_KEY}`)
    if (!res.ok) throw new Error(`${res.status}`)

    const json = await res.json();
    return json.data.entry.arrivalsAndDepartures;
}



export function StopArrivals(props: {stopId: string}) {
    const [pollTick, setPollTick] = createSignal(0);
    const [now, setNow] = createSignal(Date.now());

    onSettled(() => {
        const fetchTimer = setInterval(() => setPollTick((n) => n + 1), 30_000);
        const clockTimer = setInterval(() => setNow(Date.now()), 10_000);

        return () => {
      clearInterval(fetchTimer);
      clearInterval(clockTimer);
    };
    });

    const arrivals = createMemo(() => {
        pollTick();
        return fetchArrivals(props.stopId)
    });
    const minutesAway = (arrival: Arrival) => {
        const targetTime = arrival.predicted ? arrival.predictedArrivalTime : arrival.scheduledArrivalTime;
        const subtractMins = Math.round((targetTime - now()) / 60_000);
        if (subtractMins <= 0) return "Now"
        return `${subtractMins} min`
    }

    return (
        <Errored fallback={(error, reset) => (
            <>
            <div class="status-message">
            <h3>&#9888; Data Unavailable</h3>
            <p>Failed to load {String(error())}</p>
            <button onClick={reset}>Retry</button>
            </div>
            </>
        )}>
            <Loading fallback={<p>Fetching data...</p>}>
                <For each={arrivals()} fallback={<p>No trains running at the moment</p>}>
                {(train) => {
                    const route = train.routeShortName.toLowerCase();
                    const isOneLine = route === "1" || route === "1 line";
                    const isTwoLine = route === "2" || route === "2 line";
                    return (
                    <ul class={isPending(arrivals) ? "list stale" : "list"}>
                        <li class="row">
                            <span class={{[styles.route]: true, [styles.line1]: isOneLine, [styles.line2]: isTwoLine}}>{train.routeShortName}</span> 
                            <span>{train.tripHeadsign}</span>
                            {minutesAway(train)}
                        </li>
                    </ul>
                    );
                }}
                </For>
            </Loading>
        </Errored>
    )
}