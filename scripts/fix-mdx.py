"""Escape stray { } and '<digit' in .mdx prose so MDX doesn't treat them as JSX."""
import glob, re, sys
changed=[]
for f in glob.glob('src/content/docs/**/*.mdx', recursive=True):
    lines=open(f, encoding='utf-8').read().split('\n')
    out=[]; infence=False; fm=0
    for l in lines:
        s=l.strip()
        if s=='---' and fm<2: fm+=1; out.append(l); continue
        if fm<2: out.append(l); continue
        if s.startswith('```'): infence=not infence; out.append(l); continue
        if infence or s.startswith('import ') or re.match(r'^\s*</?[A-Z]', l): out.append(l); continue
        parts=re.split(r'(`[^`]*`)', l)
        for i,p in enumerate(parts):
            if p.startswith('`'): continue
            p=re.sub(r'(?<!\\)\{', r'\\{', p)
            p=re.sub(r'(?<!\\)\}', r'\\}', p)
            p=re.sub(r'<(?=\s?\d)', '&lt;', p)
            parts[i]=p
        nl=''.join(parts)
        if nl!=l: changed.append((f,nl.strip()[:90]))
        out.append(nl)
    open(f,'w',encoding='utf-8').write('\n'.join(out))
for c in changed: print(c)
