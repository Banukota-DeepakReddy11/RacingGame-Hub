
const drivers = [
  {
    name: 'Lewis Hamilton',
    country: 'United Kingdom',
    achievement: 'Seven-time Formula 1 World Champion',
    specialty: 'Speed and consistency',
    image: '/images/hamilton.jpg',
  },
  {
    name: 'Max Verstappen',
    country: 'Netherlands',
    achievement: 'Multiple-time Formula 1 World Champion',
    specialty: 'Aggressive racing and control',
    image: '/images/verstappen.jpg',
  },
  {
    name: 'Ayrton Senna',
    country: 'Brazil',
    achievement: 'Three-time Formula 1 World Champion',
    specialty: 'Amazing driving skills',
    image: '/images/senna.jpg',
  },
  {
    name: 'Michael Schumacher',
    country: 'Germany',
    achievement: 'Seven-time Formula 1 World Champion',
    specialty: 'Racing experience and determination',
    image: '/images/schumacher.jpg',
  },
];

function Legends() {
  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <p className="text-danger fw-bold">THE BEST OF MOTORSPORT</p>
        <h1 className="display-4 fw-bold">
          RACING <span className="text-danger">LEGENDS</span>
        </h1>
        <p className="lead">Discover drivers who made racing history.</p>
      </div>

      <div className="row g-4">
        {drivers.map((driver) => (
          <div className="col-md-6" key={driver.name}>
            <div className="racing-card h-100">
              <img
                src={driver.image}
                alt={driver.name}
                className="img-fluid rounded mb-3"
                style={{ width: '100%', height: '230px', objectFit: 'cover' }}
              />
              <h3 className="mt-3">{driver.name}</h3>
              <p><strong>Country:</strong> {driver.country}</p>
              <p><strong>Achievement:</strong> {driver.achievement}</p>
              <p><strong>Specialty:</strong> {driver.specialty}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Legends;
