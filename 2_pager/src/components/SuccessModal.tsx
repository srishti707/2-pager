"use client";

import { useRouter } from "next/navigation";

interface SuccessModalProps {
  open: boolean;
  name?: string;
  message?: string;

  onClose?: () => void;
  redirectTo?: string;
  clearStorageKey?: string;
}

export default function SuccessModal({
  open,
  name,
  message = "Your enquiry has been submitted.",
  onClose,
  redirectTo = "/",
  clearStorageKey,
}: SuccessModalProps) {
  const router = useRouter();

  if (!open) return null;

  const handleClose = () => {
    if (clearStorageKey) {
      localStorage.removeItem(clearStorageKey);
    }
    onClose?.();
    router.push(redirectTo);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-2xl p-10 max-w-md w-full text-center animate-scaleIn">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
            <svg
              className="w-12 h-12 text-green-600"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>

        {/* Text */}
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Success!
        </h2>

        <p className="text-gray-600 text-lg">
          {name && (
            <>
              Mr. <span className="font-semibold">{name}</span>,{" "}
            </>
          )}
          {message}
        </p>

        {/* Action */}
        <button
          onClick={handleClose}
          className="mt-6 px-8 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
        >
          Done
        </button>
      </div>
    </div>
  );
}
