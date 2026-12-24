import React from "react";
import { Link, useLocation } from "react-router-dom";
import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/Button";

export const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="focus:outline-none">
            <BrandLogo />
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href={isHome ? "#features" : "/#features"} className="hover:text-slate-900">
              Features
            </a>
            <a href={isHome ? "#how-it-works" : "/#how-it-works"} className="hover:text-slate-900">
              How It Works
            </a>
            <a href={isHome ? "#pricing" : "/#pricing"} className="hover:text-slate-900">
              Pricing
            </a>
            <a href={isHome ? "#faq" : "/#faq"} className="hover:text-slate-900">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link to="/login">
              <Button variant="ghost" size="sm">
                Log In
              </Button>
            </Link>
            <Link to="/register">
              <Button variant="primary" size="sm">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div>
            <BrandLogo />
            <p className="mt-2 max-w-xs text-xs text-slate-500">
              Transparent deterministic ATS scoring paired with evidence-grounded AI resume
              optimization.
            </p>
          </div>
          <div className="flex flex-wrap gap-8 text-xs text-slate-600">
            <div className="space-y-2">
              <p className="font-semibold text-slate-900">Product</p>
              <div className="flex flex-col gap-1.5">
                <a href="/#features" className="hover:text-blue-600">Features</a>
                <a href="/#how-it-works" className="hover:text-blue-600">How It Works</a>
                <a href="/#pricing" className="hover:text-blue-600">Pricing</a>
              </div>
            </div>
            <div className="space-y-2">
              <p className="font-semibold text-slate-900">Account & Support</p>
              <div className="flex flex-col gap-1.5">
                <Link to="/login" className="hover:text-blue-600">Sign In</Link>
                <Link to="/register" className="hover:text-blue-600">Create Account</Link>
                <a href="mailto:support@resumeiq.app" className="hover:text-blue-600">
                  support@resumeiq.app
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
