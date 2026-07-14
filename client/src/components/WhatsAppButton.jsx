import React from 'react';

const WhatsAppButton = () => {
  const phoneNumber = '1234567890'; // Mock phone number
  const message = 'Hello Cafe Aroma! I would like to inquire about reservation and orders.';
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 right-6 z-40 bg-green-500 text-white p-3.5 rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 hover:scale-110 flex items-center justify-center animate-bounce"
      aria-label="Contact us on WhatsApp"
      id="whatsapp-button"
    >
      <svg
        className="w-6 h-6 fill-current"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.528 2.01 14.069.993 11.473.993c-5.454 0-9.877 4.373-9.882 9.802-.001 1.77.476 3.5 1.378 5.022L1.92 20.364l4.727-1.21zm11.372-5.918c-.31-.156-1.834-.905-2.119-1.01-.285-.104-.493-.156-.701.156-.207.312-.802.104-.982-.104m.007-.208c-.18-.312-.8-.99-.982-1.229-.166-.217-.343-.242-.55-.136-.207.106-.826.402-1.129.673-.302.27-.604.53-.1.936.504.407.915.828 1.44 1.302.525.474 1.154.912 1.83 1.154.677.243 1.25.104 1.636-.242.386-.346.852-1.042.986-1.427.135-.386-.1-.572-.255-.678z" />
      </svg>
    </a>
  );
};

export default WhatsAppButton;
