// Placeholder events: replace with your own.
// start / end: "YYYY" or "YYYY-MM". end: "now" for ongoing. Everything but start and text is optional.
const events = [
    { start: "2026-12", text: "Started working part time as a ice skating instructor.", place: "Minnesota", stamp: "assets/images/postcards/thumbnails/one.jpg" },
    { start: "2026-10", text: "Graduated in Lisbon.", place: "Lisbon, Portugal", color: "#4f91cd", stamp: "assets/images/postcards/thumbnails/lisbon_graduation.jpg" },
    { start: "2026-07", end: "now", text: "Started working full time at Blue Cross.", place: "Minnesota", color: "#4f91cd" },
    { start: "2026-07", text: "Returned to Minnesota and got King (my cat). For now, I'm all traveled out. The only travels I have planned currently are to visit friends.", place: "Minnesota", color: "#4f91cd", stamp: "assets/images/postcards/thumbnails/king2.jpg" },
    { start: "2026-06", text: "My friends came to visit me in Estonia, which was a great way to end the time living there.", place: "Estonia", color: "#4f91cd", stamp: "assets/images/postcards/thumbnails/estonia.jpg" },
    { start: "2026-05", text: "Visited a friend in Bucharest (and met a non-Estonian who spoke Estonian very well).", place: "Bucharest, Romania", color: "#4f91cd", stamp: "assets/images/postcards/thumbnails/bucharest.jpg" },
    { start: "2026-04", text: "Visited a friend living then in Venice.", place: "Venice, Italy", color: "#4f91cd", stamp: "assets/images/postcards/thumbnails/venice.jpg" },
    { start: "2026-02", text: "I went to watch the Olympics in Milan. I unfortunately saw that performance of Ilia Malinin in person (and felt super bad for him). Still, a bucketlist item for sure.", place: "Milan, Italy", color: "#4f91cd", stamp: "assets/images/postcards/thumbnails/olympics.jpg" },
    { start: "2025-08", end: "2026-05", text: "And so began my second year of my Master's program after taking the year off. Living in Estonia was interesting, obviously because I speak Estonian, but I've never lived there before and I have an accent. I wouldn't be surprised if I move there in the future; Estonia will always be very special to me.", place: "Estonia", color: "#4f91cd", stamp: "assets/images/postcards/thumbnails/tartu.jpg" },
    { start: "2025-08", text: "Riga with my Master's program.", place: "Riga, Latvia", color: "#4f91cd", stamp: "assets/images/postcards/thumbnails/riga.jpg" },
    { start: "2025-06", end: "2026-08", text: "I had my internship at Blue Cross Blue Shield, where I later ended up working full-time.", place: "Minnesota", color: "#4f91cd" },
    { start: "2025-04", text: "Patagonia was great not only because of the landscapes, but also because of the people I met there. I ended up meeting many of them again in Buenos Aires. I would be surprised if I don't go again in my lifetime, maybe next time when I'm more into hiking.", place: "El Chaltén, Argentina", color: "#595f65", stamp: "assets/images/postcards/thumbnails/img_2025/IMG_0425.jpg" },
    { start: "2025-02", end: "2024-05", text: "During my entire internship, I was waiting for the time after when I would have time to travel again. I knew I really wanted to visit Argentina especially, but also Chile and Uruguay. And so, I did.", place: "Argentina, Chile, Uruguay", color: "#4f91cd", stamp: "assets/images/postcards/thumbnails/img_2025/IMG_0102.jpg"},
    { start: "2024-11", text: "Stockholm again, to visit a friend.", place: "Stockholm, Sweden", color: "#4f91cd" },
    { start: "2024-11", text: "Tallinn again, this time to visit a friend who was interning there. I also went to the Finlandia trophy (for figure skating).", place: "Estonia, Finland", color: "#4f91cd" },
    { start: "2024-07", text: "I went to Rio de Janeiro solo and Lima to visit a friend. I was going to go to Sao Paulo because there is an Uber office there, but my Brazilian colleague advised against it. This was my first time in South America, and I wouldn't reccomend women going solo to Rio. Still a great experience.", place: "Brazil, Peru", color: "#4f91cd", stamp: "assets/images/postcards/thumbnails/img_2024/IMG_8667.jpg" },
    { start: "2024-07", end: "2024-12", text: "I began my internship at Uber. I learned so much, I really think I can never overstate this, however, at the end of it, I was honestly happy to be leaving. Although I will say, A/B tests are sick, and I'm so happy I really understand them now.", place: "Amsterdam, The Netherlands", color: "#4f91cd", stamp: "assets/images/postcards/thumbnails/uber.jpg" },
    { start: "2024-05", text: "Trip to London, mostly went for a concert.", place: "London", color: "#32564f", stamp: "assets/images/postcards/thumbnails/img_2024/IMG_7420.jpg" },
    { start: "2024-03", text: "This was a crazy couple of weeks where for some reason I decided to travel even more than usual. Athens was different than I expected, and Las Fallas in Valencia scared me (or at least the firecrackers did).", place: "Athens, Valencia", color: "#32564f", stamp: "assets/images/postcards/thumbnails/img_2024/IMG_7149.jpg" },
    { start: "2024-03", text: "Andorra, because car.", place: "Andorra", color: "#32564f", stamp: "assets/images/postcards/thumbnails/img_2024/IMG_7011.jpg" },
    { start: "2024-02", text: "Tallinn and Barcelona had a Ryanair flight between them when I was living there. Don't quote me on this, but I think that path no longer exists.", place: "Estonia", color: "#32564f" },
    { start: "2024-02", text: "Montreal, because of the weather.", place: "Montreal, Canada", color: "#32564f" },
    { start: "2023-11", text: "Morocco, because Ryanair", color: "#32564f", place: "Marrakesh, Morocco", stamp: "assets/images/postcards/thumbnails/img_2024/IMG_6444.jpg" },
    { start: "2023-10", text: "My Master's program had a kickoff event in Sweden.", place: "Stockholm, Sweden", color: "#32564f"},
    { start: "2023-10", text: "I ended up flying back to Amsterdam (this happens every few months, so I will not add every time this occurrs) for my graduation, and while I was there, I visited a friend in Germany.", place: "Germany", color: "#32564f", stamp: "assets/images/postcards/thumbnails/nl_graduation.jpg" },
    { start: "2023-09", end: "2024-05", text: "Despite the theft, Barcelona is still (probably) my favorite city in Spain. As such, when I was looking for a Master's program, I wanted something in Barcelona and Estonia. I found one and I recieved a scholarship, and that is how I ended up living a year in Barcelona.", place: "Barcelona, Catalunya", color: "#32564f", stamp: "assets/images/postcards/thumbnails/img_2024/IMG_6067.jpg" },
    { start: "2023-07", text: "Manditory Estonia trip where we were rained out of Laulupidu.", place: "Estonia", color: "#32564f" },
    { start: "2023-05", text: "Another trip to Paris. I have been honestly maybe too many times, but it is a nice city.", place: "Paris, France", color: "#32564f", stamp: "assets/images/postcards/thumbnails/paris.jpg" },
    { start: "2023-02", text: "And the following weekend was Copenhagen, with a surprise stop in Hamburg (thank you Deutsche Bahn).", place: "Copenhagen (Hamburg)", color: "#32564f", stamp: "assets/images/postcards/thumbnails/img_2024/IMG_4108.jpg" },
    { start: "2023-02", text: "Next trip went though Warsaw and Berlin.", place: "Berlin, Warsaw", color: "#32564f", stamp: "assets/images/postcards/thumbnails/img_2024/IMG_4002.jpg" },
    { start: "2023-01", text: "I won an interrail ticket through DiscoverEU, and time was running out (I could't go earlier due to being in Asia). As such, I started taking random trips, such as this one to Switzerland. The main thing I remember is going to a starbucks, and my tall-sized drink costing more than $10.", place: "Zurich, Switzerland", color: "#32564f", stamp: "assets/images/postcards/thumbnails/zurich.jpg" },
    { start: "2023-01", text: "Genuinely, I would not wish this travel day(s) on my worst enemy. I think I ended up landing two days later than planned, with basically no sleep, and my luggage was lost in transit. Lisbon was lovely though.", place: "Lisbon, Portugal", color: "#32564f", stamp: "assets/images/postcards/thumbnails/img_2024/IMG_3568.jpg" },
    { start: "2022-12", text: "On my way back to the states, I spent about a week in Tokyo.", place: "Tokyo, Japan", color: "#32564f", stamp: "assets/images/postcards/thumbnails/img_2024/IMG_3208.jpg" },

    { start: "2022-11", text: "Again, I don't remember exactly how this went down, but I believe this trip was taken right before finals. Seoul was my favorite, Singapore my least favorite (you figure out where Kuala Lumpur stacked).", place: "Malaysia, Singapore, South Korea", color: "#32564f", stamp: "assets/images/postcards/thumbnails/img_2024/IMG_2599.jpg" },

    { start: "2022-09", text: "21st birthday from the highest rooftop bar in the world.", place: "The Ritz-Carlton, Hong Kong", color: "#32564f" },
    { start: "2022-08", end: "2022-12",  text: "I studied abroad in Hong Kong. My first week was something, as I had to quarantine in a hotel. Again, I could've been very easily denied entry into the country as my covid vaccination card was in the bag that was stolen (along with the passport that I used to apply for my visa), but somehow, everything worked out.", place: "Hong Kong", color: "#32564f", stamp: "assets/images/postcards/thumbnails/img_2024/IMG_2824.jpg" },
    { start: "2022-08", text: "A quick trip to Estonia, whereafter I flew to Hong Kong (through Turkey, funnily enough).", place: "Estonia", color: "#32564f", stamp: "assets/images/postcards/thumbnails/estonia2.jpg" },
    { start: "2022-08", text: "One last hurrah before studying abroad. Two Turkish friends showed me and another friend around Turkey. We went to Bozcaada, Istanbul, and Izmir. I was considering not going (with my Estonian passport stolen, I needed to get an e-visa), but I think this is one of my favorite trips I've ever taken.", place: "Turkey", color: "#32564f", stamp: "assets/images/postcards/thumbnails/img_2024/resize1/IMG_9489.jpg" },
    { start: "2022-06", text: "A trip to Mallorca. There were protests(?) going on at Schiphol airport, and I've never waited so long in a line for security ever. I thought I was going to miss the flight.", place: "Mallorca, Spain", color: "#32564f", stamp: "assets/images/postcards/thumbnails/mallorca.jpg" },
    { start: "2022-06", text: "Soon after everything was stolen, some friends from Minnesota came to visit. They were interning I think in Germany, and I had a fun time showing them around.", place: "Amsterdam, The Netherlands", color: "#32564f", stamp: "assets/images/postcards/thumbnails/friends_visiting.jpg" },
    { start: "2022-06", text: "The infamous Barcelona trip (at least for me). I tagged along with my friends who were going to Primavera Sound (I didn't go as the tickets were $$$), and despite being vigelent, my backpack with my laptop, phone, passport, etc. was stolen. I have a video of the woman who stole it. Other than that, it was a perfect trip, but the stealing soured it, obviously.", place: "Barcelona, Catalunya", color: "#32564f", stamp: "assets/images/postcards/thumbnails/img_2024/resize1/IMG_7722.jpg" },
    { start: "2022-04", text: "A girls trip to the south of France and Monaco. I'm not completly sure when this happened because my phone was stolen in a later trip to Barcelona, so all of my phone photos are gone, and my camera photos are incorrectly dated (because I didn't correct the dates on my camera until 2026).", place: "Brussels, Nice, Cannes, and Monaco", color: "#32564f", stamp: "assets/images/postcards/thumbnails/nice.jpg" },
    { start: "2022-02", text: "Skating at Museumplein. Beautiful, and not too busy on a weekday morning, but horrible ice, as to be expected.", place: "Amsterdam, The Netherlands", color: "#32564f", stamp: "assets/images/postcards/thumbnails/figureSkating.jpeg" },
    { start: "2022-01", text: "Quick trip to Madrid.", place: "Madrid, Spain", color: "#32564f" },
    { start: "2022-01", text: "My friend, her best friend, and I went to Austria. It was great, especially because they both speak German, but one of them ended up testing positive for covid on their way back home. Funnily enough, I've never had (or at least tested positive) for covid.", place: "Vienna, Austria", color: "#32564f", stamp: "assets/images/postcards/thumbnails/austria.jpg"},
    { start: "2021-09", text: "My 20th birthday, on a boat with a beautiful sunset. What you can't see from the photo, however, is how cold it was.", place: "Amsterdam, The Netherlands", color: "#32564f", stamp: "assets/images/postcards/thumbnails/bday_boat.JPG" },
    { start: "2021-04", text: "My friend and I biked I think 20km (I could be totally off with this number) to see the tulips. I'm not sure if it was because of covid or if it would've been like this anyways, but it was almost completely empty.", place: "Lisse, The Netherlands", color: "#32564f", stamp: "assets/images/postcards/thumbnails/Lisse.jpg" },
    { start: "2020-12", text: "A trip to Finland and Estonia, which occurred while restaurants were closed in Amsterdam. Apparently, I shouldn't have been in Finland, but I didn't learn this until I got there (another story for another time).", place: "Finland and Estonia", color: "#32564f", stamp: "assets/images/postcards/thumbnails/resized-images/IMG_5008.jpg" },
    { start: "2020-10", text: "Greetings from Paris, a month or so before lockdown.", place: "Paris, France", color: "#32564f", stamp: "assets/images/postcards/thumbnails/resized-images/IMG_4838.jpg" },
    { start: "2020-09", end: "2023-06", text: "I knew that if I wanted to go to university in the US, I would likely need to take out loans. The solution I found was to apply to schools in Europe, as I am an EU citizen (in addition to being a US citizen), and (some) universities in Europe offer more affordable options. The school I ended up going to (after self-studying and passing four AP exams) was Vrije Universiteit Amsterdam (VUA). I started as a computer science major, and approximatly two months later, switched to their artificial intelligence program, after learning about it. Switching majors isn't as easy as it is in the US (at least at my uni), so this ended up being a pain, but that's a story for another time.", place: "Amsterdam, The Netherlands", color: "#c2704e", stamp: "assets/images/postcards/thumbnails/img_2024/IMG_8910.jpg" },
    { start: "2020-01", text: "I went on my first solo trip to Puerto Rico, a couple of months prior to the start of covid-19 and the end of high school. As such, I find this a fitting place to start. The most 'interesting' thing that occurred there was a magnitude 6.4 earthquake. It was the first (and so far only) earthquake I have experienced.", place: "Puerto Rico", color: "#32564f", stamp: "assets/images/postcards/thumbnails/resized-images/IMG_1231.jpg" },
    // { start: "2001", text: "Born", url: "https://example.com", place: "Somewhere" }
];

function when(value) {
    if (value === "now") return "Now";
    const [year, month] = value.split("-");
    if (!month) return year;
    return new Date(year, month - 1).toLocaleDateString("en-US", { month: "short", year: "numeric" });
}
const order = (value) => value === "now" ? "9999" : value;

function make(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
}
function label(tag, event) {
    const element = make(tag, "what");
    const inner = make(event.url ? "a" : "span", "", event.text);
    if (event.url) inner.href = event.url;
    element.append(inner);
    return element;
}