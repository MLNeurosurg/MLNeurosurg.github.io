---
layout: homepage
permalink: /students/
title: Lab Members
description: >-
  Students, postdocs, residents, and collaborators of the Machine Learning in Neurosurgery (MLiNS) Lab at the University of Michigan.

---

## Lab members

The best part of my day is working with these people.

[Bo's Team Speech](https://www.youtube.com/watch?v=UrvwWfIeHu0){:target="_blank" rel="noopener"}

{% include photos_banner.html %}

{% include_relative _includes/students.md %}

## Collaborators

Faculty and colleagues who work closely with the lab.

{% include_relative _includes/collaborators.md %}

## Lab Alumni

{% for a in site.data.alumni.main -%}
- **{{ a.name }}**: {{ a.summary }}
{% endfor %}

[← Back to home](/)