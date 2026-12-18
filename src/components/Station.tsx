import { createMemo, createSignal } from 'solid-js';
import { Clock } from './Clock';
import { StopArrivals } from './Departures';

export default function StationSelect() {
  const [stopId, setStopId] = createSignal("40_1108")
  const [station, setStation] = createSignal("Westlake");
  const [direction, setDirection] = createSignal<"Northbound" | "Southbound">("Southbound");
  const oneLineStations = [
    'Lynnwood City Center', 'Mountlake Terrace', 'Shoreline North/185th', 'Shoreline North/148th', 'Northgate', 'Roosevelt', 'U District',
    'Univ of Washington', 'Capitol Hill', 'Westlake', 'Symphony', 'Pioneer Square', 'International Dist/Chinatown',
    'Stadium', 'SODO', 'Beacon Hill', 'Mount Baker', 'Columbia City',
    'Othello', 'Rainier Beach', 'Tukwila International Blvd', 'SeaTac/Airport',
    'Angle Lake', 'Kent Des Moines', 'Star Lake', 'Federal Way Downtown',
  ];
  const twoLineStations = ['Lynnwood City Center', 'Mountlake Terrace', 'Shoreline North/185th', 'Shoreline North/148th', 'Northgate', 'Roosevelt', 'U District',
    'Univ of Washington', 'Capitol Hill', 'Westlake', 'Symphony', 'Pioneer Square', 'International Dist/Chinatown',
    'Judkins Park', 'Mercer Island', 'South Bellevue', 'East Main', 'Bellevue Downtown',
    'Wilburton', 'Spring District', 'BelRed', 'Overlake Village', 'Redmond Technology',
    'Marymoor Village', 'Downtown Redmond',
  ];

  const changeDirection = () => {
    setDirection((prev) => (prev === "Northbound" ? "Southbound" : "Northbound"));
    setStopId((prev) => (prev === "40_1121" ? "40_1108" : "40_1121"))
  };


  return (
    <>
    <button onClick={changeDirection} >
          Switch Direction
    </button>
  <div class="card">
    <div class="screen">
      <div class="nav-container">
        <h2 class="title">{station() || "Select Station"}</h2>
        <p>Currently {direction()}</p>
        <Clock />
      </div>
    <StopArrivals stopId={stopId()}/>
    </div>
    </div>
   </>
  );
}
