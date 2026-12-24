import { AlertTriangle } from "lucide-react";
import { company, content } from "@/data/readonelabs";
import type { Lang } from "@/types/lang";

export function SiteFooter({ lang }: { lang: Lang }) {
  const { footer } = content[lang];
  const { brand, legalName, nib, address, email } = company;

  return (
    <footer className="site-footer container">
      <div className="footer-columns">
        <p>
          <strong>{brand}</strong> {footer.byline}
        </p>
        <p>
          {legalName}, NIB {nib}
          {address && (
            <>
              <br />
              {address}
            </>
          )}
        </p>
        <div className="footer-links">
          <a href="#atas">{footer.home}</a>
          {email && <a href={`mailto:${email}`}>{email}</a>}
        </div>
        <p className="footer-warning">
          <AlertTriangle size={18} aria-hidden="true" />
          <span>
            <strong>{footer.warning}</strong> {footer.warningText}
          </span>
        </p>
      </div>
      <p className="copyright">© 2026 {legalName}</p>
    </footer>
  );
}
