// src/pages/Products.jsx
import { plants } from '../data/plants';
import PlantCard from '../components/PlantCard';

function Section({ title, description, ids }) {
  const list = plants.filter((p) => ids.includes(p.id));
  return (
    <section className="section">
      <h2>{title}</h2>
      <p>{description}</p>
      <div className="grid">
        {list.map((p) => (
          <PlantCard key={p.id} plant={p} />
        ))}
      </div>
    </section>
  );
}

export default function Products() {
  const aromatic = plants.filter((p) => p.category === 'Aromatic').map((p) => p.id);
  const medicinal = plants.filter((p) => p.category === 'Medicinal').map((p) => p.id);
  return (
    <div>
      <Section
        title="Aromatic Plants"
        description="Fragrant choices that freshen your home naturally."
        ids={aromatic}
      />
      <Section
        title="Medicinal Plants"
        description="Traditional remedies and daily wellness companions."
        ids={medicinal}
      />
    </div>
  );
}
