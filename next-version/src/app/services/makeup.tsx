import Header from '../../components/site/Header';
import Footer from '../../components/site/Footer';

export default function MakeupServicesPage() {
  return (
    <>
      <Header />
      <main className="pt-24 pb-32 max-w-4xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-8">Bridal & Party Makeup in Bhubaneswar</h1>
        <p className="mb-6 text-neutral-700">Searching for <b>bridal makeup Bhubaneswar</b>, <b>party makeup Saheednagar</b>, or <b>wedding makeup artist Bhubaneswar</b>? Our certified makeup artists create flawless looks for every occasion using premium, long-lasting products.</p>
        <ul className="list-disc pl-6 mb-8 text-neutral-600">
          <li>Bridal makeup Bhubaneswar</li>
          <li>Party makeup Saheednagar</li>
          <li>Wedding makeup artist Bhubaneswar</li>
          <li>Engagement makeup Bhubaneswar</li>
          <li>Reception makeup Saheednagar</li>
        </ul>
        <p className="text-neutral-700">Book your bridal or party makeup session for a stunning transformation!</p>
      </main>
      <Footer />
    </>
  );
}
