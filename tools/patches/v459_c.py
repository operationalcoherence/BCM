"""v459: what a shared workbook is used for (Gregory, 15 Dec 2026, 14:57): anonymous results may found the next method and paper."""
def ed(P,L):
    s=open(P,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(P,s.count(a),a[:80]); s=s.replace(a,b)
    open(P,'w',encoding='utf-8').write(s)
bar=[('"> Operational Coherence may study my landscape for research (the emotions only, never my name or words)</label>";\n    return h;','"> Operational Coherence may study my landscape for research and publish anonymous results (the emotions only, never my name or words)</label>";\n    return h;')]
ed('tools/patches/v459_share.js',bar)
ed('gsm-readable.js',bar+[
('"To see how BCM is used and to improve it. We don’t publish it or pass it on."','"To see how BCM is used, to improve it, and as a foundation for Operational Coherence’s next method. What we learn from it is used anonymously, with your name and anything else that could identify you removed. We don’t publish your workbook itself, sell it, or pass it on."'),
('for research that follows on from Vigneaux (2026): the emotions, which side','for research that follows on from Vigneaux (2026), and publish anonymous results, such as in a paper. It covers the emotions, which side'),
('Never your name or anything you write. You can change your answer at any time."]','Never your name or anything you write. You can change your answer at any time; results already published can’t be taken back."]'),
('''"> Yes, Operational Coherence may study my landscape for research: the emotions only, never my name or words.</label>"''','''"> Yes, Operational Coherence may study my landscape for research" + (kind === "share" ? " and publish anonymous results" : "") + ": the emotions only, never my name or words.</label>"'''),
('improving it where you have shared your own workbook with us, and, where','improving it and developing our next method where you have shared your own workbook with us, and, where')])
s=open('docs/v459_update.md',encoding='utf-8').read()
i=s.index('STATUS:'); j=s.index('Gregory, 15 Dec: he asked')
s=s[:i]+'STATUS: HELD on branch v459-solo-share, waiting for his yes on the wording. Rules published 15 Dec, 14:53.\n\n'+s[j:]
s=s.replace('## Limits','''- What it is for (his correction, 14:57): improving BCM and the next method, anonymously, for everyone who shares; published
  results, such as a paper, only where the research box is ticked, and then the emotions only.

## Limits''')
s=s.replace('  **Publish these rules in the Firebase console before the page goes out.**\n','')
open('docs/v459_update.md','w',encoding='utf-8').write(s)
