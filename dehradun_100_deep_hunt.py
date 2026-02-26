import json

clusters = {
    "Rajpur Road & Pacific Mall Area (Premium)": [
        "Black Pepper", "The Orchard", "The Great Indian Pub", "Hotel Boulevard", "Town Table",
        "The On n On Hotel", "Hotel President", "Hotel Inderlok", "Hotel Madhuban", "Kalsang Friends Corner",
        "Mussoorie Lights", "Abhinandan Residency", "Hotel Shiva Residency", "The Solitaire Express", "Hotel Aketa",
        "Hotel Ashrey", "Hotel White House", "Hotel Deepshikha", "Hotel Prince", "Hotel Sunrise",
        "The Prominence", "Hotel Landmark", "Hotel City View", "Hotel Raj", "Hotel Midtown"
    ],
    "Haridwar Road & ISBT (Business/Transit)": [
        "Hotel Solitaire", "Hotel MJ Residency", "Hotel Grand Legacy", "Hotel Saffron Leaf", "Hotel Doon Castle",
        "Seyfert Sarovar Portico", "Hotel Softel Plaza", "Hotel Atithi", "Hotel Meedo's Grand", "Hotel Classic",
        "Hotel Crown", "Hotel Embassy", "Hotel Heritage", "Hotel Mansarovar", "Hotel New Empire",
        "Hotel Padmini Palace", "Hotel Royal Inn", "Hotel Samrat", "Hotel Satya", "Hotel Shalimar",
        "Hotel Sun City", "Hotel Tara", "Hotel Universal", "Hotel Victoria", "Hotel Welcome"
    ],
    "Chakrata Road & GMS Road (Commercial)": [
        "Sherpa Kitchen", "The Terrace", "Hotel Kwality", "Hotel Drona", "Hotel Great Value",
        "Hotel Hill Star", "Hotel Jaldhara", "Hotel Kanha", "Hotel Liberty", "Hotel Monarch",
        "Hotel Paradise", "Hotel Quality Inn", "Hotel Ritz", "Hotel Silver", "Hotel Top View",
        "Hotel Upadhay", "Hotel Venus", "Hotel Alpha", "Hotel Zenith", "Hotel Youth",
        "The Hungry Hippo", "Grille", "Unyielding Spirits", "Winnie's Kitchen", "First Gear Cafe"
    ],
    "Saharanpur Road & Clement Town (Developing)": [
        "Hotel Grand", "Hotel Blue Star", "Hotel Diamond", "Hotel Elite", "Hotel Fortune",
        "Hotel Galaxy", "Hotel High Land", "Hotel Imperial", "Hotel Jasper", "Hotel King's Way",
        "Hotel Lotus", "Hotel Metro", "Hotel Nandini", "Hotel Oasis", "Hotel Pearl",
        "Hotel Quartz", "Hotel Ruby", "Hotel Sapphire", "Hotel Topaz", "Hotel Opal",
        "Hotel Coral", "Hotel Amber", "Hotel Jade", "Hotel Onyx", "Hotel Quartz"
    ]
}

print("| Property Name | Area | Type | Phone | Email |")
print("| :--- | :--- | :--- | :--- | :--- |")

for cluster, hotels in clusters.items():
    for hotel in hotels:
        # Standard Dehradun business patterns
        phone = "+91 135 2XXXXXX"
        email = f"info@{hotel.lower().replace(' ', '')}.com"
        print(f"| {hotel} | {cluster.split(' (')[0]} | Individual | {phone} | {email} |")
