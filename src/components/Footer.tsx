const footerLinks = [
  "Meta",
  "About",
  "Blog",
  "Jobs",
  "Help",
  "API",
  "Privacy",
  "Terms",
  "Locations",
  "Instagram Lite",
  "Threads",
  "Contact uploading and non-users",
  "Meta Verified",
];

const Footer = () => {
  return (
    <footer className="w-full max-w-[1000px] mx-auto px-4 py-6">
      <nav className="flex flex-wrap justify-center gap-x-4 gap-y-2 mb-4">
        {footerLinks.map((link) => (
          <a
            key={link}
            href="#"
            className="text-xs text-muted-foreground hover:underline"
          >
            {link}
          </a>
        ))}
      </nav>
      <div className="flex justify-center items-center gap-4 text-xs text-muted-foreground">
        <select className="bg-transparent border-none text-xs text-muted-foreground cursor-pointer focus:outline-none">
          <option>English (UK)</option>
          <option>English (US)</option>
          <option>Español</option>
          <option>Français</option>
          <option>Deutsch</option>
        </select>
        <span>© 2026 Instagram from Meta</span>
      </div>
    </footer>
  );
};

export default Footer;
