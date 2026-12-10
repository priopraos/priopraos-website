import { Link } from 'react-router-dom';
import { Mail, MapPin } from 'lucide-react';

/**
 * PrioraOS's own social media accounts (Locum Station's are linked from
 * locumstation.co.uk). Which ones appear is decided in Locum Station's Admin >
 * Settings > "Social media links", one switch per account, all off until
 * switched on (founders, 10 Dec 2026). App.tsx reads them from
 * /api/prioraos-status every minute and passes them in; when the status cannot
 * be read, none are shown. Each address is checked again here: https only, on
 * the network's own website.
 */
export type SocialLink = { network: 'linkedin' | 'x'; url: string };

const SOCIAL: Record<SocialLink['network'], { label: string; hosts: string[]; path: string }> = {
  linkedin: {
    label: 'PrioraOS on LinkedIn',
    hosts: ['www.linkedin.com', 'linkedin.com'],
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  x: {
    label: 'PrioraOS on X',
    hosts: ['x.com', 'twitter.com'],
    path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  },
};

/** The links from /api/prioraos-status that are safe to show. */
export function safeSocialLinks(raw: unknown): SocialLink[] {
  if (!Array.isArray(raw)) return [];
  const out: SocialLink[] = [];
  for (const item of raw) {
    const network = (item as { network?: unknown })?.network;
    const url = (item as { url?: unknown })?.url;
    if (typeof network !== 'string' || typeof url !== 'string' || !(network in SOCIAL)) continue;
    let parsed: URL;
    try { parsed = new URL(url); } catch { continue; }
    const n = network as SocialLink['network'];
    if (parsed.protocol !== 'https:' || !SOCIAL[n].hosts.includes(parsed.hostname)) continue;
    if (out.some((l) => l.network === n)) continue;
    out.push({ network: n, url: parsed.href });
  }
  return out;
}

const Footer = ({ socialLinks = [] }: { socialLinks?: SocialLink[] }) => {
  return (
    <footer className="bg-[#0A1628] text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand column */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3 mb-5">
              <img
                src="/prioraos_logo.png"
                alt="PrioraOS Logo"
                className="h-16 w-auto"
              />
              <span className="text-2xl font-bold tracking-tight">
                <span className="text-white">Priora</span><span className="text-yellow-400">OS</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              Directing clinical resource where it is needed most.
            </p>
            <div className="text-sm text-gray-400 space-y-2">
              <a href="mailto:contact@prioraos.com" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="h-4 w-4" /> contact@prioraos.com
              </a>
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4" /> London, England</p>
            </div>
            {socialLinks.length > 0 && (
              <ul className="flex items-center gap-2 mt-4" aria-label="PrioraOS on social media">
                {socialLinks.map(({ network, url }) => (
                  <li key={network}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${SOCIAL[network].label} (opens in a new tab)`}
                      className="inline-flex items-center justify-center h-11 w-11 rounded-md text-gray-400 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-400 transition-colors"
                    >
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                        <path d={SOCIAL[network].path} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Platform column */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-4">Platform</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/engine" className="hover:text-yellow-400 transition-colors">The Engine</Link></li>
              <li><Link to="/locum-station" className="hover:text-yellow-400 transition-colors">Locum Station</Link></li>
              <li><Link to="/global" className="hover:text-yellow-400 transition-colors">Global</Link></li>
            </ul>
          </div>

          {/* Locum Station column */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-4">Locum Station</h4>
            <ul className="space-y-3 text-sm">
                            <li><a href="https://locumstation.co.uk/" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition-colors">Visit Locum Station</a></li>
              <li><a href="https://locumstation.co.uk/early-access/providers" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition-colors">Register as a Provider</a></li>
              <li><a href="https://locumstation.co.uk/early-access/clinicians" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition-colors">Join as a Clinician</a></li>
              <li><a href="https://locumstation.co.uk/our-innovations" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition-colors">Our Innovations</a></li>
            </ul>
          </div>

          {/* Company column */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-4">Company</h4>
            <ul className="space-y-3 text-sm">
                            <li><Link to="/about" className="hover:text-yellow-400 transition-colors">About</Link></li>
                            <li><Link to="/contact" className="hover:text-yellow-400 transition-colors">Contact</Link></li>
              <li><Link to="/privacy" className="hover:text-yellow-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-yellow-400 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center space-y-1">
            <p className="text-xs text-gray-300 leading-relaxed">
              © 2026 PrioraOS Ltd · Registered in England and Wales · Company No. 14688210 · ICO Registered: ZC159864
            </p>
                        <p className="text-xs text-yellow-400 leading-relaxed break-words">
              Trading as Locum Station ·{' '}
              <a
                href="https://locumstation.co.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-yellow-400 hover:text-yellow-300 transition-colors"
              >
                locumstation.co.uk
              </a>{' '}
              · support@locumstation.co.uk
            </p>
            <p className="text-xs text-gray-300 leading-relaxed">
              All data published under Open Government Licence v3.0
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
