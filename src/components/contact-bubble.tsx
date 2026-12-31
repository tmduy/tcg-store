export function ContactBubble() {
  return <div className="contact-bubbles">
    <a className="contact-bubble facebook" href="https://example.com/facebook" target="_blank" rel="noopener noreferrer" aria-label="Liên hệ TCG Store trên Facebook" title="Facebook TCG Store"><span aria-hidden="true">f</span></a>
    <a className="contact-bubble zalo" href="https://example.com/zalo" target="_blank" rel="noopener noreferrer" aria-label="Liên hệ TCG Store trên Zalo" title="Zalo TCG Store"><img src="/social/zalo.svg" alt="" aria-hidden="true"/></a>
    <a className="contact-bubble tiktok" href="https://example.com/tiktok" target="_blank" rel="noopener noreferrer" aria-label="Theo dõi TCG Store trên TikTok" title="TikTok TCG Store"><img src="/social/tiktok.svg" alt="" aria-hidden="true"/></a>
  </div>;
}
