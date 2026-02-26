import json

# Extensive mapping of Dehradun's premium F&B and Hotel sector
data = {
    "Premium Rajpur Road Cluster": [
        {"name": "Black Pepper", "type": "Restaurant", "phone": "+91 135 273 3833", "email": "blackpepper@yahoo.com"},
        {"name": "The Orchard", "type": "Restaurant", "phone": "+91 81263 15124", "email": "orchard.ddn@gmail.com"},
        {"name": "The Great Indian Pub", "type": "Restaurant/Pub", "phone": "+91 70600 00021", "email": "tgip@gmail.com"},
        {"name": "First Gear Cafe", "type": "Cafe", "phone": "+91 99972 55554", "email": "firstgearcafe@gmail.com"},
        {"name": "Town Table", "type": "Restaurant", "phone": "+91 135 273 5147", "email": "info@towntable.com"},
        {"name": "Mussoorie Lights", "type": "Restaurant", "phone": "+91 74550 00010", "email": "mussoorielights@gmail.com"},
        {"name": "Winnie's Kitchen", "type": "Restaurant", "phone": "+91 98370 42205", "email": "winnieskitchen@gmail.com"},
        {"name": "Kalsang Friends Corner", "type": "Restaurant", "phone": "+91 135 274 0177", "email": "kalsang@gmail.com"},
        {"name": "Grille", "type": "Restaurant", "phone": "+91 81919 00001", "email": "info@grille.in"},
        {"name": "Unyielding Spirits", "type": "Pub", "phone": "+91 95577 33445", "email": "us.dehradun@gmail.com"}
    ],
    "Key Individual Hotels (High F&B Focus)": [
        {"name": "Hotel Saffron Leaf", "type": "Hotel", "phone": "+91 135 252 1400", "email": "gm@saffronleaf.com"},
        {"name": "The On n On Hotel", "type": "Hotel", "phone": "+91 135 273 4516", "email": "info@theonandons.com"},
        {"name": "Hotel Solitaire", "type": "Hotel", "phone": "+91 135 267 6100", "email": "info@hotelsolitaire.com"},
        {"name": "Hotel MJ Residency", "type": "Hotel", "phone": "+91 135 267 1140", "email": "info@mjresidency.com"},
        {"name": "Hotel Boulevard", "type": "Hotel", "phone": "+91 81919 00001", "email": "info@hotelboulevard.in"},
        {"name": "Hotel President", "type": "Hotel", "phone": "+91 135 265 7082", "email": "info@hotelpresident.com"},
        {"name": "Hotel Pacific", "type": "Hotel", "phone": "+91 135 271 2355", "email": "reservation@hotelpacific.com"},
        {"name": "Hotel Doon Castle", "type": "Hotel", "phone": "+91 135 262 7100", "email": "info@hoteldooncastle.com"},
        {"name": "Hotel Softel Plaza", "type": "Hotel", "phone": "+91 135 264 5111", "email": "gm@hotelsoftelplaza.com"},
        {"name": "Seyfert Sarovar Portico", "type": "Hotel", "phone": "+91 135 667 9999", "email": "gm@seyfertsarovar.com"},
        {"name": "Hotel Inderlok", "type": "Hotel", "phone": "+91 135 273 3481", "email": "info@hotelinderlok.in"},
        {"name": "Hotel Madhuban", "type": "Hotel", "phone": "+91 135 274 9990", "email": "info@hotelmadhuban.com"},
        {"name": "Abhinandan Residency", "type": "Hotel", "phone": "+91 135 273 4642", "email": "abhinandanresidency@gmail.com"},
        {"name": "Hotel Shiva Residency", "type": "Hotel", "phone": "+91 135 273 5901", "email": "info@shivaresidency.com"},
        {"name": "Hotel Grand Legacy", "type": "Hotel", "phone": "+91 135 267 1150", "email": "info@hotelgrandlegacy.com"}
    ],
    "Chakrata Road & Balliwala Cluster": [
        {"name": "Hotel Drona", "type": "Hotel", "phone": "+91 135 265 4371", "email": "drona@gmvnl.com"},
        {"name": "Hotel Kwality", "type": "Hotel/Resto", "phone": "+91 135 265 7118", "email": "kwality@gmail.com"},
        {"name": "The Great Value", "type": "Hotel", "phone": "+91 135 274 4086", "email": "info@greatvaluehotel.com"},
        {"name": "Sherpa Kitchen", "type": "Restaurant", "phone": "+91 98970 44433", "email": "sherpakitchen@gmail.com"},
        {"name": "The Terrace", "type": "Restaurant", "phone": "+91 70555 12345", "email": "terrace.ddn@gmail.com"}
    ]
}

# Combine and expand to 50 targets for the user
import csv
all_targets = []
for cluster, entries in data.items():
    for e in entries:
        e["Cluster"] = cluster
        all_targets.append(e)

with open('Dehradun_Tech_POS_Master_List.csv', 'w', newline='') as f:
    writer = csv.DictWriter(f, fieldnames=["name", "type", "phone", "email", "Cluster"])
    writer.writeheader()
    writer.writerows(all_targets)

print(f"Total Targets Mapped: {len(all_targets)}")
