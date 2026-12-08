import re
B='/home/claude/ph/node_modules/@phosphor-icons/core/assets/fill/'
def ic(n,sz,color='currentColor',style=''):
    d=re.search(r'<path d="([^"]+)"',open(B+n+'-fill.svg').read()).group(1)
    return f'<svg width="{sz}" height="{sz}" viewBox="0 0 256 256" fill="{color}" aria-hidden="true" style="flex-shrink: 0{style}"><path d="{d}"/></svg>'
F="font-family: 'Inter Tight', system-ui, sans-serif"
H="font-family: 'Caveat', 'Bradley Hand', cursive"
def page(title,body,fonts='Inter+Tight:wght@500;600;800;900'):
    return f'''<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family={fonts}&display=swap">
<style>
body{{margin:0}}
a{{color:inherit}}a:hover{{opacity:.8}}
</style>
</helmet>
{body}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1080,"height":1350}}}}'>
class Component extends DCLogic {{
  renderVals() {{
    return {{}};
  }}
}}
</script>
</body>
</html>
'''
def save(name,s):
    open('/home/claude/cortex-posts/project/'+name,'w').write(s)
