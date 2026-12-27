import React from 'react';
import type { SiteSettings } from '../../shared/types';
import type { ActiveRoute } from './Header';

interface FooterProps {
  settings: SiteSettings;
  onNavigate: (route: ActiveRoute, anchor?: string) => void;
  onReplayIntro: () => void;
}

export const Footer: React.FC<FooterProps> = ({ settings, onNavigate, onReplayIntro }) => {
  return (
    <footer className="bg-zinc-950 text-zinc-300 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand Column */}
        <div className="space-y-3">
          <h3 className="text-base font-bold tracking-tight text-white">YOUR iPHONE CHOICE</h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Dedicated exclusively to authentic Apple iPhones from iPhone XR through the iPhone 18 Pro Max. No customer account required to browse or order.
          </p>
          <p className="text-xs text-zinc-500">
            Worldwide local currency pricing converted from {settings.baseCurrency || 'NGN'} ({settings.exchangeRates.provider}).
          </p>
        </div>

        {/* Store Navigation */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">Storefront</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('home', 'catalog')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                All iPhone Models
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('home', 'latest')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Latest Releases
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('track')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Track Your Order
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={onReplayIntro}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Replay Welcome Experience
              </button>
            </li>
          </ul>
        </div>

        {/* Customer Care & Policies */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
            Support &amp; Legal
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Contact Us &amp; FAQ
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('shipping')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Shipping Information
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('privacy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('terms')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
            </li>
          </ul>
        </div>

        {/* Business Details & Admin Link */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
            Store Operations
          </h4>
          <div className="space-y-1.5 text-sm text-zinc-400">
            <p>
              Email:{' '}
              <span className="text-zinc-200">
                {settings.supportEmail || 'Configurable in Admin Settings'}
              </span>
            </p>
            <p>
              Phone:{' '}
              <span className="text-zinc-200">
                {settings.supportPhone || 'Configurable in Admin Settings'}
              </span>
            </p>
            <p>
              WhatsApp:{' '}
              <span className="text-zinc-200">
                {settings.whatsappNumber || 'Configurable in Admin Settings'}
              </span>
            </p>
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="text-xs font-medium text-zinc-400 hover:text-white underline underline-offset-4 cursor-pointer"
            >
              Admin Portal
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} YOUR iPHONE CHOICE. Dedicated Apple iPhone Storefront.</p>
          <p>Apple and iPhone are trademarks of Apple Inc.</p>
        </div>
      </div>
    </footer>
  );
};
