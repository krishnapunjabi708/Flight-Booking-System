export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-8 sm:py-12 lg:py-16 mt-12 sm:mt-16 lg:mt-20">
      <div className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        <div>
          <h3 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">Company</h3>
          <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm opacity-90">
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
          <h3 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">Support</h3>
          <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm opacity-90">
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
          <h3 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">Legal</h3>
          <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm opacity-90">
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
          <h3 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">Follow</h3>
          <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm opacity-90">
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
      <div className="border-t border-primary-foreground/20 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-xs sm:text-sm opacity-75">
        <p>&copy; 2025 Skyline Airlines. All rights reserved.</p>
      </div>
    </footer>
  )
}
