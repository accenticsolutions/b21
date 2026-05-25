import Header from '../../components/site/Header';
import Footer from '../../components/site/Footer';

export default function HairServicesPage() {
  return (
    <>
      <Header />
      <main className="pt-24 pb-32 max-w-4xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-8">Hair Services in Bhubaneswar & Saheednagar</h1>
        <p className="mb-6 text-neutral-700">Looking for a <b>haircut in Saheednagar</b>, <b>hair spa Bhubaneswar</b>, or <b>men's grooming Saheednagar</b>? Our expert stylists offer precision cuts, advanced hair treatments, and the latest trends for men and women. Book your appointment for the best hair services in the city.</p>
        <ul className="list-disc pl-6 mb-8 text-neutral-600">
          <li>Haircut in Saheednagar</li>
          <li>Hair spa Bhubaneswar</li>
          <li>Men's grooming Saheednagar</li>
          <li>Hair color Bhubaneswar</li>
          <li>Keratin treatment Saheednagar</li>
        </ul>
        <p className="text-neutral-700">Visit us for Affordable hair care and styling in Bhubaneswar. <b>Book your haircut today!</b></p>
      </main>
      <Footer />
    </>
  );
}
