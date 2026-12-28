---
layout: page
permalink: /teaching/
title: Teaching
description: I am a full-time lecturer at BRAC University, and I have also taught labs at BUET.
nav: true
nav_order: 5
---


<h2 class="section-title">Courses</h2>
{% for g in site.data.courses %}
<div class="course-group">
  <div class="course-place"><h3>{{ g.place }}</h3><p>{{ g.period }}</p></div>
  <div class="course-grid">
    {% for c in g.courses %}
    <div class="course"><i class="fa-solid {{ c.icon }}"></i><p class="code">{{ c.code }}</p><p class="name">{{ c.title }}</p><p class="parts">{% if c.parts.size > 1 %}Lecture and lab{% else %}{{ c.parts[0] }}{% endif %}</p></div>
    {% endfor %}
  </div>
</div>
{% endfor %}

<h2 class="section-title">Teaching philosophy</h2>
<div class="prose">
<p>I want my students to understand why a circuit or a device behaves the way it does, and not only how to compute an answer. In laboratory courses I try to connect every experiment back to the theory behind it, and to the question an engineer would ask: what do I expect to measure, and what does it mean when the result is different?</p>
<p>For me, teaching and research help each other. Research keeps me close to open problems and to the tools of the field, and teaching makes me explain those ideas clearly. I aim for a classroom where students are comfortable asking questions and learn by building and debugging. I hope they leave with habits they can use anywhere: stating their assumptions, checking results against theory, and writing down what they did.</p>
</div>

<h2 class="section-title">What I would like to teach</h2>
<ul class="chips">
  <li>Solid state devices</li><li>Compound semiconductors</li><li>Semiconductor physics</li><li>Optoelectronics</li><li>Electrical properties of materials</li><li>VLSI</li><li>Analog IC design</li><li>Digital electronics</li><li>Microprocessors and embedded systems</li>
</ul>

<h2 class="section-title">Outside the classroom</h2>
<div class="teach-points two">
  <div><h3>Bangladesh Mathematical Olympiad</h3><p>On the academic team since 2022. I mentor students and help run the national contests.</p></div>
  <div><h3>BUET EEE Day 2026</h3><p>I ran the Integration Bee, managed the EEE Olympiad and coordinated the cultural programme.</p></div>
</div>

