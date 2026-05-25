import Header from '../../components/site/Header';
import Footer from '../../components/site/Footer';

export default function SkinServicesPage() {
  return (
    <>
      <Header />
      <main className="pt-24 pb-32 max-w-4xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-8">Skin & Facial Services in Bhubaneswar</h1>
        <p className="mb-6 text-neutral-700">Experience the best <b>facial in Bhubaneswar</b>, <b>skin care Saheednagar</b>, and <b>glow facials Bhubaneswar</b> at our Affordable salon. Our skin experts use advanced techniques and premium products for visible results.</p>
        <ul className="list-disc pl-6 mb-8 text-neutral-600">
          <li>Facial in Bhubaneswar</li>
          <li>Skin care Saheednagar</li>
          <li>Glow facial Bhubaneswar</li>
          <li>Acne treatment Saheednagar</li>
          <li>Anti-aging facial Bhubaneswar</li>
        </ul>
        <p className="text-neutral-700">Book your facial or skin treatment for radiant, healthy skin!</p>
      </main>
      <Footer />
    </>
  );
}
