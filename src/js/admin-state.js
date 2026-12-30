/**
 * Infinity Immobilien UG Admin State Management
 * Handles persistence and CRUD for Properties, Inquiries, and Users
 */

const STORAGE_KEYS = {
    PROPERTIES: 'starline_properties',
    INQUIRIES: 'starline_inquiries',
    USERS: 'starline_users',
    STATS: 'starline_admin_stats',
    ACTIVITY: 'starline_activity'
};

// Default Initial Data
const DEFAULT_DATA = {
    properties: [
        {
            id: 1,
            name: "Einfamilienhaus Frankfurt am Main (Single-Family House)",
            location: "Frankfurt am Main, Germany",
            type: "Single-Family House",
            price: 785000,
            priceDisplay: "€785,000",
            status: "Available",
            created: "2026-02-10",
            image: "assets/property-1.png",
            beds: 3,
            baths: 2,
            area: 185,
            yearBuilt: "1909 (newly renovated)",
            parking: "2 Car Parking Spaces",
            contact: {
                name: "Prahlada Nagendrappa",
                role: "Immobilien Beratung mit Vertrauen & Kompetenz (Real estate consulting with trust & competence)",
                phone: "+4915906160862"
            },
            financials: {
                "Sale Price (Verkaufspreis)": "€785,000",
                "Broker Fee (Makler Gebühr)": "2%"
            },
            description: [
                "A newly renovated single-family house (Einfamilienhaus) in a quiet residential area of Frankfurt am Main, originally built in 1909 and offering 185 m² of living space across 3 bedrooms, 2 bathrooms, a spacious living room, modern kitchen, master bedroom, garden/terrace, and 2 car parking spaces.",
                "Highlights: Newly renovated (Neu renoviert), quiet residential area (Ruhige Wohngegend), good public transport connections (Gute Anbindung ÖPNV), and close to schools, shopping, and public facilities (Nähe zu Schulen, Einkauf & öffentlichen Einrichtungen). Personal viewing by appointment (Persönliche Besichtigung nach Vereinbarung) with professional and transparent full transaction handling (Komplette Abwicklung professionell & transparent)."
            ],
            features: [
                "Year Built: 1909 (Newly Renovated)",
                "Living Area: 185 m²",
                "2 Car Parking Spaces",
                "Spacious Living Room",
                "Modern Kitchen",
                "Master Bedroom",
                "Garden / Terrace",
                "Quiet Residential Area",
                "Good Public Transit (ÖPNV)",
                "Near Schools, Shopping & Public Facilities",
                "Broker Fee: 2%"
            ],
            images: [
                "assets/property-1.png",
                "assets/property1-sub1.png",
                "assets/property1-sub2.png",
                "assets/property1-sub3.png"
            ]
        },
        {
            id: 2,
            name: "65 m² Wohnung zu verkaufen in Frankfurt am Main (65 m² Apartment)",
            location: "Frankfurt am Main, Germany",
            type: "Apartment",
            price: 260000,
            priceDisplay: "€260,000",
            status: "Available",
            created: "2026-02-12",
            image: "assets/property-2.png",
            beds: 1,
            baths: 1,
            area: 65,
            yearBuilt: "1972 (Renovated: 2022)",
            parking: "1 Car Parking Space (€10,000)",
            contact: {
                name: "Prahlada Nagendrappa",
                role: "Real Estate Contact",
                phone: "+4915906160862"
            },
            financials: {
                "Apartment Purchase Price (Kaufpreis Wohnung)": "€260,000",
                "Car Parking (Carparking)": "€10,000",
                "Broker Fee (Makler Gebühr)": "2%"
            },
            description: [
                "Well-maintained 65 m² apartment for sale in a quiet and central location in Frankfurt am Main. Built in 1972 and renovated in 2022, featuring 1 bedroom, 1 bathroom, and 1 car parking space. Ideal for singles, couples, or capital investors.",
                "Highlights: Renovated in 2022 (Renoviert 2022), well-maintained residential building (Gepflegtes Wohnhaus), quiet & central location (Ruhige & zentrale Lage), good public transport connection (Gute Anbindung ÖPNV), and shopping facilities nearby (Einkaufsmöglichkeiten in der Nähe)."
            ],
            features: [
                "Year Built: 1972 / Renovated: 2022",
                "Living Area: 65 m²",
                "1 Car Parking (€10,000)",
                "Ideal for Singles, Couples & Investors",
                "Well-Maintained Residential Building",
                "Quiet & Central Location",
                "Good Public Transit (ÖPNV)",
                "Shopping Facilities Nearby",
                "Broker Fee: 2%"
            ],
            images: [
                "assets/property-2.png",
                "assets/property2-sub1.png",
                "assets/property2-sub2.png",
                "assets/property2-sub3.png"
            ]
        },
        {
            id: 3,
            name: "Apartment for Sale – 45 m²",
            location: "Maintal (Döringheim), Germany",
            type: "Apartment",
            price: 150000,
            priceDisplay: "€150,000 (Negotiable)",
            status: "Available",
            created: "2026-02-14",
            image: "assets/property-3.png",
            beds: 1,
            baths: 1,
            area: 45,
            yearBuilt: "1967",
            parking: "1 Car Parking",
            contact: {
                name: "Prahlada Nagendrappa",
                role: "Infinity Immobilien UG",
                phone: "+4915906160862",
                website: "https://rental-houses.de/"
            },
            financials: {
                "Sale Price": "€150,000 (Negotiable)",
                "Broker Fee": "Not listed"
            },
            description: [
                "45 m² apartment for sale in Maintal (Döringheim), constructed in 1967. Features 1 bedroom, 1 kitchen, 1 basement, 1 car parking space, and 1 balcony (Balkon). Ideal for both owner-occupancy (own stay) and capital investment, with housing loan assistance available."
            ],
            features: [
                "Construction Year: 1967",
                "Living Area: 45 m²",
                "1 Kitchen",
                "1 Basement",
                "1 Car Parking",
                "1 Balcony (Balkon)",
                "Ideal for Own Stay & Capital Investment",
                "Housing Loan Assistance Available",
                "Sale Price Negotiable"
            ],
            images: [
                "assets/property-3.png",
                "assets/property3-sub1.png",
                "assets/property3-sub2.png",
                "assets/property3-sub3.png"
            ]
        },
        {
            id: 4,
            name: "Wohnung zum Verkauf in Neu Isenburg (55 m² Apartment)",
            location: "Neu Isenburg, Germany",
            type: "Apartment",
            price: 0,
            priceDisplay: "Price on Request",
            status: "Available",
            created: "2026-02-16",
            image: "assets/property-4.png",
            beds: 1,
            baths: 1,
            area: 55,
            yearBuilt: "1967",
            parking: "Not specified",
            contact: {
                name: "Prahlada Nagendrappa",
                role: "Immobilien Makler (Real Estate Broker)",
                phone: "+4915906160862"
            },
            financials: {
                "Asking Price": "Not listed on poster",
                "Cold Rent (Kaltmiete)": "€8,952 / year (~€746 / month)",
                "HOA / Building Fee (Hausgeld)": "€270 / month",
                "Maintenance Reserve (Rücklage)": "€175 / month"
            },
            description: [
                "55 m² apartment for sale in Neu Isenburg, built in 1967, including a 4 m² basement (Keller) and Energy Certificate Class D (Energieausweis: D). An attractive capital investment with existing rental income, strong transport links, and local infrastructure.",
                "Financials: Cold rent (Kaltmiete) of €8,952 / year (~€746 / month), HOA/management fee (Hausgeld) of €270 / month, and maintenance reserve (Rücklage) of €175 / month. Asking price is available upon request."
            ],
            features: [
                "Year Built: 1967",
                "Living Area: 55 m²",
                "Basement (Keller): 4 m²",
                "Energy Certificate: Class D",
                "Cold Rent: €8,952 / yr (~€746 / mo)",
                "HOA Fee (Hausgeld): €270 / mo",
                "Maintenance Reserve: €175 / mo",
                "Secure Capital Investment",
                "Good Transport & Infrastructure"
            ],
            images: [
                "assets/property-4.png",
                "assets/property4-sub1.png",
                "assets/property4-sub2.png",
                "assets/property4-sub3.png"
            ]
        },
        {
            id: 5,
            name: "Wohn- und Geschäftshaus zu verkaufen (Mixed-Use Residential & Commercial Building)",
            location: "Bahnstraße, 63225 Langen (Hessen), Germany",
            type: "Mixed-Use",
            price: 1600000,
            priceDisplay: "€1,600,000",
            status: "Available",
            created: "2026-02-18",
            image: "assets/property-5.png",
            beds: 0,
            baths: 0,
            area: 634,
            plotSize: 565,
            yearBuilt: "1981",
            parking: "Commercial & Residential Access",
            contact: {
                name: "Prahlada Nagendrappa",
                role: "Immobilien Makler / Infinity Immobilien UG",
                phone: "+4915906160862"
            },
            financials: {
                "Purchase Price (Kaufpreis)": "€1,600,000",
                "Purchase Price Factor (Kaufpreisfaktor)": "approx. 16.0",
                "Actual Annual Net Rent (Jahresnettomiete Ist)": "approx. €102,586"
            },
            description: [
                "Mixed-use residential and commercial building (Wohn- und Geschäftshaus) for sale on Bahnstraße, 63225 Langen (Hessen). Built in 1981 on an approx. 565 m² plot with approx. 634 m² of rentable area (79% residential share, 21% commercial share incl. antenna) and a REWE supermarket as anchor ground-floor tenant.",
                "Highlights: Good location in Langen (Hessen), long-term leased units, mixed-use property with stable tenancy, ideal combination of residential and commercial use, and attractive yield with development potential for capital investors seeking security and steady returns."
            ],
            features: [
                "Year Built: 1981",
                "Plot Size: approx. 565 m²",
                "Rentable Area: approx. 634 m²",
                "Residential Share: 79%",
                "Commercial Share (incl. Antenna): 21%",
                "Anchor Tenant: REWE Supermarket",
                "Annual Net Rent (Actual): approx. €102,586",
                "Purchase Price Factor: approx. 16.0",
                "Long-Term Leased Units",
                "Attractive Yield & Development Potential"
            ],
            images: [
                "assets/property-5.png"
            ]
        }
    ],
    inquiries: [],
    users: [
        { id: 1, name: "Admin User", email: "admin@starline.com", role: "admin", joined: "2026-01-01" },
        { id: 2, name: "Guest User", email: "guest@starline.com", role: "user", joined: "2026-02-15" }
    ]
};

const AdminState = {
    init() {
        const DATA_VERSION = '4.1';
        const currentVersion = localStorage.getItem('starline_data_version');
        const propsRaw = localStorage.getItem(STORAGE_KEYS.PROPERTIES);
        const currentProps = propsRaw ? JSON.parse(propsRaw) : [];

        if (currentVersion !== DATA_VERSION || currentProps.length === 0) {
            localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(DEFAULT_DATA.properties));
            localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(DEFAULT_DATA.inquiries));
            localStorage.setItem('starline_data_version', DATA_VERSION);
            console.log('Infinity Immobilien UG: Initialized 5 German property listings.');
        } else {
            console.log('Infinity Immobilien UG: AdminState initialized with ' + currentProps.length + ' properties.');
        }

        if (!localStorage.getItem(STORAGE_KEYS.INQUIRIES)) {
            localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(DEFAULT_DATA.inquiries));
        }
        if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
            localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(DEFAULT_DATA.users));
        }
        if (!localStorage.getItem(STORAGE_KEYS.ACTIVITY)) {
            localStorage.setItem(STORAGE_KEYS.ACTIVITY, JSON.stringify([]));
        }
    },

    // Getters
    getProperties() {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.PROPERTIES)) || [];
    },
    getInquiries() {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.INQUIRIES)) || [];
    },
    getUsers() {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || [];
    },
    getActivity() {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.ACTIVITY)) || [];
    },

    // Mutations - Properties
    addProperty(property) {
        const props = this.getProperties();
        const newProp = { ...property, id: Date.now(), created: new Date().toISOString().split('T')[0] };
        props.unshift(newProp);
        localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(props));
        return newProp;
    },
    deleteProperty(id) {
        const props = this.getProperties().filter(p => p.id !== id);
        localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(props));
    },
    updateProperty(id, updates) {
        const props = this.getProperties().map(p => p.id === id ? { ...p, ...updates } : p);
        localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(props));
    },

    // Mutations - Inquiries
    addInquiry(inquiry) {
        const inqs = this.getInquiries();
        const newInq = {
            id: Date.now(),
            date: new Date().toISOString().split('T')[0],
            ...inquiry,
            status: 'New'
        };
        inqs.unshift(newInq);
        localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(inqs));

        // Log activity
        this.logActivity({
            action: 'New Inquiry Received',
            details: `From ${inquiry.user} (${inquiry.email})`,
            type: 'inquiry'
        });

        return newInq;
    },

    // Mutations - Inquiries
    updateInquiryStatus(id, status) {
        const inqs = this.getInquiries().map(i => i.id === id ? { ...i, status } : i);
        localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(inqs));

        // Log status change
        this.logActivity({
            action: 'Inquiry Status Updated',
            details: `Inquiry #${id} set to ${status}`,
            type: 'inquiry'
        });
    },

    // Mutations - Activity Logging
    logActivity(activity) {
        const logs = this.getActivity();
        const newLog = {
            id: Date.now(),
            timestamp: new Date().toISOString(),
            user: activity.userName || (typeof getCurrentUser === 'function' && getCurrentUser() ? getCurrentUser().name : 'System'),
            userEmail: activity.userEmail || (typeof getCurrentUser === 'function' && getCurrentUser() ? getCurrentUser().email : 'system'),
            ...activity
        };
        logs.unshift(newLog);
        localStorage.setItem(STORAGE_KEYS.ACTIVITY, JSON.stringify(logs.slice(0, 50))); // Keep last 50
        return newLog;
    },

    // Mutations - Users
    updateUser(id, updates) {
        const users = this.getUsers().map(u => u.id === id ? { ...u, ...updates } : u);
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));

        // If current user is updated, sync session
        const currentUser = JSON.parse(localStorage.getItem('starline_auth_token')) || JSON.parse(localStorage.getItem('starline_user'));
        if (currentUser && currentUser.id === id) {
            const updatedUser = { ...currentUser, ...updates };
            if (localStorage.getItem('starline_auth_token')) {
                localStorage.setItem('starline_auth_token', JSON.stringify(updatedUser));
            }
            if (localStorage.getItem('starline_user')) {
                localStorage.setItem('starline_user', JSON.stringify(updatedUser));
            }
        }

        this.logActivity({
            action: 'Profile Updated',
            details: `User #${id} updated their profile info`,
            type: 'user'
        });
    },

    // Stats Calculation
    getDashboardStats() {
        const props = this.getProperties();
        const inqs = this.getInquiries();
        const users = this.getUsers();

        return {
            totalProjects: Math.ceil(props.length / 2) + 2,
            totalProperties: props.length,
            availableProperties: props.filter(p => p.status === 'Available').length,
            totalInquiries: inqs.length,
            newInquiries: inqs.filter(i => i.status === 'New').length,
            totalUsers: users.length,
            totalValue: props.reduce((sum, p) => sum + p.price, 0)
        };
    },

    // Saved Items (User Specific)
    getSavedProperties(userId) {
        const saved = JSON.parse(localStorage.getItem('starline_saved_items')) || {};
        return saved[userId] || [];
    },
    toggleSavedProperty(userId, propertyId) {
        const saved = JSON.parse(localStorage.getItem('starline_saved_items')) || {};
        if (!saved[userId]) saved[userId] = [];

        const index = saved[userId].indexOf(propertyId);
        if (index > -1) {
            saved[userId].splice(index, 1);
        } else {
            saved[userId].push(propertyId);
        }

        localStorage.setItem('starline_saved_items', JSON.stringify(saved));
        return index === -1; // returns true if added, false if removed
    }
};

// Initialize on load
AdminState.init();
window.AdminState = AdminState;

// Global Session Getters
function getCurrentUser() {
    const user = localStorage.getItem('starline_auth_token') || localStorage.getItem('starline_user');
    return user ? JSON.parse(user) : null;
}
window.getCurrentUser = getCurrentUser;

function getAuthUser() {
    return getCurrentUser();
}
window.getAuthUser = getAuthUser;
