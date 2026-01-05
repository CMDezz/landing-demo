export default function Footer() {
  return (
    <footer className="w-full border-t bg-gray-50 mt-12">
      <div className="container mx-auto py-8 px-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
        <div className="mb-4 md:mb-0">
          <div className="flex items-center gap-2 mb-2">
            <div className="bg-blue-600 w-7 h-7 rounded flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <span className="font-semibold text-lg">PHCCI</span>
          </div>
          Empowering Philippine businesses with secure, scalable, and compliant digital identity
          verification solutions.
          <div className="flex gap-2 mt-2">
            <a href="#" className="hover:underline">
              LinkedIn
            </a>
            <a href="#" className="hover:underline">
              Facebook
            </a>
            <a href="#" className="hover:underline">
              Twitter
            </a>
          </div>
        </div>
        <div className="flex flex-wrap gap-8 md:gap-16">
          <div>
            <div className="font-semibold mb-2">Services</div>
            <a href="#" className="block hover:underline">
              ID Verification
            </a>
            <a href="#" className="block hover:underline">
              Liveness Check
            </a>
            <a href="#" className="block hover:underline">
              White Label
            </a>
            <a href="#" className="block hover:underline">
              Developer Sandbox
            </a>
          </div>
          <div>
            <div className="font-semibold mb-2">Company</div>
            <a href="#" className="block hover:underline">
              About Us
            </a>
            <a href="#" className="block hover:underline">
              Pricing
            </a>
            <a href="#" className="block hover:underline">
              Insights
            </a>
            <a href="#" className="block hover:underline">
              Contact
            </a>
          </div>
          <div>
            <div className="font-semibold mb-2">Support</div>
            <a href="#" className="block hover:underline">
              Documentation
            </a>
            <a href="#" className="block hover:underline">
              Status Page
            </a>
            <a href="#" className="block hover:underline">
              Security
            </a>
            <a href="#" className="block hover:underline">
              Privacy Policy
            </a>
          </div>
        </div>
        <div className="mt-4 md:mt-0 text-xs text-right">
          <div>&copy; 2024 PHCCI Identity Solutions Inc. Manila, Philippines.</div>
          <div className="text-green-600 mt-1">● All Systems Operational</div>
        </div>
      </div>
    </footer>
  );
}
