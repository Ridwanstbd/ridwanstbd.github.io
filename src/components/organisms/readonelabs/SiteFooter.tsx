import { AlertTriangle } from "lucide-react";
import { company, content } from "@/data/readonelabs";
import type { Lang } from "@/types/lang";

export function SiteFooter({ lang }: { lang: Lang }) {
  const { footer } = content[lang];
  const { brand, legalName, nib, address, email } = company;

  return (
    <footer className="glass-card site-footer">
      <div>
        <strong>{brand}</strong> {footer.byline}
        <br />
        {legalName}, NIB {nib}
        {address && (
          <>
            <br />
            {address}
          </>
        )}
      </div>
      <div>
        <a href="#atas">{footer.home}</a>
        <br />
        {email && (
          <>
            <a href={`mailto:${email}`}>{email}</a>
            <br />
          </>
        )}
        © 2026 {legalName}
      </div>
      <p className="banner-danger">
        <AlertTriangle size={18} aria-hidden="true" />
        <span>
          <strong>{footer.warning}</strong> {footer.warningText}
        </span>
      </p>
    </footer>
  );
}
