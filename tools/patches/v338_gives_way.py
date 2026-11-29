# v338: "It gives way only where the change provides the same thing another way." named what is protected (Gregory: "vague", 29 Nov 2026)
import re,sys
p='gsm-readable.js'; s=open(p,encoding='utf-8').read()
old=' " It gives way only where the change provides the same thing another way.",'
assert s.count(old)==1, s.count(old)
line_new=(' " It gives way only where " + ({\n'
 '            legit: "the change still offers a shared sense of what is right" + (hasMid ? ", and a place for each person" : ""),\n'
 '            ident: "people can still recognize themselves, and one another, in the new way",\n'
 '            order: "it is still clear who decides, what counts as good work, and who is safe",\n'
 '            trad: "the new way can become something people take for granted, as they did the old one",\n'
 '            liv: "people\'s work, income, and standing stay whole",\n'
 '            fear: "taking the risk no longer leaves one person to carry the blame",\n'
 '            expect: "the change still delivers results the public and those in power can see",\n'
 '          }[K] || "the change still provides what the present way gives") + ".",')
place_new=('\n          " It gives way only where " + ({\n'
 '            look: "the change keeps what people value in how the place looks",\n'
 '            risk: "people come to see the danger as real, and as their own",\n'
 '            cost: "the cost no longer falls on each " + unit + " alone",\n'
 '            worth: "people can see the work make a difference",\n'
 '            trad: "the new way can become something people take for granted, as they did the old one",\n'
 '            fear: "taking the risk no longer leaves one person to carry the blame",\n'
 '            expect: "what others expect to see begins to reward the new way",\n'
 '          }[K] || "the change still provides what the present way gives") + ".";')
i=s.find(old); s=s[:i]+line_new+s[i+len(old):]
old2=' " It gives way only where the change provides the same thing another way.";'
assert s.count(old2)==1
s=s.replace(old2,place_new)
open(p,'w',encoding='utf-8').write(s); print('ok')
