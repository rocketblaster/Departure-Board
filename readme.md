# Departure Board

This is a departure board with scheduled Light rail arrivals. Data came from Puget Sound One Bus Away. I created this for fun because I kept clicking on the transit agency's website for scheduled arrivals. Oh I also use OneBusAway sometimes. I'm hoping to make this personalized using the data there as well. Right now I have the basic scheduled arrival system setup.

It only has one station data at Westlake because I don't know how to make other stations work. Although if you change the createSignal values to the respective values from [OneBusAway](https://developer.onebusaway.org/api/where) it should work. Stop Ids can be found on the website as well in the link. In the future when I work on this project, I hope to add more arrivals! The route numbers are also different because there are multiple lines, so I coded some class lists in my code to account for that. I had to ask for help a lot on this project though.

It's my first time creating something like this as a beginner working with rest API! This was made with Solid JS 2.0

So if the data is unavailable, it will show an error message and you press retry to reload it.
Data can be found on [Sound Transit](https://www.soundtransit.org/help-contacts/business-information/open-transit-data-otd)'s Open Data Resources. This is where you'll be able to get an API Key.