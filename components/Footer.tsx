export default function Footer({ homeHref = "" }: { homeHref?: string }) {
  return (
    <footer className="site-footer">
      <div className="shell footer-content">
        <p>© {new Date().getFullYear()} José Herbert</p>
        <a className="text-link" href={`${homeHref}#home`}>Voltar ao início</a>
      </div>
    </footer>
  );
}
