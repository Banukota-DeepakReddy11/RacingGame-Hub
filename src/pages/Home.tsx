
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-page">
      <section className="hero-section container-fluid">
        <div className="container py-5">
          <p className="text-danger fw-bold">WELCOME TO RACING GAME HUB</p>
          <h1 className="display-2 fw-bold">
            FEEL THE <span className="text-danger">SPEED.</span>
          </h1>
          <h2 className="display-6 fw-bold">LIVE THE RACE.</h2>
          <p className="lead mt-4">
            Explore racing games, discover legendary drivers,
            and track your own racing practice.
          </p>
          <Link to="/practice" className="btn btn-danger btn-lg mt-3">
            Start Practicing
          </Link>
        </div>
      </section>

      <section className="container py-5">
        <h2 className="section-title mb-4">
          EXPLORE THE <span className="text-danger">RACING WORLD</span>
        </h2>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="racing-card">
              <img src="/images/forza.jpg" alt="Open world racing game"
                className="img-fluid rounded mb-3" />
              <h4>Racing Games</h4>
              <p>Explore different racing games and driving experiences.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="racing-card">
              <img src="/images/hamilton.jpg" alt="Lewis Hamilton racing"
                className="img-fluid rounded mb-3" />
              <h4>Legendary Drivers</h4>
              <p>Learn about some of the most famous racing drivers.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="racing-card">
              <img src="/images/practice.jpg" alt="Racing simulator setup"
                className="img-fluid rounded mb-3" />
              <h4>Practice Tracker</h4>
              <p>Record your practice sessions and follow your progress.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
