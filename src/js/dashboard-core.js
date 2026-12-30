/**
 * Dashboard Core - Data Persistence & Management
 * Infinity Immobilien UG - Dashboard Logic & Data Persistence
 * Uses localStorage to simulate a database for properties, inquiries, and user actions.
 */

const STORAGE_KEYS = {
    PROPERTIES: 'starline_properties',
    INQUIRIES: 'starline_inquiries',
    SAVED: 'starline_saved_items'
};

const DEFAULT_PROPERTIES = [
    {
        id: 1,
        title: "Einfamilienhaus Frankfurt am Main",
        location: "Frankfurt am Main, Germany",
        price: 785000,
        type: "Single-Family House",
        beds: 3,
        baths: 2,
        area: 185,
        image: "assets/property-1.png",
        dateAdded: '2026-02-10'
    },
    {
        id: 2,
        title: "65 m² Wohnung in Frankfurt am Main",
        location: "Frankfurt am Main, Germany",
        price: 260000,
        type: "Apartment",
        beds: 1,
        baths: 1,
        area: 65,
        image: "assets/property-2.png",
        dateAdded: '2026-02-12'
    },
    {
        id: 3,
        title: "Apartment for Sale – 45 m²",
        location: "Maintal (Döringheim), Germany",
        price: 150000,
        type: "Apartment",
        beds: 1,
        baths: 1,
        area: 45,
        image: "assets/property-3.png",
        dateAdded: '2026-02-14'
    },
    {
        id: 4,
        title: "55 m² Wohnung in Neu Isenburg",
        location: "Neu Isenburg, Germany",
        price: 0,
        type: "Apartment",
        beds: 1,
        baths: 1,
        area: 55,
        image: "assets/property-4.png",
        dateAdded: '2026-02-16'
    },
    {
        id: 5,
        title: "Wohn- und Geschäftshaus Langen (Hessen)",
        location: "Bahnstraße, 63225 Langen (Hessen), Germany",
        price: 1600000,
        type: "Mixed-Use",
        beds: 0,
        baths: 0,
        area: 634,
        image: "assets/property-5.png",
        dateAdded: '2026-02-18'
    }
];

// --- Property Management ---

function getProperties() {
    const stored = localStorage.getItem(STORAGE_KEYS.PROPERTIES);
    if (!stored) {
        localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(DEFAULT_PROPERTIES));
        return DEFAULT_PROPERTIES;
    }
    return JSON.parse(stored);
}

function addProperty(property) {
    const properties = getProperties();
    const newProperty = {
        ...property,
        id: Date.now(),
        dateAdded: new Date().toISOString().split('T')[0]
    };
    properties.unshift(newProperty);
    localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(properties));
    return newProperty;
}

// --- Inquiry Management ---

function getInquiries() {
    const stored = localStorage.getItem(STORAGE_KEYS.INQUIRIES);
    return stored ? JSON.parse(stored) : [];
}

function addInquiry(inquiry) {
    const inquiries = getInquiries();
    const newInquiry = {
        ...inquiry,
        id: Date.now(),
        date: new Date().toLocaleString(),
        status: 'New'
    };
    inquiries.unshift(newInquiry);
    localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(inquiries));
    return newInquiry;
}

// --- User Interactions (Saved Properties) ---

function getSavedItems(userId) {
    const stored = localStorage.getItem(STORAGE_KEYS.SAVED);
    const allSaved = stored ? JSON.parse(stored) : {};
    return allSaved[userId] || [];
}

function toggleSaveProperty(userId, propertyId) {
    const stored = localStorage.getItem(STORAGE_KEYS.SAVED);
    const allSaved = stored ? JSON.parse(stored) : {};

    if (!allSaved[userId]) allSaved[userId] = [];

    const index = allSaved[userId].indexOf(propertyId);
    if (index === -1) {
        allSaved[userId].push(propertyId);
    } else {
        allSaved[userId].splice(index, 1);
    }

    localStorage.setItem(STORAGE_KEYS.SAVED, JSON.stringify(allSaved));
    return allSaved[userId];
}

function isPropertySaved(userId, propertyId) {
    const saved = getSavedItems(userId);
    return saved.includes(propertyId);
}

// Format price with currency
function formatCurrency(value) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
    }).format(value);
}
// --- Stat Simulation ---

function getDashboardStats() {
    // Generate slightly dynamic stats for a "live" feel
    const hourSeed = new Date().getHours();
    const daySeed = new Date().getDate();

    return {
        totalSales: formatCurrency(12400000 + (daySeed * 50000) + (hourSeed * 2000)),
        activeUsers: (1200 + (daySeed * 10) + (hourSeed)).toLocaleString(),
        newInquiries: getInquiries().length,
        totalProperties: getProperties().length
    };
}
