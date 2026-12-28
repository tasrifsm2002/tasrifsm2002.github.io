---
layout: page
permalink: /research/
title: Research
description: I study devices that use magnetism as well as charge, and what we could build with them.
nav: true
nav_order: 2
---

<div class="themes">

<section class="theme">
  <figure class="sim">
    <video autoplay muted loop playsinline preload="metadata" poster="{{ '/assets/img/research/magnet.jpg' | relative_url }}" aria-label="A magnet spiralling from up to down over about three nanoseconds"><source src="{{ '/assets/img/research/magnet.mp4' | relative_url }}" type="video/mp4"></video>
    <figcaption>Spin-transfer torque turning a small magnet from up to down. The tip spirals outwards until it falls over.</figcaption>
  </figure>
  <div>
    <h2>Spintronic memory</h2>
    <p>A magnetic tunnel junction is two thin magnets with an insulator between them. When the two point the same way, current passes easily. When they point in opposite ways, it doesn't. That difference is one bit, and it stays there when the power goes off.</p>
    <p>I look at how to flip that magnet quickly and cheaply, using spin-transfer torque and spin-orbit torque.</p>
  </div>
</section>

<section class="theme">
  <figure class="sim">
    <img src="{{ '/assets/img/research/neurons.jpg' | relative_url }}" width="1440" height="828" alt="Raster plot of 1000 simulated neurons firing over one second, and the voltage of one of them">
    <figcaption>One second in the life of 1000 model neurons. Each dot is a spike. The line below follows one of them.</figcaption>
  </figure>
  <div>
    <h2>Neuromorphic computing</h2>
    <p>A normal computer spends much of its energy moving data between memory and processor. In a brain the two are the same thing, and nothing happens until a neuron fires. Neuromorphic hardware tries to copy that.</p>
    <p>I model memristive and spintronic devices to see how well they can stand in for synapses and neurons.</p>
  </div>
</section>

<section class="theme">
  <figure class="sim">
    <video autoplay muted loop playsinline preload="metadata" poster="{{ '/assets/img/research/photonic.jpg' | relative_url }}" aria-label="A light wave travelling along a channel in a photonic crystal and turning two corners"><source src="{{ '/assets/img/research/photonic.mp4' | relative_url }}" type="video/mp4"></video>
    <figcaption>Light in a photonic crystal, seen from above. The grey rods block it everywhere except along the missing row, so it follows the path round two sharp corners.</figcaption>
  </figure>
  <div>
    <h2>Nanophotonics</h2>
    <p>Pattern a material at the scale of a wavelength and you decide where light can go. It can be guided, bent or trapped in spaces much smaller than an ordinary fibre allows.</p>
    <p>My major at BUET is Electronics and Photonics, and this is the side of it I want to explore further.</p>
  </div>
</section>

</div>

<p class="sim-note">These figures are simulations made to illustrate each topic. They are not results from my thesis.</p>

<h2 class="section-title thesis-head">Undergraduate thesis</h2>
<p class="thesis-title">Voltage Controlled High-Frequency Pulse Width Modulation Generation based on Spin Hall Nano-Oscillator</p>
<p>Supervised by <a href="https://orchi.buet.ac.bd">Dr. Orchi Hassan</a>, Department of EEE, BUET. Defended in June 2026.</p>

<section class="split" markdown="1">
<h3>The problem</h3>
<div markdown="1">

Conventional CMOS-only pulse-width-modulation (PWM) generators hit performance ceilings in the GHz regime: parasitic capacitance, unfavourable power scaling with frequency, and degraded timing resolution all follow from the physics of charge transport and cannot be fixed by process scaling alone. Yet GHz-range PWM signals are needed for advanced RF transmitters, neuromorphic computing engines, and miniaturised power converters for next-generation embedded systems.

</div>
</section>

<section class="split" markdown="1">
<h3>Approach</h3>
<div markdown="1">

The thesis replaces the high-speed digital oscillator with a field-free **Spin Hall Nano-Oscillator (SHNO)**. Spin-orbit torque sustains natural GHz-range magnetization precession in a magnetic tunnel junction (MTJ) without an external magnetic field. The precessing magnetization modulates the MTJ resistance quasi-sinusoidally; a resistive voltage divider turns this into a voltage signal, which a three-stage FinFET CMOS inverter chain digitises into a rail-to-rail square wave.

Two circuit architectures were designed, simulated and compared in HSPICE, using a macrospin LLGS-based MTJ model and Predictive Technology Model (PTM) FinFET cards:

1. **7T-1MTJ design** — a single p-channel FinFET acts as the voltage-controlled series resistance in the divider.
2. **Transmission-gate variant** — the single pFET is replaced by a CMOS transmission gate (an nFET and pFET in parallel with complementary control signals), which gives a much flatter on-resistance versus control-voltage characteristic.

</div>
</section>

<section class="split" markdown="1">
<h3>Results</h3>
<div markdown="1">

- **7.5 GHz** oscillation, **6–95% duty-cycle tuning**, and total average power **below 50 µW** for the 7T-1MTJ design.
- Oscillation frequency and duty cycle are fully decoupled: changing the gate-source voltage V<sub>SG</sub> does not change the oscillator frequency.
- The transmission-gate variant improves linearity (R² > 0.98 over a 20–85% duty-cycle range) with about **4× lower control sensitivity** (~1.5%/mV versus ~6%/mV), with power remaining in the same microwatt regime.
- To the best of my knowledge, this is the first PWM generator that simultaneously achieves GHz-range oscillation and sub-50 µW power consumption.

**Keywords:** pulse width modulation, spin Hall nano-oscillator, magnetic tunnel junction, spin-orbit torque, FinFET, duty-cycle control, spintronic-CMOS hybrid circuit, HSPICE, LLGS equation.

</div>
</section>

<section class="split" markdown="1">
<h3>Ongoing work</h3>
<div markdown="1">

I am investigating spin-transfer torque (STT) and spin-orbit torque (SOT) switching mechanisms in magnetic tunnel junctions for next-generation non-volatile memory architectures, and extending this work toward two-dimensional material platforms — modelling memristive and spintronic device behaviour for synaptic and neuronal emulation in neuromorphic hardware.

</div>
</section>

<section class="split" markdown="1">
<h3>Looking ahead</h3>
<div markdown="1">

I am open to research opportunities and collaborations on novel materials and device physics for next-generation computing hardware. If this overlaps with your work, please get in touch at [tasrif.sm2002@gmail.com](mailto:tasrif.sm2002@gmail.com). For my background, see my [CV](/cv/).

</div>
</section>

{% include visuals_js.liquid %}
