"use client";

export default function Navbar() {
  return (
    <nav className="w-full border-b border-slate-200 bg-[#F3F6FB] backdrop-blur">
      <div className="w-full mx-auto px-6 py-6 flex items-center justify-center">
        <h1
          className="text-4xl md:text-5xl font-black uppercase"
          style={{
            color: "#2F5597",       // HUBER+SUHNER blue
            letterSpacing: "0.1em", // logo-like spacing
            lineHeight: "1",
          }}
        >
          HUBER+SUHNER
        </h1>
      </div>
    </nav>
  );
}
