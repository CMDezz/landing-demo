import Link from 'next/link';

export default function HeroUI() {
  console.log('process.env.PUBLIC_DEMO_URL ', process.env);
  return (
    <section className="bg-white py-16 border-b">
      <div className="container mx-auto flex flex-col md:flex-row items-center gap-12 px-6">
        <div className="flex-1">
          <div className="mb-4">
            <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded text-xs font-semibold">
              Trusted by Top Philippine Enterprises
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            The Future of <span className="text-blue-600">Digital Identity</span> in the Philippines
          </h1>
          <p className="text-gray-700 mb-8 max-w-lg">
            PHCCI provides seamless, fraud-proof eKYC solutions designed specifically for the
            Philippine regulatory landscape. Securely onboard users in seconds.
          </p>
          <div className="flex gap-4">
            <Link
              href={process.env.NEXT_PUBLIC_DEMO_URL || '#'}
              className="px-6 py-3 bg-blue-600 text-white rounded font-semibold hover:bg-blue-700 transition"
            >
              Try Free Demo!
            </Link>
            <Link
              href="#"
              className="px-6 py-3 bg-white border border-gray-300 rounded font-semibold hover:bg-gray-100 transition"
            >
              View Documentation
            </Link>
          </div>
        </div>
        <div className="flex-1 flex justify-center">
          <div className="shadow-lg rounded-lg overflow-hidden border w-full max-w-md">
            <img src="/landing-preview.png" alt="Landing Preview" className="w-full h-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}
