import Link from 'next/link';

export default function Header() {
  return (
    <header className="w-full border-b bg-white">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 w-7 h-7 rounded flex items-center justify-center">
            <span className="text-white font-bold text-lg">P</span>
          </div>
          <Link href={'/'}>
            <span className="font-semibold text-lg">PHCCI</span>
          </Link>
        </div>
        <nav className="flex gap-6 items-center">
          <Link href="#" className="text-gray-700 hover:text-blue-600">
            Services
          </Link>
          <Link href="#" className="text-gray-700 hover:text-blue-600">
            Insights
          </Link>
          <Link href="#" className="text-gray-700 hover:text-blue-600">
            Packages
          </Link>
          <Link href="#" className="text-gray-700 hover:text-blue-600">
            About Us
          </Link>
          <Link
            href="#"
            className="ml-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Get a Demo
          </Link>
        </nav>
      </div>
    </header>
  );
}
