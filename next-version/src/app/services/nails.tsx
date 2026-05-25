import Header from '../../components/site/Header';
import Footer from '../../components/site/Footer';

export default function NailsServicesPage() {
  return (
    <>
      <Header />
      <main className="pt-24 pb-32 max-w-4xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-8">Nail Art & Manicure in Bhubaneswar</h1>
        <p className="mb-6 text-neutral-700">Get the latest <b>nail art Bhubaneswar</b>, <b>manicure Saheednagar</b>, and <b>gel nails Bhubaneswar</b> at our Affordable salon. Our nail technicians create stunning designs and provide expert care for healthy, beautiful nails.</p>
        <ul className="list-disc pl-6 mb-8 text-neutral-600">
          <li>Nail art Bhubaneswar</li>
          <li>Manicure Saheednagar</li>
          <li>Gel nails Bhubaneswar</li>
          <li>Pedicure Saheednagar</li>
          <li>Nail extension Bhubaneswar</li>
        </ul>
        <p className="text-neutral-700">Book your nail appointment for creative designs and perfect nails!</p>
      </main>
      <Footer />
    </>
  );
}
