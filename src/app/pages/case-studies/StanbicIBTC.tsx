import { Link } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import workshop from "../../../assets/stanbic-ibtc-workshop.webp";
import participants from "../../../assets/stanbic-ibtc-participants.webp";

export function StanbicIBTC() {
  return (
    <div className="pt-20 lg:pt-24">
      <section className="py-20 lg:py-24 bg-[#0B1C2C] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Link to="/case-studies" className="inline-flex items-center gap-2 text-gray-300 hover:text-white mb-8">
              <ArrowLeft className="w-5 h-5" aria-hidden="true" /> Back to Case Studies
            </Link>
            <p className="text-sm text-gray-300 uppercase tracking-wider">Stanbic IBTC Bank</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold my-6 leading-tight">AI, Content &amp; Culture</h1>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">How Digital Marketing Is Redefining Business and the Financial Sector</p>
            <div className="flex flex-wrap gap-4 text-sm text-gray-300">
              <span>2025</span><span>Corporate Workshop</span><span>Financial Services</span>
            </div>
          </div>
          <img src={workshop} alt="Fabian Adeoye Lojede delivering the Stanbic IBTC Bank workshop" width="1862" height="1318" className="block w-full h-auto rounded-xl" />
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B1C2C] mb-6">The workshop</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">Blujeansz founder Fabian Adeoye Lojede delivered a corporate workshop for Stanbic IBTC Bank in 2025, exploring the relationship between artificial intelligence, digital marketing, cultural intelligence and consumer engagement in financial services.</p>
            <p className="text-gray-600 leading-relaxed mb-6">The session examined how culturally relevant storytelling, consumer insight and emerging technologies can inform brand communication and deepen audience engagement.</p>
            <h3 className="text-xl font-bold text-[#0B1C2C] mb-4">Areas explored</h3>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li>AI and digital transformation</li>
              <li>Marketing, content and brand strategy</li>
              <li>Cultural intelligence and authentic storytelling</li>
              <li>Consumer engagement in financial services</li>
            </ul>
          </div>
          <figure>
            <img src={participants} alt="Participants attending the Stanbic IBTC Bank workshop" width="1856" height="1314" className="block w-full h-auto rounded-xl" loading="lazy" />
            <figcaption className="text-sm text-gray-500 mt-3">Participants at the Stanbic IBTC Bank workshop, 2025.</figcaption>
          </figure>
        </div>
      </section>
      <section className="py-20 bg-[#0B1C2C] text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Corporate workshops &amp; strategic advisory</h2>
          <p className="text-gray-300 mb-6">Tailored sessions on marketing, technology and consumer engagement for organisations across sectors.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-white text-[#0B1C2C] px-6 py-3 rounded-sm">Discuss a workshop <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
        </div>
      </section>
    </div>
  );
}

