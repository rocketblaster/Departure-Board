import { createMemo, createSignal, Errored, Loading, For } from "solid-js";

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
    const [stopId, setStopId] = createSignal("40_1108")
    const arrivals = createMemo(() => fetchArrivals(props.stopId));
    const minutesAway = (arrival: Arrival) => {
        const targetTime = arrival.predicted ? arrival.predictedArrivalTime : arrival.scheduledArrivalTime;
        const subtractMins = Math.round((targetTime - Date.now()) / 60_000);
        if (subtractMins <= 0) return "Now"
        return `${subtractMins} min`
    }

    return (
        <Errored fallback={(error, reset) => (
            <>
            <h3>Data Unavailable</h3>
            <p>Failed to load {String(error())}</p>
            <button onClick={reset}>Retry</button>
            </>
        )}>
            <Loading fallback={<p>Fetching data...</p>}>
                <For each={arrivals()} fallback={<p>No trains running at the moment</p>}>
                {(train) => (
                    <li>{train.routeShortName} to {train.tripHeadsign} in {minutesAway(train)}</li>
                )}
                </For>
            </Loading>
        </Errored>
    )
}