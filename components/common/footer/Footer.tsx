"use client";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-gray-300 px-6 py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {/* Company */}
        <div>
          <h3 className="text-white font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-sm">
            <li>About</li>
            <li>Jobs</li>
            <li>For the Record</li>
            <li>Communities</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">For Artists</h3>
          <ul className="space-y-2 text-sm">
            <li>Developers</li>
            <li>Advertising</li>
            <li>Investors</li>
            <li>Vendors</li>
            <li>Useful links</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-white font-semibold mb-4">Support</h3>
          <ul className="space-y-2 text-sm">
            <li>Free Mobile App</li>
            <li>Popular by Country</li>
            <li>Import your music</li>
            <li>Spotify Plans</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Support</h3>
          <ul className="space-y-2 text-sm">
            <li>Free Mobile App</li>
            <li>Popular by Country</li>
            <li>Import your music</li>
            <li>Spotify Plans</li>
          </ul>
        </div>
      </div>
      

      {/* Premium Section */}
      <div className="mt-10 border-t border-zinc-800 pt-6 flex flex-wrap gap-6 text-sm text-gray-400">
        <span>Premium Individual</span>
        <span>Premium Duo</span>
        <span>Premium Family</span>
        <span>Premium Student</span>
        <span>Spotify Free</span>
      </div>

      <p className="mt-6 text-xs text-gray-500">© 2025 Spotify AB</p>
    </footer>
  );
}
