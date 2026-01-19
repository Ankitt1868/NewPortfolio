import { MessageCircle } from "lucide-react";

const FloatingWhatsApp = () => {
    const phoneNumber = "9555431143"; // +91 hata ke
    const message = encodeURIComponent(
        "Hi Ankit 👋 I visited your portfolio and would like to connect with you regarding an opportunity / project."
    );

    return (
        <a
            href={`https://wa.me/${phoneNumber}?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="
                fixed bottom-6 right-6 z-[999]
                w-14 h-14
                flex items-center justify-center
                rounded-full
                bg-green-600 text-white
                shadow-lg
                hover:bg-green-700 hover:scale-110
                transition-all duration-300
                animate-pulse
                md:block
            "
        >
            <MessageCircle className="w-7 h-7" />
        </a>
    );
};

export default FloatingWhatsApp;
