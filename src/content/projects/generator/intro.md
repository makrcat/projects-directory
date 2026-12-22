---
title: The Generator
date: 2026-12-21
part: 1
---

# The generator

So here's the problem: my phone is dead. 

The second problem is that I didn't bring a charger to this hypothetical event, and that my power bank is also dead. Now what? Why didn't we plan for this earlier??

# The solution

The solution is that we can make a hand-crank generator!


It's a dynamo, which converts mechanical rotation into electricity. The way we do this is by mechanically moving two magnets. Then the movement of this invokes laws beyond our comprehension, which causes electrons to move, which creates a voltage difference. Yay electricity! 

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

Congrats, we've migrated to the NEMA17 motor!

![nema 17](/blog/generator/nema.png)

Here is some background. The NEMA17 is a stepper motor, which means 



So I managed to tack this thing together. 

<img alt="The generator, tacked around the NEMA motor" src="/blog/generator/generator.png" width="300px">

There's one switch for going between LED and generator mode, and one switch for charging-from generator / charging from USB-C. And then, there's the output 5v USB-A socket for charging the phone.

