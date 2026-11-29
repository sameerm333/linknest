import Navbar from "../components/Navbar.jsx";
import LiveTile from "../components/LiveTile.jsx";
import Calendar from "../components/Calendar/Calendar.jsx";

function HomePage() {
  return (
    <>
      <Navbar />

      <div className="container py-3">
        <div className="row g-3">
          <div className="col-12 col-lg-6">
            <LiveTile />
          </div>
          <div className="col-12 col-lg-6">
            <div className="card h-100 border">
              <div className="card-body p-4">
                <Calendar />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default HomePage;
