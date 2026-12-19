import { Title } from '@solidjs/meta';
import Counter from '../components/Station'

export default function Home() {
  return (
    <main>
      <Title>Departure Board</Title>
      <h1>Link Light Rail Departures</h1>
      {/* Counter is station, the name hasn't been updated yet */}
      <Counter />
      <div class="bottom-container">
      <a href="https://github.com/rocketblaster/Departure-Board" target="_blank">Repository</a>
      <a href="https://www.soundtransit.org/ride-with-us/routes-schedules/1-line?direction=0&at=1797580800000&view=table&route_tab=schedule&stops_0=40_N23%2C40_S07&stops_1=40_S07%2C40_N23" target="_blank"><img src="train.jpeg"></img></a>
      </div>
    </main>
  );
}
