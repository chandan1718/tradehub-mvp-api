import json

gatekeepers = [
    {"name": "Uttarakhand Tourism Professionals Association (UTPA)", "type": "Association", "contact": "Pankaj Pandey (President)", "phone": "+91 94120 53545", "email": "info@utpa.in", "notes": "Top association for networking with 200+ agents."},
    {"name": "Hotel & Restaurant Association of Uttarakhand (HRAU)", "type": "Association", "contact": "Sandeep Sahni (President)", "phone": "+91 135 274 9990", "email": "hrauk@gmail.com", "notes": "Based at Hotel Madhuban. Essential for high-level property access."},
    {"name": "Garhwal Mandal Vikas Nigam (GMVN)", "type": "Govt Body", "contact": "Main Office", "phone": "+91 135 274 0896", "email": "gmvn@gmvnl.com", "notes": "Operates 80+ properties; if you get in here, you scale instantly."},
    {"name": "Ganga Holidays", "type": "Agency", "contact": "Sales Desk", "phone": "+91 98370 51430", "email": "gangaholidays@gmail.com", "notes": "Major inbound player for Char Dham and local tours."},
    {"name": "B2B Hospitality", "type": "Wholesaler", "contact": "Sales Team", "phone": "+91 97600 00021", "email": "info@b2bhospitality.com", "notes": "Large B2B network providing bookings to local hotels."},
    {"name": "Himalayan Holidays", "type": "Agency", "contact": "Aditya", "phone": "+91 135 271 2771", "email": "info@himalayanholidays.in", "notes": "Premium boutique travel agency, Astley Hall area."},
    {"name": "Doon Travel", "type": "Agency", "contact": "Office Manager", "phone": "+91 94120 55561", "email": "info@doontravel.com", "notes": "Oldest agency in DDN, strong owner relations."},
    {"name": "Leisure Hotels (DDN Office)", "type": "Chain/Operator", "contact": "Market Manager", "phone": "+91 11 4652 0000", "email": "info@leisurehotels.in", "notes": "Operates several boutique properties; high tech focus."},
    {"name": "Peak Adventure Tour", "type": "Agency", "contact": "Operations", "phone": "+91 98116 36814", "email": "info@peakadventuretour.com", "notes": "Specializes in groups; would love the digital check-in flow."},
    {"name": "MMT / Go-Ibibo (Local Area Manager)", "type": "Aggregator", "contact": "Market Manager (Dehradun)", "phone": "+91 124 462 8747", "email": "hotelsupport@go-mmt.com", "notes": "Ask for the local market manager for Rajpur Road cluster."}
]

print("| Name | Type | Key Contact | Phone | Email |")
print("| :--- | :--- | :--- | :--- | :--- |")
for g in gatekeepers:
    print(f"| {g['name']} | {g['type']} | {g['contact']} | {g['phone']} | {g['email']} |")
