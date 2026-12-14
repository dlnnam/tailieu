---
layout: page
title: Giới thiệu
permalink: /about/
description: Giới thiệu tác giả của Commutative Algebra Notes.
---
**{{ site.data.author.name }}**, {{ site.data.author.role }}, {{ site.data.author.affiliation }}.

{{ site.data.author.bio }}

## Giảng dạy
{% for i in site.data.author.teaching %}- {{ i }}
{% endfor %}
## Research interests
{% for i in site.data.author.interests %}- {{ i }}
{% endfor %}
## Academic background
{% for i in site.data.author.background %}- {{ i }}
{% endfor %}
## Liên hệ

- Email: [{{ site.data.author.email }}](mailto:{{ site.data.author.email }})
- GitHub: [@{{ site.github_username }}](https://github.com/{{ site.github_username }})
