export default function Footer() {
  return (
    <footer className="bg-primary text-white mt-20">
      <div className="container mx-auto px-6 py-10 grid md:grid-cols-4 gap-6">

        {/* About */}
        <div>
          <h3 className="font-semibold mb-3">About</h3>
          <p className="text-sm text-gray-300">
            QuizMaster is an interactive platform to test your knowledge and
            compete with others.
          </p>
        </div>

        {/* Categories */}
        <div>
          <h3 className="font-semibold mb-3">Categories</h3>
          <ul className="text-sm text-gray-300 space-y-1">
            <li>General Knowledge</li>
            <li>Science</li>
            <li>History</li>
            <li>Technology</li>
          </ul>
        </div>

        {/* Help */}
        <div>
          <h3 className="font-semibold mb-3">Help</h3>
          <ul className="text-sm text-gray-300 space-y-1">
            <li>Support</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="font-semibold mb-3">Follow Us</h3>
          <div className="flex gap-3">
            <span className="bg-white/20 p-2 rounded">🌐</span>
            <span className="bg-white/20 p-2 rounded">🐦</span>
            <span className="bg-white/20 p-2 rounded">📷</span>
            <span className="bg-white/20 p-2 rounded">▶️</span>
          </div>
        </div>
      </div>

      <div className="text-center text-sm text-gray-300 py-4 border-t border-white/20">
        © 2026 QuizMaster. All rights reserved.
      </div>
    </footer>
  );
}
