---
layout: page
title: Projects
permalink: /projects/
description: Things I designed and built at BUET, nearly all of them with classmates. Several of the pictures are working models, so press the buttons.
nav: true
nav_order: 4
---

{% assign sorted_all = site.projects | sort: "importance" %}
{% for category in site.data.project_categories %}
{% assign group = sorted_all | where: "category", category %}
<h2 class="category" id="{{ category | slugify }}">{{ category }}</h2>
<div class="project-grid">
{% for project in group %}{% include projects.liquid %}{% endfor %}
</div>
{% endfor %}

{% include visuals_js.liquid %}
