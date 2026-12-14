
const newsItems = [
  {
    title: 'Formula 1 Racing',
    description:
      'Formula 1 is known for high-speed racing, advanced technology, and talented drivers.',
    category: 'Formula Racing',
    image: '/images/racing-home.jpg',
  },
  {
    title: 'MotoGP Championship',
    description:
      'MotoGP brings exciting motorcycle racing with skilled riders and challenging circuits.',
    category: 'Motorcycle Racing',
    image: '/images/motogp.jpg',
  },
  {
    title: 'Open World Racing Games',
    description:
      'Open world racing games allow players to explore roads, drive different cars, and enjoy free driving.',
    category: 'Gaming',
    image: '/images/forza.jpg',
  },
  {
    title: 'Racing Practice',
    description:
      'Regular practice helps drivers improve their braking, cornering, and racing consistency.',
    category: 'Driving Skills',
    image: '/images/practice.jpg',
  },
];

function RacingNews() {
  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <p className="text-danger fw-bold">LATEST FROM THE TRACK</p>
        <h1 className="display-4 fw-bold">
          RACING <span className="text-danger">NEWS</span>
        </h1>
        <p className="lead">
          Explore the world of motorsports and racing games.
        </p>
      </div>

      <div className="row g-4">
        {newsItems.map((item) => (
          <div className="col-md-6" key={item.title}>
            <div className="racing-card h-100">
              <img
                src={item.image}
                alt={item.title}
                className="img-fluid rounded mb-3"
                style={{ width: '100%', height: '230px', objectFit: 'cover' }}
              />
              <span className="badge bg-danger mt-2">{item.category}</span>
              <h3 className="mt-3">{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RacingNews;
