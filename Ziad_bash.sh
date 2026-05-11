#!/bin/bash

echo "HTML Element Counter"
echo "--------------------"

div_count=$(grep -o "<div" *.html | wc -l)
img_count=$(grep -o "<img" *.html | wc -l)
link_count=$(grep -o "<a " *.html | wc -l)
heading_count=$(grep -o "<h[1-6]" *.html | wc -l)

echo "Number of div tags: $div_count"
echo "Number of img tags: $img_count"
echo "Number of links: $link_count"
echo "Number of heading tags: $heading_count"
