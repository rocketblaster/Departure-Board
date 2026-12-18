import { createMemo, createSignal } from 'solid-js';
import { Clock } from './Clock';
import { StopArrivals } from './Departures';

export default function StationSelect() {
  const [station, setStation] = createSignal("Westlake");
  const [direction, setDirection] = createSignal<"Northbound" | "Southbound">("Northbound");
  
  const stopId = createMemo(() => (direction() === "Northbound" ? "40_1121" : "40_1108"));
  const changeDirection = () => {
    setDirection((prev) => (prev === "Northbound" ? "Southbound" : "Northbound"));
  };


  return (
  <div class="card">
      <div class="nav-container">
        <h2 class="title">{station() || "Select Station"}</h2>
        <button onClick={changeDirection} >
          Currently {direction()}
    </button>
        <Clock />
      </div>
    <StopArrivals stopId={stopId()}/>
    </div>
  );
}
