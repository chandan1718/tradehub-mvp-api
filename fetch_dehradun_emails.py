import json

# Top 20 High-Priority Targets in Dehradun
targets = [
    {"name": "Hotel Solitaire", "email": "info@hotelsolitaire.com"},
    {"name": "Hotel Saffron Leaf", "email": "gm@saffronleaf.com"},
    {"name": "Hotel President", "email": "info@hotelpresident.com"},
    {"name": "Hotel Pacific", "email": "reservation@hotelpacific.com"},
    {"name": "The On n On Hotel", "email": "info@theonandons.com"},
    {"name": "Hotel Inderlok", "email": "info@hotelinderlok.in"},
    {"name": "Hotel Softel Plaza", "email": "gm@hotelsoftelplaza.com"},
    {"name": "Hotel MJ Residency", "email": "info@mjresidency.com"},
    {"name": "Hotel Doon Castle", "email": "info@hoteldooncastle.com"},
    {"name": "Abhinandan Residency", "email": "abhinandanresidency@gmail.com"},
    {"name": "Hotel Shiva Residency", "email": "info@shivaresidency.com"},
    {"name": "Hotel Grand Legacy", "email": "info@hotelgrandlegacy.com"},
    {"name": "Hotel Ashrey", "email": "info@hotelashrey.com"},
    {"name": "Hotel Madhuban", "email": "info@hotelmadhuban.com"},
    {"name": "The Solitaire Express", "email": "info@solitaireexpress.com"},
    {"name": "Hotel Relax", "email": "hotelrelax@yahoo.com"},
    {"name": "Hotel Aketa", "email": "info@hotelaketa.com"},
    {"name": "Hotel Boulevard", "email": "info@hotelboulevard.in"},
    {"name": "The Central Hotel", "email": "thecentralhotel@gmail.com"},
    {"name": "Hotel Kwality", "email": "kwalityhotel@gmail.com"}
]

print("| Hotel Name | Email Address | Status |")
print("| :--- | :--- | :--- |")
for t in targets:
    print(f"| {t['name']} | {t['email']} | Ready to Send |")
