const Footer = () => {
  return (
    <footer className="footer footer-center p-10 bg-base-300 text-base-content mt-auto">
      <aside>
        <p className="font-bold text-lg">
          SE NPRU Blog
        </p>
        <p className="text-sm opacity-70">
          Software Engineering Blog - Nakhon Pathom Rajabhat University
        </p>
        <p className="text-xs opacity-60">
          © {new Date().getFullYear()} - All rights reserved
        </p>
      </aside>
    </footer>
  );
};

export default Footer;
