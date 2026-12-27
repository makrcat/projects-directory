---
title: The Generator
date: 2026-12-21
part: 1
---

# The generator

So here's the problem: my phone is dead. 


<img src="/blog/generator/myphonedead.png" width="500px" style="border: 1px solid black">

The second problem is that I didn't bring a charger to this hypothetical event, and that my power bank is also dead. Now what? Why didn't we plan for this earlier??

# The solution

The solution is that we can make a hand-crank generator!

<img src="/blog/generator/power-generator.png" width="500px" style="border: 1px solid black">

It's a dynamo, which converts mechanical rotation into electricity. The way we do this is by mechanically moving two magnets. Then the movement of this invokes laws beyond our comprehension, which causes electrons to move, which creates a voltage difference. Yay electricity! 

<figure>
<img src="/blog/generator/spinspinspinny.gif" style="border: 1px solid black">
<figcaption>Image from wikipedia, licensed by CC BY-SA</figcaption>
</figure>

The middle section, where the magnets' field changes the electrons positions, has an electromagnetic field. Both the magnets and the wire have one, and they can alter one another. In a specific mechanism of magnets and wire loops, a DC (direct) current is generated.

We can get 5 volts out of this to charge a battery, to then power a phone!

# The schematic

The total chain is 

1. rectify get fluctuating 5V (and ~250mA)
2. buck-boost converter to 5V
3. various capacitors 
4. IP5036 charging module 
5. battery & 5V output 
6. USC-B breakout board (with resistors, so it provides power).

I chose the IP5036 because it has a built-in 5V boost converter for the output. There are definitely better options, but those are either SMD, or have giant breakout boards and solar panel charging and are sorta expensive. I thought the IP5036 was good enough.

# Version 1: the DC motor

The start of this wack idea was with a small #130 DC motor. There was the trial run:

<img src="/blog/generator/NOTonevolt.png" alt="NOT one volt" width="300px">

Here comes the mistake that would haunt me for half the project: I had mistakenly seen 100mV as 1V, and so I kept trying to force 5V out of a #130 DC motor, by using a gear train or making bigger gears and getting bearings and whatnot. Terrible.

![video of pulleys v1.1](/blog/generator/video.gif)

Pulleys came to an end after the rubber bands kept sliding off due to centrifugal force.

# Version 2 did not make it

<img src="/blog/generator/2.png" alt="version 2" width="600px">

Didn't get very far. Would probably have died due to friction. The two printed gears were quite pretty, though.

# Version 3: gears

The first consistently working prototype. Still gears, about 4 of them in a 1:16 ratio. 

<figure>
<img src="/blog/generator/sock.gif" width="400px">
<figcaption>I had to hold it with my foot for recording</figcaption>
</figure>

Up to 0.5v, not bad for the atrocious method that this is.

I dug up some larger motors from a motor kit, thinking that some might increase the voltage significantly, but some were near impossible to find 3D models for. And they would have only gotten up to 3 Volts or so...

# V4: finally a better motor

This is a stepper motor.

![nema 17](/blog/generator/nema.png)

A stepper motor turns in discrete 1.8 degree steps, making it optimal for things like CNC machining or 3d printing. It also happens to create a wayy higher voltage, up to 10 to 15 times the voltage.

This happens because voltage comes from a changing magnetic field in a coil of wire, and the faster it changes, the higher the voltage. Farday's law of induction is about this principle, that changing the magnets positions changes the magnetic field. Regular DC motors switch polarity every turn with two magnets. The stepper motor has some 50 magnets in the circle, so it's a bit like spinning the other motor 25 times per turn.

<figure>
<img alt="The generator, tacked around the NEMA motor" src="/blog/generator/stepperthumb.png">
<figcaption>image from <a href="https://www.youtube.com/watch?v=1n7dN4VJBbM">this yt video</a></figcaption>
</figure>

The NEMA 17 is a "bipolar hybrid stepper motor" which is a whole bunch of words, but the result of it is that there are two pairs of wires that will output an AC signal. So, we rectify the signal to DC and combine them.

The NEMA 17 made it so that I didn't have to CAD more gear trains, and instead, spinning the shaft with my fingers could already produce the same amount as the 1:16 gear ratio from beforehand. With a handle, it easily went up to 3-6 volts, at a fluctuating 200-500 mA. Pretty great!

### So

I managed to tack this thing together. 


<img alt="The generator, tacked around the NEMA motor" src="/blog/generator/generator.png" width="300px">

There's one switch for going between LED and generator mode, and one switch for charging-from generator / charging from USB-C. And then, there's the output 5v USB-A socket for charging the phone.

<img src="/blog/generator/generating.gif">


# What I'd do differently

Overall, this was a simple yet very lengthy kind of project. Next time I might not use the IP5036, because the in-process charging LEDs do take up a good chunk of the power. Maybe solar panel chargers are the way to go? I'd also consider PCB-ing the thing.

<figure>
<img src="/blog/generator/bq25185.png">
<figcaption>Licensed by CC BY-SA, Adafruit Learning System</figcaption>
</figure>

While the actual charging from the battery to the iPhone is pretty fast, the generating speed is about 8-10 minutes per iPhone percent (2 hours to fill the battery, which at 1000mAh, is 25% of an iPhone). Decent, I guess.

Well, it's cool that it works. Maybe in the future, a small version of this mechanism could be used for emergency radio battery or something.

☆



