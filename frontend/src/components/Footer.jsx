// components/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";
import { SIA_URL, WHATSAPP_DISPLAY, whatsappLink } from "../config/site";

const Footer = () => {
  return (
    <footer className="bg-pink-200 text-pink-900 py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Hoor's</h3>
            <p className="text-pink-800">
              Handmade baby dresses. Pick a dress or ask for a custom design, and
              confirm your order in a quick WhatsApp chat.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-pink-800 hover:text-pink-700">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-pink-800 hover:text-pink-700">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/products/dress" className="text-pink-800 hover:text-pink-700">
                  Dresses
                </Link>
              </li>
              <li>
                <Link to="/products/frock" className="text-pink-800 hover:text-pink-700">
                  Frocks
                </Link>
              </li>
              <li>
                <Link to="/products/party" className="text-pink-800 hover:text-pink-700">
                  Party
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Order on WhatsApp</h3>
            <a
              href={whatsappLink("Hi! I'd like to order from Hoor's (demo store).")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-lg bg-pink-700 text-white font-semibold hover:bg-pink-800 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
              </svg>
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>

        <div className="border-t border-pink-300 mt-8 pt-6 text-center text-pink-700 space-y-1">
          <p>
            <span className="inline-block rounded-full border border-pink-400 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide mr-2">
              Demo store
            </span>
            Demo store by{" "}
            <a href={SIA_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-pink-900">
              SIA Technologies
            </a>
          </p>
          <p>&copy; {new Date().getFullYear()} Hoor's</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
