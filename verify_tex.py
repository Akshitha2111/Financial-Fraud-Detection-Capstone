import re
from collections import Counter

with open(r'd:\cap 2\BA_MSRF_Research_Paper_6Pages.tex', 'r', encoding='utf-8') as f:
    text = f.read()

begins = re.findall(r'\\begin\{([^}]+)\}', text)
ends = re.findall(r'\\end\{([^}]+)\}', text)

print('Begins count:', len(begins))
print('Ends count:', len(ends))
cb = Counter(begins)
ce = Counter(ends)
diff = (cb - ce) + (ce - cb)
if not diff:
    print('VERIFIED: All LaTeX environments match 100%!')
else:
    print('MISMATCH:', diff)

sections = re.findall(r'\\section\{([^}]+)\}', text)
print('\nSections analysis:')
for s in sections:
    pat = r'\\section\{' + re.escape(s) + r'\}(.*?)(?=\\section|\Z)'
    m = re.search(pat, text, re.DOTALL)
    if m:
        wc = len(m.group(1).split())
        print(f'  - {s}: {wc} words')
