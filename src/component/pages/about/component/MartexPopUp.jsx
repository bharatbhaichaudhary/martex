import { useEffect, useState } from "react";

export default function MartexPopup() {
    const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(true);
    }, 2000); // 2 second

    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
     <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="relative bg-purple-600 text-white rounded-2xl p-8 w-[500px] shadow-xl">
        {/* Close Button */}
        <button
          onClick={() => setShow(false)}
          className="absolute top-3 right-3 text-black bg-white rounded-full w-8 h-8 flex items-center justify-center"
        >
          ✕
        </button>

        {/* Logo */}
        <h2 className="text-lg font-bold mb-2">MARTEX</h2>

        {/* Content */}
        <h1 className="text-3xl font-extrabold leading-snug">
          LET’S GET <span className="text-yellow-300">DOWN</span> TO PROJECT
        </h1>

        {/* Button */}
        <button className="mt-6 bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-lg font-semibold">
          Get started for free
        </button>
      </div>
    </div>
  );
}
