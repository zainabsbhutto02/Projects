import Row from "./Row";
import requests from "./request";
import Navbar from "./Navbar";
import Banner from "./Banner";

function App() {
  return (
    <div style={{ backgroundColor: "#141414", minHeight: "100vh", color: "white" }}>
      <Navbar />
      <Banner />

      <div style={{ paddingTop: "25px" }}>
        <Row title="Trending Now"      fetchUrl={requests.fetchTrending} />
        <Row title="Netflix Originals" fetchUrl={requests.fetchNetflixOriginals} />
        <Row title="Top Rated"         fetchUrl={requests.fetchTopRated} />
        <Row title="Action Movies"     fetchUrl={requests.fetchActionMovies} />
        <Row title="Comedy Movies"     fetchUrl={requests.fetchComedyMovies} />
        <Row title="Horror Movies"     fetchUrl={requests.fetchHorrorMovies} />
        <Row title="Romance Movies"    fetchUrl={requests.fetchRomanceMovies} />
        <Row title="Documentaries"     fetchUrl={requests.fetchDocumentaries} />
      </div>

      <footer style={{ padding: "40px 48px", color: "#555", fontSize: "12px" }}>
        <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", color: "#777", marginBottom: "16px" }}>
          {["Audio Description", "Help Centre", "Gift Cards", "Media Centre", "Investor Relations", "Jobs", "Terms of Use", "Privacy", "Legal Notices", "Cookie Preferences", "Corporate Information", "Contact Us"].map((item) => (
            <span key={item} style={{ cursor: "pointer" }}>{item}</span>
          ))}
        </div>
        <p style={{ color: "#444" }}>© 1997–2024 Netflix, Inc.</p>
      </footer>
    </div>
  );
}

export default App;