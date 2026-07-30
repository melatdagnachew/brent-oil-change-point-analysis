import { useEffect, useState } from "react";
import api from "./services/api";
import SummaryCards from "./components/SummaryCards";
import PriceChart from "./components/PriceChart";
import EventTimeline from "./components/EventTimeline";
import DateFilter from "./components/DateFilter";
function App() {
  const [prices, setPrices] = useState([]);
  const [summary, setSummary] = useState(null);
  const [events, setEvents] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  useEffect(() => {
    fetchPrices();
    fetchSummary();
  }, []);

useEffect(() => {
  fetchPrices();
  fetchSummary();
  fetchEvents();
}, []);

async function fetchEvents() {
  try {
    const response = await api.get("/events");
    setEvents(response.data);
  } catch (err) {
    console.error(err);
  }
}
  async function fetchPrices() {
    try {
      const response = await api.get("/prices");
      setPrices(response.data);
    } catch (err) {
      console.error("Error fetching prices:", err);
    }

  }

  async function fetchSummary() {
    try {
      const response = await api.get("/summary");
      setSummary(response.data);
    } catch (err) {
      console.error("Error fetching summary:", err);
    }
  }

  const filteredPrices = prices.filter((item) => {
  const date = new Date(item.Date);

  if (startDate && date < new Date(startDate)) {
    return false;
  }

  if (endDate && date > new Date(endDate)) {
    return false;
  }

  return true;
});

  return (
    <div className="container">
      <h1>Brent Oil Dashboard</h1>

      {/* KPI Cards */}
      <SummaryCards summary={summary} />
      <DateFilter
        startDate={startDate}
        endDate={endDate}
        setStartDate={setStartDate}
        setEndDate={setEndDate}
      />
      {/* Interactive Price Chart */}
      <PriceChart
        prices={filteredPrices}
        events={events}
       />
      <EventTimeline events={events} />
      {/* Dataset Info */}
      <div style={{ marginTop: "30px" }}>
        <h2>Total Records</h2>
        <h3>{filteredPrices.length}</h3>
      </div>
    </div>
  );
}

export default App;