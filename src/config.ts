export const config = {
    // Unique Client ID for this Landing Page
    landingClientId: "532b5828-d482-4350-b81e-174134eb0fe1",

    // Webhook for the 'SpeedContactForm' (Leads)
    contactFormWebhook: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook-test/contact-form",

    // Supabase Configuration
    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL,
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    },

    // External Links
    bookingUrl: "https://calendly.com/", 
    paymentLink: "https://buy.stripe.com/", 
    googleMapsReviewUrl: "https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID",

    // Chatbot Configuration
    chatbot: {
        webhookUrl: import.meta.env.VITE_N8N_CHAT_WEBHOOK || "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook/187f7214-634a-4ba4-ae42-f1518eb50fa2/chat",
        
        ui: {
            title: "Asistente Legal Balderas",
            subtitle: "En línea - Consulta Gratuita",
            footerText: "Jurídico Familiar Balderas",
            primaryColor: "bg-[#C6A87C] hover:bg-[#b09265]", 
            gradient: "from-[#C6A87C] to-[#8c7350]",
            accentColor: "bg-green-500"
        },
        
        messages: {
            welcome: "¡Hola! Soy el asistente virtual del Lic. Balderas. ¿En qué asunto familiar puedo orientarte hoy?",
            reset: "Conversación reiniciada.",
            error: "Lo siento, hubo un error de conexión.",
            fallback: "Disculpa, no entendí bien.",
            negativeIntentKeywords: ['no me sirve', 'inútil', 'basura', 'humano', 'persona']
        }
    },

    demoUser: {
        name: "Visitante Demo",
        email: "visitante@demo.com",
        whatsapp: "+524770000000"
    },

    analytics: {
        webhookUrl: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook-test/analytics",
        enabled: true
    }
};
