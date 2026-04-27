export interface Casino {
  name: string
  city: string
  state: string
  established?: number
  type: "Commercial" | "Tribal" | "Riverboat" | "Racetrack"
}

export const casinosByState: Record<string, Casino[]> = {
  Alabama: [
    { name: "Wind Creek Atmore", city: "Atmore", state: "Alabama", established: 2009, type: "Tribal" },
    { name: "Wind Creek Wetumpka", city: "Wetumpka", state: "Alabama", established: 2009, type: "Tribal" },
    { name: "Victoryland", city: "Shorter", state: "Alabama", type: "Commercial" },
  ],
  Alaska: [{ name: "Pull-Tabs Only", city: "Various", state: "Alaska", type: "Commercial" }],
  Arizona: [
    { name: "Talking Stick Resort", city: "Scottsdale", state: "Arizona", established: 2010, type: "Tribal" },
    { name: "Casino Arizona", city: "Scottsdale", state: "Arizona", established: 1998, type: "Tribal" },
    { name: "Wild Horse Pass Hotel & Casino", city: "Chandler", state: "Arizona", established: 2002, type: "Tribal" },
    { name: "Gila River Casino", city: "Laveen", state: "Arizona", type: "Tribal" },
    { name: "Desert Diamond Casino", city: "Tucson", state: "Arizona", type: "Tribal" },
    { name: "Casino Del Sol", city: "Tucson", state: "Arizona", established: 2001, type: "Tribal" },
    { name: "Harrah's Ak-Chin Casino", city: "Maricopa", state: "Arizona", established: 1994, type: "Tribal" },
  ],
  Arkansas: [
    {
      name: "Oaklawn Racing Casino Resort",
      city: "Hot Springs",
      state: "Arkansas",
      established: 1904,
      type: "Racetrack",
    },
    { name: "Southland Casino Racing", city: "West Memphis", state: "Arkansas", type: "Racetrack" },
    { name: "Saracen Casino Resort", city: "Pine Bluff", state: "Arkansas", established: 2020, type: "Commercial" },
    { name: "Cherokee Casino West Siloam Springs", city: "West Siloam Springs", state: "Arkansas", type: "Tribal" },
  ],
  California: [
    { name: "Commerce Casino", city: "Commerce", state: "California", established: 1983, type: "Commercial" },
    {
      name: "The Bicycle Hotel & Casino",
      city: "Bell Gardens",
      state: "California",
      established: 1984,
      type: "Commercial",
    },
    { name: "Hollywood Park Casino", city: "Inglewood", state: "California", established: 1994, type: "Commercial" },
    { name: "Hustler Casino", city: "Gardena", state: "California", established: 2000, type: "Commercial" },
    { name: "Pechanga Resort Casino", city: "Temecula", state: "California", established: 2002, type: "Tribal" },
    { name: "San Manuel Casino", city: "Highland", state: "California", established: 1986, type: "Tribal" },
    { name: "Morongo Casino Resort", city: "Cabazon", state: "California", established: 2004, type: "Tribal" },
    { name: "Chumash Casino Resort", city: "Santa Ynez", state: "California", established: 2003, type: "Tribal" },
    { name: "Thunder Valley Casino Resort", city: "Lincoln", state: "California", established: 2003, type: "Tribal" },
    { name: "Cache Creek Casino Resort", city: "Brooks", state: "California", established: 1985, type: "Tribal" },
  ],
  Colorado: [
    {
      name: "Ameristar Casino Resort Spa Black Hawk",
      city: "Black Hawk",
      state: "Colorado",
      established: 1999,
      type: "Commercial",
    },
    { name: "Golden Gates Casino", city: "Black Hawk", state: "Colorado", established: 1991, type: "Commercial" },
    { name: "The Lodge Casino", city: "Black Hawk", state: "Colorado", established: 1991, type: "Commercial" },
    { name: "Monarch Casino Black Hawk", city: "Black Hawk", state: "Colorado", established: 1992, type: "Commercial" },
    { name: "Bronco Billy's Casino", city: "Cripple Creek", state: "Colorado", established: 1991, type: "Commercial" },
    {
      name: "Double Eagle Hotel & Casino",
      city: "Cripple Creek",
      state: "Colorado",
      established: 1991,
      type: "Commercial",
    },
    { name: "Sky Ute Casino Resort", city: "Ignacio", state: "Colorado", established: 1993, type: "Tribal" },
  ],
  Connecticut: [
    { name: "Foxwoods Resort Casino", city: "Mashantucket", state: "Connecticut", established: 1992, type: "Tribal" },
    { name: "Mohegan Sun", city: "Uncasville", state: "Connecticut", established: 1996, type: "Tribal" },
  ],
  Delaware: [
    {
      name: "Delaware Park Racetrack & Slots",
      city: "Stanton",
      state: "Delaware",
      established: 1937,
      type: "Racetrack",
    },
    { name: "Dover Downs Hotel & Casino", city: "Dover", state: "Delaware", established: 1969, type: "Racetrack" },
    {
      name: "Harrington Raceway & Casino",
      city: "Harrington",
      state: "Delaware",
      established: 1946,
      type: "Racetrack",
    },
  ],
  Florida: [
    {
      name: "Seminole Hard Rock Hotel & Casino Tampa",
      city: "Tampa",
      state: "Florida",
      established: 2004,
      type: "Tribal",
    },
    {
      name: "Seminole Hard Rock Hotel & Casino Hollywood",
      city: "Hollywood",
      state: "Florida",
      established: 2004,
      type: "Tribal",
    },
    {
      name: "Seminole Casino Coconut Creek",
      city: "Coconut Creek",
      state: "Florida",
      established: 2007,
      type: "Tribal",
    },
    { name: "Miccosukee Resort & Gaming", city: "Miami", state: "Florida", established: 1999, type: "Tribal" },
    {
      name: "Gulfstream Park Racing & Casino",
      city: "Hallandale Beach",
      state: "Florida",
      established: 1939,
      type: "Racetrack",
    },
    { name: "Tampa Bay Downs", city: "Oldsmar", state: "Florida", established: 1926, type: "Racetrack" },
  ],
  Georgia: [{ name: "No Commercial Casinos", city: "N/A", state: "Georgia", type: "Commercial" }],
  Hawaii: [{ name: "No Casinos", city: "N/A", state: "Hawaii", type: "Commercial" }],
  Idaho: [
    { name: "Shoshone-Bannock Casino Hotel", city: "Fort Hall", state: "Idaho", established: 1996, type: "Tribal" },
    { name: "Clearwater River Casino", city: "Lewiston", state: "Idaho", established: 1995, type: "Tribal" },
    { name: "Coeur d'Alene Casino Resort Hotel", city: "Worley", state: "Idaho", established: 1993, type: "Tribal" },
  ],
  Illinois: [
    {
      name: "Rivers Casino Des Plaines",
      city: "Des Plaines",
      state: "Illinois",
      established: 2011,
      type: "Commercial",
    },
    { name: "Harrah's Joliet Casino", city: "Joliet", state: "Illinois", established: 1993, type: "Riverboat" },
    { name: "Hollywood Casino Aurora", city: "Aurora", state: "Illinois", established: 1993, type: "Riverboat" },
    { name: "Grand Victoria Casino", city: "Elgin", state: "Illinois", established: 1994, type: "Riverboat" },
    { name: "Par-A-Dice Hotel Casino", city: "East Peoria", state: "Illinois", established: 1991, type: "Riverboat" },
    { name: "Casino Queen", city: "East St. Louis", state: "Illinois", established: 1993, type: "Riverboat" },
  ],
  Indiana: [
    { name: "Horseshoe Hammond", city: "Hammond", state: "Indiana", established: 2008, type: "Riverboat" },
    {
      name: "Ameristar Casino East Chicago",
      city: "East Chicago",
      state: "Indiana",
      established: 2009,
      type: "Riverboat",
    },
    {
      name: "Blue Chip Casino Hotel Spa",
      city: "Michigan City",
      state: "Indiana",
      established: 1997,
      type: "Riverboat",
    },
    { name: "Four Winds New Buffalo", city: "New Buffalo", state: "Indiana", established: 2007, type: "Tribal" },
    {
      name: "Hollywood Casino Lawrenceburg",
      city: "Lawrenceburg",
      state: "Indiana",
      established: 1996,
      type: "Riverboat",
    },
    { name: "Horseshoe Southern Indiana", city: "Elizabeth", state: "Indiana", established: 1998, type: "Riverboat" },
  ],
  Iowa: [
    {
      name: "Prairie Meadows Racetrack and Casino",
      city: "Altoona",
      state: "Iowa",
      established: 1989,
      type: "Racetrack",
    },
    { name: "Horseshoe Council Bluffs", city: "Council Bluffs", state: "Iowa", established: 1996, type: "Riverboat" },
    {
      name: "Ameristar Casino Council Bluffs",
      city: "Council Bluffs",
      state: "Iowa",
      established: 2007,
      type: "Riverboat",
    },
    { name: "Diamond Jo Casino Dubuque", city: "Dubuque", state: "Iowa", established: 1994, type: "Riverboat" },
    { name: "Riverside Casino & Golf Resort", city: "Riverside", state: "Iowa", established: 2006, type: "Commercial" },
    { name: "Meskwaki Bingo Casino Hotel", city: "Tama", state: "Iowa", established: 1992, type: "Tribal" },
  ],
  Kansas: [
    { name: "Kansas Star Casino", city: "Mulvane", state: "Kansas", established: 2011, type: "Commercial" },
    {
      name: "Hollywood Casino at Kansas Speedway",
      city: "Kansas City",
      state: "Kansas",
      established: 2012,
      type: "Commercial",
    },
    { name: "Boot Hill Casino & Resort", city: "Dodge City", state: "Kansas", established: 2009, type: "Commercial" },
    { name: "Prairie Band Casino & Resort", city: "Mayetta", state: "Kansas", established: 1998, type: "Tribal" },
  ],
  Kentucky: [
    { name: "Kentucky Downs", city: "Franklin", state: "Kentucky", established: 1990, type: "Racetrack" },
    { name: "Turfway Park", city: "Florence", state: "Kentucky", established: 1986, type: "Racetrack" },
    { name: "Ellis Park Racing", city: "Henderson", state: "Kentucky", established: 1922, type: "Racetrack" },
    { name: "Churchill Downs", city: "Louisville", state: "Kentucky", established: 1875, type: "Racetrack" },
  ],
  Louisiana: [
    { name: "Harrah's New Orleans", city: "New Orleans", state: "Louisiana", established: 1999, type: "Commercial" },
    { name: "Treasure Chest Casino", city: "Kenner", state: "Louisiana", established: 1994, type: "Riverboat" },
    { name: "Boomtown Casino New Orleans", city: "Harvey", state: "Louisiana", established: 1994, type: "Riverboat" },
    {
      name: "L'Auberge Casino Resort Lake Charles",
      city: "Lake Charles",
      state: "Louisiana",
      established: 2005,
      type: "Commercial",
    },
    {
      name: "Golden Nugget Lake Charles",
      city: "Lake Charles",
      state: "Louisiana",
      established: 2014,
      type: "Commercial",
    },
    { name: "Paragon Casino Resort", city: "Marksville", state: "Louisiana", established: 1994, type: "Tribal" },
  ],
  Maine: [
    { name: "Hollywood Casino Bangor", city: "Bangor", state: "Maine", established: 2012, type: "Commercial" },
    { name: "Oxford Casino", city: "Oxford", state: "Maine", established: 2012, type: "Commercial" },
  ],
  Maryland: [
    {
      name: "Live! Casino & Hotel Maryland",
      city: "Hanover",
      state: "Maryland",
      established: 2012,
      type: "Commercial",
    },
    { name: "MGM National Harbor", city: "Oxon Hill", state: "Maryland", established: 2016, type: "Commercial" },
    { name: "Horseshoe Baltimore", city: "Baltimore", state: "Maryland", established: 2014, type: "Commercial" },
    {
      name: "Hollywood Casino Perryville",
      city: "Perryville",
      state: "Maryland",
      established: 2010,
      type: "Commercial",
    },
    { name: "Rocky Gap Casino Resort", city: "Flintstone", state: "Maryland", established: 2013, type: "Commercial" },
    { name: "Ocean Downs Casino", city: "Berlin", state: "Maryland", established: 2010, type: "Racetrack" },
  ],
  Massachusetts: [
    { name: "MGM Springfield", city: "Springfield", state: "Massachusetts", established: 2018, type: "Commercial" },
    { name: "Encore Boston Harbor", city: "Everett", state: "Massachusetts", established: 2019, type: "Commercial" },
    {
      name: "Plainridge Park Casino",
      city: "Plainville",
      state: "Massachusetts",
      established: 2015,
      type: "Racetrack",
    },
  ],
  Michigan: [
    { name: "MGM Grand Detroit", city: "Detroit", state: "Michigan", established: 1999, type: "Commercial" },
    { name: "MotorCity Casino Hotel", city: "Detroit", state: "Michigan", established: 1999, type: "Commercial" },
    { name: "Greektown Casino-Hotel", city: "Detroit", state: "Michigan", established: 2000, type: "Commercial" },
    {
      name: "Soaring Eagle Casino & Resort",
      city: "Mount Pleasant",
      state: "Michigan",
      established: 1998,
      type: "Tribal",
    },
    { name: "Gun Lake Casino", city: "Wayland", state: "Michigan", established: 2011, type: "Tribal" },
    { name: "Four Winds Hartford", city: "Hartford", state: "Michigan", established: 2011, type: "Tribal" },
  ],
  Minnesota: [
    { name: "Mystic Lake Casino Hotel", city: "Prior Lake", state: "Minnesota", established: 1992, type: "Tribal" },
    { name: "Treasure Island Resort & Casino", city: "Welch", state: "Minnesota", established: 1984, type: "Tribal" },
    { name: "Grand Casino Mille Lacs", city: "Onamia", state: "Minnesota", established: 1991, type: "Tribal" },
    { name: "Black Bear Casino Resort", city: "Carlton", state: "Minnesota", established: 2008, type: "Tribal" },
    { name: "Northern Lights Casino", city: "Walker", state: "Minnesota", established: 1991, type: "Tribal" },
  ],
  Mississippi: [
    { name: "Beau Rivage", city: "Biloxi", state: "Mississippi", established: 1999, type: "Commercial" },
    {
      name: "Hard Rock Hotel & Casino Biloxi",
      city: "Biloxi",
      state: "Mississippi",
      established: 2007,
      type: "Commercial",
    },
    { name: "IP Casino Resort Spa", city: "Biloxi", state: "Mississippi", established: 1997, type: "Commercial" },
    { name: "Golden Nugget Biloxi", city: "Biloxi", state: "Mississippi", established: 2012, type: "Commercial" },
    { name: "Horseshoe Tunica", city: "Robinsonville", state: "Mississippi", established: 1994, type: "Commercial" },
    {
      name: "Gold Strike Casino Resort",
      city: "Robinsonville",
      state: "Mississippi",
      established: 1994,
      type: "Commercial",
    },
  ],
  Missouri: [
    {
      name: "Ameristar Casino Resort Spa St. Charles",
      city: "St. Charles",
      state: "Missouri",
      established: 1994,
      type: "Riverboat",
    },
    {
      name: "Hollywood Casino St. Louis",
      city: "Maryland Heights",
      state: "Missouri",
      established: 1994,
      type: "Riverboat",
    },
    { name: "River City Casino", city: "St. Louis", state: "Missouri", established: 2010, type: "Commercial" },
    {
      name: "Ameristar Casino Kansas City",
      city: "Kansas City",
      state: "Missouri",
      established: 1997,
      type: "Riverboat",
    },
    {
      name: "Harrah's North Kansas City",
      city: "North Kansas City",
      state: "Missouri",
      established: 1994,
      type: "Riverboat",
    },
  ],
  Montana: [
    { name: "Little Creek Casino Resort", city: "Shelton", state: "Montana", established: 1995, type: "Tribal" },
    { name: "Glacier Peaks Casino", city: "Browning", state: "Montana", established: 1996, type: "Tribal" },
    { name: "Fort Belknap Casino", city: "Harlem", state: "Montana", established: 1993, type: "Tribal" },
  ],
  Nebraska: [
    { name: "WinnaVegas Casino Resort", city: "Sloan", state: "Nebraska", established: 1992, type: "Tribal" },
    { name: "Ohiya Casino & Resort", city: "Niobrara", state: "Nebraska", established: 2013, type: "Tribal" },
  ],
  Nevada: [
    { name: "Bellagio", city: "Las Vegas", state: "Nevada", established: 1998, type: "Commercial" },
    { name: "MGM Grand Las Vegas", city: "Las Vegas", state: "Nevada", established: 1993, type: "Commercial" },
    { name: "Caesars Palace", city: "Las Vegas", state: "Nevada", established: 1966, type: "Commercial" },
    { name: "The Venetian Las Vegas", city: "Las Vegas", state: "Nevada", established: 1999, type: "Commercial" },
    { name: "Wynn Las Vegas", city: "Las Vegas", state: "Nevada", established: 2005, type: "Commercial" },
    { name: "Encore at Wynn Las Vegas", city: "Las Vegas", state: "Nevada", established: 2008, type: "Commercial" },
    { name: "The Mirage", city: "Las Vegas", state: "Nevada", established: 1989, type: "Commercial" },
    { name: "Mandalay Bay", city: "Las Vegas", state: "Nevada", established: 1999, type: "Commercial" },
    { name: "Luxor Las Vegas", city: "Las Vegas", state: "Nevada", established: 1993, type: "Commercial" },
    { name: "Paris Las Vegas", city: "Las Vegas", state: "Nevada", established: 1999, type: "Commercial" },
    { name: "Flamingo Las Vegas", city: "Las Vegas", state: "Nevada", established: 1946, type: "Commercial" },
    { name: "Harrah's Las Vegas", city: "Las Vegas", state: "Nevada", established: 1973, type: "Commercial" },
    { name: "Atlantis Casino Resort Spa", city: "Reno", state: "Nevada", established: 1972, type: "Commercial" },
    { name: "Peppermill Resort Spa Casino", city: "Reno", state: "Nevada", established: 1971, type: "Commercial" },
    { name: "Grand Sierra Resort", city: "Reno", state: "Nevada", established: 1978, type: "Commercial" },
  ],
  "New Hampshire": [{ name: "No Commercial Casinos", city: "N/A", state: "New Hampshire", type: "Commercial" }],
  "New Jersey": [
    {
      name: "Borgata Hotel Casino & Spa",
      city: "Atlantic City",
      state: "New Jersey",
      established: 2003,
      type: "Commercial",
    },
    {
      name: "Caesars Atlantic City",
      city: "Atlantic City",
      state: "New Jersey",
      established: 1979,
      type: "Commercial",
    },
    {
      name: "Hard Rock Hotel & Casino Atlantic City",
      city: "Atlantic City",
      state: "New Jersey",
      established: 2018,
      type: "Commercial",
    },
    { name: "Ocean Casino Resort", city: "Atlantic City", state: "New Jersey", established: 2018, type: "Commercial" },
    {
      name: "Tropicana Atlantic City",
      city: "Atlantic City",
      state: "New Jersey",
      established: 1981,
      type: "Commercial",
    },
    {
      name: "Harrah's Resort Atlantic City",
      city: "Atlantic City",
      state: "New Jersey",
      established: 1980,
      type: "Commercial",
    },
    {
      name: "Golden Nugget Atlantic City",
      city: "Atlantic City",
      state: "New Jersey",
      established: 1985,
      type: "Commercial",
    },
    { name: "Resorts Casino Hotel", city: "Atlantic City", state: "New Jersey", established: 1978, type: "Commercial" },
  ],
  "New Mexico": [
    { name: "Sandia Resort & Casino", city: "Albuquerque", state: "New Mexico", established: 2001, type: "Tribal" },
    { name: "Santa Ana Star Casino", city: "Bernalillo", state: "New Mexico", established: 1993, type: "Tribal" },
    {
      name: "Buffalo Thunder Resort & Casino",
      city: "Santa Fe",
      state: "New Mexico",
      established: 2008,
      type: "Tribal",
    },
    {
      name: "Inn of the Mountain Gods Resort & Casino",
      city: "Mescalero",
      state: "New Mexico",
      established: 1975,
      type: "Tribal",
    },
    { name: "Sky City Casino", city: "Acoma", state: "New Mexico", established: 1994, type: "Tribal" },
  ],
  "New York": [
    { name: "Resorts World New York City", city: "Jamaica", state: "New York", established: 2011, type: "Racetrack" },
    { name: "Empire City Casino", city: "Yonkers", state: "New York", established: 2006, type: "Racetrack" },
    {
      name: "Finger Lakes Gaming & Racetrack",
      city: "Farmington",
      state: "New York",
      established: 1962,
      type: "Racetrack",
    },
    { name: "Turning Stone Resort Casino", city: "Verona", state: "New York", established: 1993, type: "Tribal" },
    {
      name: "Mohegan Sun at Pocono Downs",
      city: "Wilkes-Barre",
      state: "New York",
      established: 2006,
      type: "Racetrack",
    },
    { name: "del Lago Resort & Casino", city: "Waterloo", state: "New York", established: 2017, type: "Commercial" },
    {
      name: "Rivers Casino & Resort Schenectady",
      city: "Schenectady",
      state: "New York",
      established: 2017,
      type: "Commercial",
    },
  ],
  "North Carolina": [
    {
      name: "Harrah's Cherokee Casino Resort",
      city: "Cherokee",
      state: "North Carolina",
      established: 1997,
      type: "Tribal",
    },
    {
      name: "Harrah's Cherokee Valley River",
      city: "Murphy",
      state: "North Carolina",
      established: 2015,
      type: "Tribal",
    },
  ],
  "North Dakota": [
    {
      name: "Spirit Lake Casino & Resort",
      city: "St. Michael",
      state: "North Dakota",
      established: 1996,
      type: "Tribal",
    },
    { name: "Four Bears Casino & Lodge", city: "New Town", state: "North Dakota", established: 1993, type: "Tribal" },
    {
      name: "Prairie Knights Casino & Resort",
      city: "Fort Yates",
      state: "North Dakota",
      established: 1993,
      type: "Tribal",
    },
  ],
  Ohio: [
    { name: "JACK Cleveland Casino", city: "Cleveland", state: "Ohio", established: 2012, type: "Commercial" },
    { name: "JACK Cincinnati Casino", city: "Cincinnati", state: "Ohio", established: 2013, type: "Commercial" },
    { name: "Hollywood Casino Columbus", city: "Columbus", state: "Ohio", established: 2012, type: "Commercial" },
    { name: "Hollywood Casino Toledo", city: "Toledo", state: "Ohio", established: 2012, type: "Commercial" },
    { name: "Thistledown Racino", city: "North Randall", state: "Ohio", established: 2013, type: "Racetrack" },
    { name: "Miami Valley Gaming", city: "Lebanon", state: "Ohio", established: 2013, type: "Racetrack" },
  ],
  Oklahoma: [
    {
      name: "WinStar World Casino and Resort",
      city: "Thackerville",
      state: "Oklahoma",
      established: 2003,
      type: "Tribal",
    },
    { name: "Choctaw Casino Resort Durant", city: "Durant", state: "Oklahoma", established: 2010, type: "Tribal" },
    { name: "Hard Rock Hotel & Casino Tulsa", city: "Catoosa", state: "Oklahoma", established: 2004, type: "Tribal" },
    { name: "River Spirit Casino Resort", city: "Tulsa", state: "Oklahoma", established: 2007, type: "Tribal" },
    { name: "Downstream Casino Resort", city: "Quapaw", state: "Oklahoma", established: 2008, type: "Tribal" },
    { name: "Chickasaw Nation Casino", city: "Various", state: "Oklahoma", type: "Tribal" },
  ],
  Oregon: [
    { name: "Spirit Mountain Casino", city: "Grand Ronde", state: "Oregon", established: 1995, type: "Tribal" },
    { name: "Chinook Winds Casino Resort", city: "Lincoln City", state: "Oregon", established: 1995, type: "Tribal" },
    { name: "The Mill Casino Hotel & RV Park", city: "North Bend", state: "Oregon", established: 1995, type: "Tribal" },
    { name: "Wildhorse Resort & Casino", city: "Pendleton", state: "Oregon", established: 1994, type: "Tribal" },
  ],
  Pennsylvania: [
    { name: "Parx Casino", city: "Bensalem", state: "Pennsylvania", established: 2009, type: "Racetrack" },
    { name: "SugarHouse Casino", city: "Philadelphia", state: "Pennsylvania", established: 2010, type: "Commercial" },
    {
      name: "Rivers Casino Pittsburgh",
      city: "Pittsburgh",
      state: "Pennsylvania",
      established: 2009,
      type: "Commercial",
    },
    {
      name: "Sands Casino Resort Bethlehem",
      city: "Bethlehem",
      state: "Pennsylvania",
      established: 2009,
      type: "Commercial",
    },
    {
      name: "Mount Airy Casino Resort",
      city: "Mount Pocono",
      state: "Pennsylvania",
      established: 2007,
      type: "Commercial",
    },
    { name: "Mohegan Sun Pocono", city: "Wilkes-Barre", state: "Pennsylvania", established: 2006, type: "Commercial" },
  ],
  "Rhode Island": [
    { name: "Twin River Casino Hotel", city: "Lincoln", state: "Rhode Island", established: 2007, type: "Commercial" },
    { name: "Tiverton Casino Hotel", city: "Tiverton", state: "Rhode Island", established: 2018, type: "Commercial" },
  ],
  "South Carolina": [{ name: "No Commercial Casinos", city: "N/A", state: "South Carolina", type: "Commercial" }],
  "South Dakota": [
    { name: "Deadwood Mountain Grand", city: "Deadwood", state: "South Dakota", established: 2011, type: "Commercial" },
    {
      name: "Cadillac Jack's Gaming Resort",
      city: "Deadwood",
      state: "South Dakota",
      established: 1989,
      type: "Commercial",
    },
    { name: "Gold Dust Casino", city: "Deadwood", state: "South Dakota", established: 1876, type: "Commercial" },
    { name: "Royal River Casino & Hotel", city: "Flandreau", state: "South Dakota", established: 1990, type: "Tribal" },
    { name: "Prairie Wind Casino", city: "Oglala", state: "South Dakota", established: 2007, type: "Tribal" },
  ],
  Tennessee: [{ name: "No Commercial Casinos", city: "N/A", state: "Tennessee", type: "Commercial" }],
  Texas: [
    { name: "WinStar World Casino", city: "Thackerville", state: "Texas", established: 2003, type: "Tribal" },
    { name: "Choctaw Casino Resort", city: "Durant", state: "Texas", established: 2010, type: "Tribal" },
    { name: "Kickapoo Lucky Eagle Casino", city: "Eagle Pass", state: "Texas", established: 1996, type: "Tribal" },
    { name: "Speaking Rock Entertainment Center", city: "El Paso", state: "Texas", established: 1993, type: "Tribal" },
  ],
  Utah: [{ name: "No Casinos", city: "N/A", state: "Utah", type: "Commercial" }],
  Vermont: [{ name: "No Commercial Casinos", city: "N/A", state: "Vermont", type: "Commercial" }],
  Virginia: [
    { name: "Rivers Casino Portsmouth", city: "Portsmouth", state: "Virginia", established: 2023, type: "Commercial" },
    {
      name: "Hard Rock Hotel & Casino Bristol",
      city: "Bristol",
      state: "Virginia",
      established: 2022,
      type: "Commercial",
    },
    { name: "Caesars Virginia", city: "Danville", state: "Virginia", established: 2024, type: "Commercial" },
  ],
  Washington: [
    { name: "Tulalip Resort Casino", city: "Tulalip", state: "Washington", established: 2004, type: "Tribal" },
    { name: "Muckleshoot Casino", city: "Auburn", state: "Washington", established: 1995, type: "Tribal" },
    { name: "Snoqualmie Casino", city: "Snoqualmie", state: "Washington", established: 2008, type: "Tribal" },
    { name: "Emerald Queen Casino", city: "Tacoma", state: "Washington", established: 1996, type: "Tribal" },
    { name: "Ilani Casino Resort", city: "Ridgefield", state: "Washington", established: 2017, type: "Tribal" },
  ],
  "West Virginia": [
    {
      name: "The Greenbrier Casino Club",
      city: "White Sulphur Springs",
      state: "West Virginia",
      established: 2009,
      type: "Commercial",
    },
    {
      name: "Hollywood Casino at Charles Town Races",
      city: "Charles Town",
      state: "West Virginia",
      established: 1997,
      type: "Racetrack",
    },
    {
      name: "Mountaineer Casino Racetrack and Resort",
      city: "Chester",
      state: "West Virginia",
      established: 1990,
      type: "Racetrack",
    },
    {
      name: "Wheeling Island Hotel-Casino-Racetrack",
      city: "Wheeling",
      state: "West Virginia",
      established: 1990,
      type: "Racetrack",
    },
  ],
  Wisconsin: [
    { name: "Potawatomi Hotel & Casino", city: "Milwaukee", state: "Wisconsin", established: 1991, type: "Tribal" },
    { name: "Ho-Chunk Gaming Wisconsin Dells", city: "Baraboo", state: "Wisconsin", established: 1992, type: "Tribal" },
    { name: "Oneida Casino", city: "Green Bay", state: "Wisconsin", established: 1976, type: "Tribal" },
    { name: "Menominee Casino Resort", city: "Keshena", state: "Wisconsin", established: 1987, type: "Tribal" },
    { name: "North Star Mohican Casino Resort", city: "Bowler", state: "Wisconsin", established: 1992, type: "Tribal" },
  ],
  Wyoming: [
    { name: "Wind River Hotel & Casino", city: "Riverton", state: "Wyoming", established: 2008, type: "Tribal" },
    { name: "789 Casino", city: "Riverton", state: "Wyoming", established: 1984, type: "Tribal" },
    { name: "Little Wind Casino", city: "Ethete", state: "Wyoming", established: 1995, type: "Tribal" },
  ],
}

// Utility functions for working with casino data
export const getAllCasinos = (): Casino[] => {
  return Object.values(casinosByState).flat()
}

export const getCasinosByState = (state: string): Casino[] => {
  return casinosByState[state] || []
}

export const getCasinosByType = (type: Casino["type"]): Casino[] => {
  return getAllCasinos().filter((casino) => casino.type === type)
}

export const searchCasinos = (query: string): Casino[] => {
  const lowercaseQuery = query.toLowerCase()
  return getAllCasinos().filter(
    (casino) =>
      casino.name.toLowerCase().includes(lowercaseQuery) ||
      casino.city.toLowerCase().includes(lowercaseQuery) ||
      casino.state.toLowerCase().includes(lowercaseQuery),
  )
}

export const getStatesWithCasinos = (): string[] => {
  return Object.keys(casinosByState).filter((state) =>
    casinosByState[state].some((casino) => casino.name !== "No Casinos" && casino.name !== "No Commercial Casinos"),
  )
}

export const getCasinoCount = (): number => {
  return getAllCasinos().filter((casino) => casino.name !== "No Casinos" && casino.name !== "No Commercial Casinos")
    .length
}

export const getCasinoCountByState = (): Record<string, number> => {
  const counts: Record<string, number> = {}
  Object.entries(casinosByState).forEach(([state, casinos]) => {
    counts[state] = casinos.filter(
      (casino) => casino.name !== "No Casinos" && casino.name !== "No Commercial Casinos",
    ).length
  })
  return counts
}
