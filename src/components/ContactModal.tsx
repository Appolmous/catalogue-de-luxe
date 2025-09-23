import { useState } from 'react';
import { X } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  artworkTitle?: string;
}

const ContactModal = ({ isOpen, onClose, artworkTitle = '' }: ContactModalProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const subject = encodeURIComponent(`PAC Inquiry: ${artworkTitle || 'General Inquiry'}`);
    const body = encodeURIComponent(`Dear PAC Team,

${artworkTitle ? `I would like to express my interest in the following artwork:\n\n${artworkTitle}\n\n` : ''}Collector Information:
Name: ${formData.name}
Email: ${formData.email}

${formData.message ? `Additional Message:\n${formData.message}\n\n` : ''}${artworkTitle ? 'I would appreciate more information about this piece, including provenance, condition, pricing, and the connection process with the current collector.\n\n' : ''}Thank you for facilitating this discrete connection.

Best regards,
${formData.name}`);

    const emailLink = `mailto:contact@pac-gallery.com?subject=${subject}&body=${body}`;
    window.location.href = emailLink;

    onClose();
    setFormData({ name: '', email: '', message: '' });
    
    setTimeout(() => {
      alert('Thank you for your inquiry. Your email client will open with a pre-composed message to send to our team.');
    }, 300);
  };

  const handleClose = () => {
    onClose();
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-background max-w-2xl w-full p-16 relative border border-border">
        <button
          onClick={handleClose}
          className="absolute top-6 right-8 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X size={24} />
        </button>

        <h2 className="pac-section-title text-left mb-12 text-2xl">
          Express Interest
        </h2>

        <form onSubmit={handleSubmit} className="space-y-8">
          {artworkTitle && (
            <div>
              <label className="block pac-nav-link text-sm mb-2">
                Artwork
              </label>
              <input
                type="text"
                value={artworkTitle}
                readOnly
                className="w-full p-4 border border-border bg-muted font-serif"
              />
            </div>
          )}

          <div>
            <label className="block pac-nav-link text-sm mb-2">
              Full Name
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full p-4 border border-border bg-background focus:border-foreground transition-colors font-serif"
            />
          </div>

          <div>
            <label className="block pac-nav-link text-sm mb-2">
              Email Address
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full p-4 border border-border bg-background focus:border-foreground transition-colors font-serif"
            />
          </div>

          <div>
            <label className="block pac-nav-link text-sm mb-2">
              Message
            </label>
            <textarea
              rows={5}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Tell us about your interest in this piece, your collection, or any specific questions..."
              className="w-full p-4 border border-border bg-background focus:border-foreground transition-colors resize-vertical font-serif"
            />
          </div>

          <button
            type="submit"
            className="pac-express-btn"
          >
            Send Inquiry
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactModal;