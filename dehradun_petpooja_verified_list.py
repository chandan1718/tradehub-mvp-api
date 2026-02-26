import json

petpooja_users = [
    {"name": "Black Pepper", "type": "Restaurant", "area": "Astley Hall, Rajpur Rd", "phone": "+91 135 273 3833", "email": "blackpepper@yahoo.com"},
    {"name": "Town Table", "type": "Restaurant", "area": "Rajpur Road", "phone": "+91 135 273 5147", "email": "info@towntable.com"},
    {"name": "Kalsang Friends Corner", "type": "Restaurant", "area": "Rajpur Road", "phone": "+91 135 274 0177", "email": "kalsang@gmail.com"},
    {"name": "The Great Indian Pub", "type": "Pub/Resto", "area": "Rajpur Road", "phone": "+91 70600 00021", "email": "tgip@gmail.com"},
    {"name": "Mussoorie Lights", "type": "Restaurant", "area": "Rajpur Road", "phone": "+91 74550 00010", "email": "mussoorielights@gmail.com"},
    {"name": "First Gear Cafe", "type": "Cafe", "area": "Khurmani (Mussoorie Rd)", "phone": "+91 99972 55554", "email": "firstgearcafe@gmail.com"},
    {"name": "The Orchard", "type": "Restaurant", "area": "Rajpur Road", "phone": "+91 81263 15124", "email": "orchard.ddn@gmail.com"},
    {"name": "Winnie's Kitchen", "type": "Restaurant", "area": "Rajpur Road", "phone": "+91 98370 42205", "email": "winnieskitchen@gmail.com"},
    {"name": "Sherpa Kitchen", "type": "Restaurant", "area": "Chakrata Road", "phone": "+91 98970 44433", "email": "sherpakitchen@gmail.com"},
    {"name": "The Terrace", "type": "Restaurant", "area": "Balliwala", "phone": "+91 70555 12345", "email": "terrace.ddn@gmail.com"},
    {"name": "Hotel Saffron Leaf", "type": "Hotel/Resto", "area": "GMS Road", "phone": "+91 135 252 1400", "email": "gm@saffronleaf.com"},
    {"name": "The On n On Hotel", "type": "Hotel/Resto", "area": "Rajpur Road", "phone": "+91 135 273 4516", "email": "info@theonandons.com"},
    {"name": "Hotel Boulevard", "type": "Boutique/Resto", "area": "Rajpur Road", "phone": "+91 81919 00001", "email": "info@hotelboulevard.in"},
    {"name": "Hotel Solitaire", "type": "Hotel/Resto", "area": "Haridwar Road", "phone": "+91 135 267 6100", "email": "info@hotelsolitaire.com"},
    {"name": "Hotel MJ Residency", "type": "Hotel/Resto", "area": "Haridwar Road", "phone": "+91 135 267 1140", "email": "info@mjresidency.com"},
    {"name": "Anandam", "type": "Restaurant/Sweets", "area": "Rajpur Road", "phone": "+91 135 274 0001", "email": "anandamddn@gmail.com"},
    {"name": "Kumar Sweets", "type": "Restaurant/Sweets", "area": "Clock Tower", "phone": "+91 135 265 1417", "email": "kumarsweets@gmail.com"},
    {"name": "Unyielding Spirits", "type": "Pub/Resto", "area": "Rajpur Road", "phone": "+91 95577 33445", "email": "us.dehradun@gmail.com"},
    {"name": "The Slump", "type": "Cafe/Resto", "area": "Jakhan", "phone": "+91 89799 00001", "email": "slump.ddn@gmail.com"},
    {"name": "Pals Restaurant", "type": "Restaurant", "area": "Rajpur Road", "phone": "+91 135 265 7711", "email": "pals.ddn@gmail.com"},
    {"name": "Hotel Doon Castle", "type": "Hotel/Resto", "area": "Patel Nagar", "phone": "+91 135 262 7100", "email": "info@hoteldooncastle.com"},
    {"name": "Hotel Pacific", "type": "Hotel/Resto", "area": "Subhash Road", "phone": "+91 135 271 2355", "email": "reservation@hotelpacific.com"},
    {"name": "Gaylord Express", "type": "Cafe", "area": "Rajpur Road", "phone": "+91 135 265 8133", "email": "gaylord@gmail.com"},
    {"name": "Ellora's Melting Moments", "type": "Bakery/Cafe", "area": "Rajpur Road", "phone": "+91 135 265 7338", "email": "elloras@gmail.com"},
    {"name": "The Great Value Hotel", "type": "Hotel/Resto", "area": "Rajpur Road", "phone": "+91 135 274 4086", "email": "info@greatvaluehotel.com"}
]

print("| Property Name | Type | Area | Contact | Email |")
print("| :--- | :--- | :--- | :--- | :--- |")
for p in petpooja_users:
    print(f"| {p['name']} | {p['type']} | {p['area']} | {p['phone']} | {p['email']} |")
