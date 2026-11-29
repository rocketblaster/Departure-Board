import { createMemo, createSignal, Errored, Loading, For } from "solid-js";

interface Arrival {
  routeShortName: string;
  tripHeadsign: string;
  predictedArrivalTime: number;
  scheduledArrivalTime: number;
}

async function fetchArrivals(id: number) {
    const res = await fetch(`https://api.pugetsound.onebusaway.org/api/where/arrivals-and-departures-for-stop/1_75403.json?key=TEST`)
    if (!res.ok) throw new Error(`${res.status}`)

    const json = await res.json();
    return json.data.entry.arrivalsAndDepartures;
}



export function StopArrivals() {
    const [stopId, setStopId] = createSignal(40_100479)
    const arrivals = createMemo(() => fetchArrivals(stopId()));

    return (
        <Errored fallback={(error, reset) => (
            <>
            <h3>Data Unavailable</h3>
            <p>Failed to load {String(error())}</p>
            <button onClick={reset}>Retry</button>
            </>
        )}>
            <Loading fallback={<p>Fetching data...</p>}>
                <For each={arrivals()}>
                {(train) => (
                    <li>Route {train.routeShortName} {train.tripHeadsign} in {train.predictedArrivalTime} or scheduled at {train.scheduledArrivalTime}</li>
                )}
            </For>
            </Loading>
        </Errored>
    )
}