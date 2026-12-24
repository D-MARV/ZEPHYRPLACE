import { site, whatsappLink } from "@/config/site";

export function WhatsAppLink({
  message,
  children = "Ask us on WhatsApp",
  className = "button button-gold",
}: {
  message: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <a className={className} href={whatsappLink(message)} rel="noreferrer" target="_blank">
      {children}<span aria-hidden="true">↗</span>
    </a>
  );
}
