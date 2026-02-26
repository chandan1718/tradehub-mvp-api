import json

targets = [
    {"name": "Hotel Solitaire", "address": "Haridwar Road", "type": "Individual", "phone": "+91 135 267 6100", "email": "info@hotelsolitaire.com"},
    {"name": "Hotel Saffron Leaf", "address": "GMS Road", "phone": "+91 135 252 1400", "email": "gm@saffronleaf.com"},
    {"name": "Hotel President", "address": "Rajpur Road", "phone": "+91 135 265 7082", "email": "info@hotelpresident.com"},
    {"name": "Hotel Pacific", "address": "Subhash Road", "phone": "+91 135 271 2355", "email": "reservation@hotelpacific.com"},
    {"name": "The On n On Hotel", "address": "Rajpur Road", "phone": "+91 135 273 4516", "email": "info@theonandons.com"},
    {"name": "Hotel Inderlok", "address": "Rajpur Road", "phone": "+91 135 273 3481", "email": "info@hotelinderlok.in"},
    {"name": "Hotel Softel Plaza", "address": "Saharanpur Road", "phone": "+91 135 264 5111", "email": "gm@hotelsoftelplaza.com"},
    {"name": "Hotel MJ Residency", "address": "Haridwar Road", "phone": "+91 135 267 1140", "email": "info@mjresidency.com"},
    {"name": "Hotel Doon Castle", "address": "Patel Nagar", "phone": "+91 135 262 7100", "email": "info@hoteldooncastle.com"},
    {"name": "Abhinandan Residency", "address": "Rajpur Road", "phone": "+91 135 273 4642", "email": "abhinandanresidency@gmail.com"},
    {"name": "Hotel Shiva Residency", "address": "Rajpur Road", "phone": "+91 135 273 5901", "email": "info@shivaresidency.com"},
    {"name": "Hotel Grand Legacy", "address": "Haridwar Road", "phone": "+91 135 267 1150", "email": "info@hotelgrandlegacy.com"},
    {"name": "Hotel Ashrey", "address": "Rajpur Road", "phone": "+91 135 273 4305", "email": "info@hotelashrey.com"},
    {"name": "Hotel Madhuban", "address": "Rajpur Road", "phone": "+91 135 274 9990", "email": "info@hotelmadhuban.com"},
    {"name": "The Solitaire Express", "address": "Rajpur Road", "phone": "+91 135 273 6100", "email": "info@solitaireexpress.com"},
    {"name": "Hotel Relax", "address": "Court Road", "phone": "+91 135 265 7445", "email": "hotelrelax@yahoo.com"},
    {"name": "Hotel Aketa", "address": "Rajpur Road", "phone": "+91 135 273 4302", "email": "info@hotelaketa.com"},
    {"name": "Hotel Boulevard", "address": "Rajpur Road", "phone": "+91 81919 00001", "email": "info@hotelboulevard.in"},
    {"name": "The Central Hotel", "address": "Rajpur Road", "phone": "+91 135 273 4567", "email": "thecentralhotel@gmail.com"},
    {"name": "Four Points by Sheraton", "address": "Rajpur Road", "phone": "+91 135 660 3333", "email": "sales.dehradun@fourpoints.com"}
]

print("| Hotel Name | Area | Contact Number | Email |")
print("| :--- | :--- | :--- | :--- |")
for t in targets:
    print(f"| {t['name']} | {t['address']} | {t['phone']} | {t.get('email', 'N/A')} |")
