export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12 mt-20">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-bold text-lg mb-4">Company</h3>
          <ul className="space-y-2 text-sm opacity-90">
            <li>
              <a href="#" className="hover:opacity-100">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:opacity-100">
                Careers
              </a>
            </li>
            <li>
              <a href="#" className="hover:opacity-100">
                Blog
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-4">Support</h3>
          <ul className="space-y-2 text-sm opacity-90">
            <li>
              <a href="#" className="hover:opacity-100">
                Help Center
              </a>
            </li>
            <li>
              <a href="#" className="hover:opacity-100">
                Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:opacity-100">
                FAQ
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-4">Legal</h3>
          <ul className="space-y-2 text-sm opacity-90">
            <li>
              <a href="#" className="hover:opacity-100">
                Terms
              </a>
            </li>
            <li>
              <a href="#" className="hover:opacity-100">
                Privacy
              </a>
            </li>
            <li>
              <a href="#" className="hover:opacity-100">
                Cookies
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-4">Follow</h3>
          <ul className="space-y-2 text-sm opacity-90">
            <li>
              <a href="#" className="hover:opacity-100">
                Twitter
              </a>
            </li>
            <li>
              <a href="#" className="hover:opacity-100">
                Facebook
              </a>
            </li>
            <li>
              <a href="#" className="hover:opacity-100">
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm opacity-75">
        <p>&copy; 2025 Skyline Airlines. All rights reserved.</p>
      </div>
    </footer>
  )
}
