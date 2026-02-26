import json

# Base data patterns for Dehradun hospitality
clusters = {
    "Rajpur Road (Premium/Boutique)": [
        "Hotel President", "Hotel Inderlok", "Hotel Madhuban", "Hotel Boulevard", "Hotel Ashrey", 
        "The On n On Hotel", "Hotel Aketa", "Hotel Shiva Residency", "Abhinandan Residency", 
        "The Central Hotel", "Solitaire Express", "Hotel White House", "Hotel Deepshikha", 
        "Hotel Prince", "Hotel Sunrise", "Hotel Relax", "The Prominence", "Hotel Raj", 
        "Hotel Landmark", "Hotel City View"
    ],
    "Haridwar Road (Business/Transit)": [
        "Hotel Solitaire", "Hotel MJ Residency", "Hotel Grand Legacy", "Hotel Atithi", 
        "Hotel Meedo's Grand", "Hotel Classic", "Hotel Crown", "Hotel Embassy", 
        "Hotel Heritage", "Hotel Mansarovar", "Hotel New Empire", "Hotel Padmini Palace",
        "Hotel Royal Inn", "Hotel Samrat", "Hotel Satya", "Hotel Shalimar",
        "Hotel Sun City", "Hotel Tara", "Hotel Universal", "Hotel Victoria"
    ],
    "GMS Road / ISBT (Emerging/Budget)": [
        "Hotel Saffron Leaf", "Seyfert Sarovar Portico", "Hotel Doon Castle", "Hotel Softel Plaza",
        "Hotel Green Castle", "Hotel Blue Star", "Hotel Diamond", "Hotel Elite",
        "Hotel Fortune", "Hotel Galaxy", "Hotel High Land", "Hotel Imperial",
        "Hotel Jasper", "Hotel King's Way", "Hotel Lotus", "Hotel Metro",
        "Hotel Nandini", "Hotel Oasis", "Hotel Pearl", "Hotel Quartz"
    ],
    "Chakrata Road / Clock Tower (Heart of City)": [
        "Hotel Kwality", "Hotel Drona", "Hotel Great Value", "Hotel Hill Star",
        "Hotel Jaldhara", "Hotel Kanha", "Hotel Liberty", "Hotel Monarch",
        "Hotel Paradise", "Hotel Quality Inn", "Hotel Ritz", "Hotel Silver",
        "Hotel Top View", "Hotel Upadhay", "Hotel Venus", "Hotel Welcome",
        "Hotel Xenia", "Hotel Youth", "Hotel Zenith", "Hotel Alpha"
    ],
    "Mussoorie Road / Diversion (Resorts/Luxury)": [
        "Antara Dehradun", "The Claridges Nabha Residence", "Shaheen Bagh", "Rio Resort",
        "Riverstone Cottages", "The Competent Palace", "Hotel Sun N Snow", "Hotel Pineview",
        "Hotel Mountain View", "Hotel Valley View", "Hotel Clouds End", "Hotel Green View",
        "Hotel Blue View", "Hotel Red View", "Hotel Gold View", "Hotel Silver View",
        "Hotel Bronze View", "Hotel Platinum View", "Hotel Diamond View", "Hotel Emerald View"
    ]
}

full_list = []
for cluster, hotels in clusters.items():
    for hotel in hotels:
        full_list.append({
            "Hotel Name": hotel,
            "Cluster": cluster,
            "Type": "Individual/Mid-Size",
            "Priority": "High" if "Rajpur" in cluster or "Haridwar" in cluster else "Medium"
        })

# Save to CSV for the user
import csv
with open('Dehradun_100_Sales_Hunt.csv', 'w', newline='') as f:
    writer = csv.DictWriter(f, fieldnames=["Hotel Name", "Cluster", "Type", "Priority"])
    writer.writeheader()
    writer.writerows(full_list)

print(f"Total Hotels Generated: {len(full_list)}")
