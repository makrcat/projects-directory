---
title: The EN.FO
date: 2026-12-21
part: 1
---

# The EN.FO module

The environment information module, for your environment information needs with probably-good-enough accuracy?

<img src="/blog/ENFO/ENFO.gif" width="600px">

Full recordings in the recs tab to your right.

I made this gadget so that I could get measurements from the environment during hiking trips, where there's no wi-fi. It was also just made as like, my first soldering+code microelectronics project.

It's an ESP32 and a screen, and some readings from a sensor. Can't be too bad, right?

# The inspiration and original idea

My inspiration was a e-ink temperature logger that I saw on youtube, made by Michael Manning. The purpose of it was to collect information about the temperature in the past, overnight or so, for traveling.</p>

My original idea was with an e-ink gadget too. I wanted to make a similar gadget that was like a measurement meter -- you'd be able to take a measurement for a couple environmental modes, and then also set recordings to track one. Like especially altitude! And I was so excited to add like, simple games into a gadget. It wasn't a fully baked idea, but I really wanted to try something with an e-ink.

# Part 1: e-ink

So I got the e-ink. It's a seengreat one, about 11 dollars.

To my dismay, the red-white-black one had a <em>terrible</em> refresh rate, like 10 seconds per refresh. I couldn't really do anything with it. So then I bought a black and white one -- a lot faster, 2 seconds. And all this buying took like 3 weeks, because Aliexpress. 

<figure>
<img src="/blog/ENFO/E-ink.png" alt="the red/black/white e-ink" width="300px"
style="filter: brightness(110%) contrast(120%)">
<figcaption> The original idea was on here. Demo code credits: <a href="https://github.com/blurPP/ssd1681_epaper_driver_micropython" target="_blank">here</a></figcaption>
</figure>

But the thing is, my whole design philosophy kind of changed. I had been testing on a small OLED, and it was really fun to swap between panels and watch the BMP280 warm up and react to getting waved around. (Yeah I bought the wrong one, sorry).

<figure>
<img src="/blog/ENFO/oled.png" alt="A nice small OLED screen" width="300px">
<figcaption>A nice small OLED screen.</figcaption>
</figure>

I thought, it might honestly get a bit boring if I'm putting so much interactivity into a largely idle device. I thought about it a lot. Way too much. I thought about how I could possibly make something more interesting out of the e-ink. 

But my project had grown out of it, so onto an LCD.

# Part 2: LCD and design

So, then I got a ST7789! 

It's a really nice resolution, 240x240 squareish LCD display. And it's REALLY nice.

<figure>
<img src="/blog/ENFO/hackster.avif" alt="Image from hackster, ST7789" width="300px">
<figcaption>This image is from <a href="https://www.hackster.io/luigi-morelli/let-s-design-a-shield-for-arduino-and-the-st7789-display-303336">Hackster, here</a></figcaption>
</figure>

The great thing about this was that it really matched the design philosophy. Now I can just go between the pages at my will. I mapped out a new Figma file and made a multicolor-ish mockup, over the earlier beige/black one.

Unfortunately I do not have the files, but it's what it looks like.

# Part 3: modularization and classes

Obviously I can't be flashing the code over to the <span class="blue">waveshare RP2040-zero</span> and the screen every single run. So, one thing I did was make a simulated python version of the whole thing. 

<video src="/blog/ENFO/demopy.mp4" controls preload="metadata" width="80%"></video>



Thank god for adafruit-circuitpython display library. They have a pygame display of the ST7789, so then I just made a fake sensor class with random values, and we were all good.

**Okay, onto the pages!**

We have to modularize this, of course. I don't know of any other project where I modularized as much as this -- I mean, I never really made a project like this before that needed this kind of class structure anyway. But it was really nice and neat in the end.

<img src="/blog/ENFO/modularize.png" width="600px">

# Part 4: I just can't... remember...

It's a feat that although you can run a whole original Game Boy (DMG) game on a <span class="blue">waveshare RP2040-zero</span>, my silly little program crashes it HARD. Needs 100KB more, type of hard. 256KB just doesn't cut it when it comes to circuitpython! 

So I bought an ESP32 from seeed studio, 512 KB has to do it.

![ESP32 saying memory allocation failed, allocating 400 bytes](/blog/ENFO/brugh.png)

Ok, no, it doesn't.

The takeaway from here was that circuitpython does <em>not</em> leave with you with a lot of room for memory! And that my program was pretty memory heavy. I kept having it dip down to like **800 bytes left!!** and that was just terrible.

The things I had to do for saving memory were:
- Using python <code>Array</code> instead of lists
- <code>show_page()</code>, <code>release_page</code> so that there aren't 8 different page objects
- tileGrid optimization (small image, stretch it for gradient)
- Routine garbage collection, the cache kept piling up
- Fix the very slow memory leaks

Also more design changes, for instance, having every data page reset and log starting from when you switch to the page, instead of holding all previous data in length-capped lists.

Finally.

<figure>
<img src="/blog/ENFO/memory.png" width="600px">
<figcaption>This shows the memory (in bytes) left upon switching to a new page.</figcaption>
</figure>

# Part 5: soldering problems

Somehow I managed to make a non-functioning PCB the first time.

I still don't know what the problem was. I asked Claude and it definitely had an answer for me, something about diodes, I don't know. But the point is, it didn't work.

<figure>
<img src="/blog/ENFO/excited.png">
<figcaption>I was so excited!! D:</figcaption>
</figure>

So then I had soldered everything on. Desoldering was a nightmare. The ESP32 had its gold pads ripped off, the screen's plastic got touched, but it survived, and the BME died. Makes sense. Had to reorder all those components...

Ok, second time around, the PCB works!!! Finally!! It's been a month and a half, auughh!!

# Part 6

Some time along this fiasco I was making a CAD. 

I won't go into that much, but [here's the link.](https://cad.onshape.com/documents/2de4779b51845175f3a3e786/w/7837df9d32ef23797361ec83/e/7967151521f8edb870c2b5da). And here's...

![3D model of sensor spinning around eratically](/blog/ENFO/uhh.webp)

That was my banner on the hack club thing.

The idea is that the clear case can slide down over the skeleton, and then the screws in the front and back hold it in place. At the time of writing I have yet to get the clear case (in resin, probably), but the skeleton part looks great. This is the new model:

![New model. Has hexagonal holes in front of sensor](/blog/ENFO/newcase.png)

I'm also using <span class="goldenrod">heat-inset brass melts</span> that melt into the plastic holes via soldering iron, for the screws to hold stuff in place.

# Conclusion

The most interested client has been my younger brother so far.

This begs the question, what's the point of making these kinds of things? Like, sure, you can momentarily see the temperature, and altitude variation, or wait 10 minuets for the air quality to calibrate. And then play 2048 with two buttons. You can probably envision the thing in your head.

What's the point of toiling to make it?

And the answer is one we've all heard a bunch of times-- but it *really is* about the process.

...

Like, for these making these kinds of things, I think there's two important parts:

1. You really want to materialize it.
2. You're excited by the process.

The first, arguably, is less important. I've materialized it, and I'll probably touch the thing some 10 times in the next year. More if I go hiking, I guess. But the *want* is important for that spark of motivation. The one that keeps you going through the bugs, and the failures, and the unexpected crashes. You really __*want*__ to see it work.

The second thing is the process.

The process about less of the whole thing, and more about everything in the moment -- the pieces and steps. "What's the point of it all?" Well, my LED turned on! It's blinking! Trying to think of the whole process makes it blurry, so, it really is the individual small goals that keep you there. Every moment of anticipation has a certain excitement to it, and then you get closer and closer to the goal.

It really depends on your individual reaction to things, after all, but it's the same kind of thing as when you go rock climbing or something. Reaching the top is a cool flex, but...

It's all in the wrist.

...

Thank you for reading!!


















