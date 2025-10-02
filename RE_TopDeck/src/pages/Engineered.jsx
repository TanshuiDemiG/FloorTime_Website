const products = Array.from({ length: 6 }).map((_, i) => ({
  id: i + 1,
  name: `Engineered Product ${i + 1}`,
  desc: 'Short description for engineered floor product.',
  image: '/products/placeholder.svg',
}))

export default function Engineered() {
  return (
    <section>
      <h2>Engineered Floors</h2>
      <div className="grid">
        {products.map(p => (
          <div className="card" key={p.id}>
            <img className="card-media" src={p.image} alt={p.name} />
            <div className="card-body">
              <h3 className="card-title">{p.name}</h3>
              <p className="card-text">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}