import React from 'react';

export default function Footer() {
  return (
    <footer className="mt-12 py-6 border-t border-white/10">
      <div className="container mx-auto px-4 text-center">
        © {new Date().getFullYear()}  Trimind Tech. All rights reserved.
      </div>
    </footer>
  );
}
