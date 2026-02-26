import json

# Properties in Dehradun with a high probability of using Petpooja (Individual/Mid-Chain with F&B focus)
targets = [
    {"name": "Hotel Saffron Leaf", "pos_potential": "Very High", "phone": "+91 135 252 1400", "email": "gm@saffronleaf.com", "notes": "Strong F&B focus, high-end individual property."},
    {"name": "The On n On Hotel", "pos_potential": "High", "phone": "+91 135 273 4516", "email": "info@theonandons.com", "notes": "Rajpur Road, very popular restaurant wing."},
    {"name": "Hotel MJ Residency", "pos_potential": "High", "phone": "+91 135 267 1140", "email": "info@mjresidency.com", "notes": "Known for banquet and restaurant volume."},
    {"name": "Hotel Solitaire", "pos_potential": "High", "phone": "+91 135 267 6100", "email": "info@hotelsolitaire.com", "notes": "Haridwar Road anchor, multiple F&B outlets."},
    {"name": "Hotel President", "pos_potential": "High", "phone": "+91 135 265 7082", "email": "info@hotelpresident.com", "notes": "Legacy property, recently updated tech."},
    {"name": "Hotel Boulevard", "pos_potential": "Very High", "phone": "+91 81919 00001", "email": "info@hotelboulevard.in", "notes": "Modern boutique, uses tech extensively."},
    {"name": "The Central Hotel", "pos_potential": "High", "phone": "+91 135 273 4567", "email": "thecentralhotel@gmail.com", "notes": "Newer management, Rajpur Road."},
    {"name": "Hotel Pacific", "pos_potential": "High", "phone": "+91 135 271 2355", "email": "reservation@hotelpacific.com", "notes": "Large multi-cuisine restaurant operation."},
    {"name": "Hotel Softel Plaza", "pos_potential": "High", "phone": "+91 135 264 5111", "email": "gm@hotelsoftelplaza.com", "notes": "High corporate and buffet traffic."},
    {"name": "Hotel Inderlok", "pos_potential": "Medium", "phone": "+91 135 273 3481", "email": "info@hotelinderlok.in", "notes": "Boutique, focus on heritage dining."},
    {"name": "Hotel Doon Castle", "pos_potential": "High", "phone": "+91 135 262 7100", "email": "info@hoteldooncastle.com", "notes": "High turnover restaurant, ISBT area."},
    {"name": "The Solitaire Express", "pos_potential": "High", "phone": "+91 135 273 6100", "email": "info@solitaireexpress.com", "notes": "Compact, efficient operations."},
    {"name": "Hotel Madhuban", "pos_potential": "Medium", "phone": "+91 135 274 9990", "email": "info@hotelmadhuban.com", "notes": "Premium, likely uses high-end POS like Petpooja or Micros."},
    {"name": "Hotel Aketa", "pos_potential": "High", "phone": "+91 135 273 4302", "email": "info@hotelaketa.com", "notes": "Strong banquet/F&B focus."},
    {"name": "Hotel Shiva Residency", "pos_potential": "High", "phone": "+91 135 273 5901", "email": "info@shivaresidency.com", "notes": "Individual owner, tech-conscious."},
]

print("| Property Name | Contact Number | Email | POS Potential | Notes |")
print("| :--- | :--- | :--- | :--- | :--- |")
for t in targets:
    print(f"| {t['name']} | {t['phone']} | {t['email']} | {t['pos_potential']} | {t['notes']} |")
