#!/bin/bash
# sheet.sh file.pdf out.jpg [dpi] [cols] [first] [last]
d=$(mktemp -d); pdftoppm -r ${3:-50} -jpeg ${5:+-f $5} ${6:+-l $6} "$1" $d/p; montage $d/p*.jpg -tile ${4:-5}x -geometry +6+6 -background '#888' "$2"; rm -r $d
