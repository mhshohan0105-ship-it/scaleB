import { office } from "../site-data";
import WhatsAppIcon from "./whatsapp-icon";

const href = `${office.whatsappHref}?text=${encodeURIComponent("Hi ScaleB, I would like to talk about a project.")}`;

// Round WhatsApp chat button fixed to the bottom right of every page.
export default function WhatsAppFloat() {
  return (
    <a className="wa-float" href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with ScaleB on WhatsApp">
      <WhatsAppIcon size={28} />
      <span className="wa-float-label">Chat with us</span>
    </a>
  );
}
