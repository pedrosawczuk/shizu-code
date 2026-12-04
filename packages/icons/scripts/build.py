"""Rebuild the icons from <design dir>/icons.json.

    python packages/icons/scripts/build.py <path to the generate-icons build.py> <design dir>

Code goes to packages/icons/src (src/motion is hand-written and left alone);
SVGs, sprite, CSS, manifest, catalog and README go to <design dir>.
"""
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile

PKG = pathlib.Path(__file__).resolve().parents[1]
ROOT = PKG.parents[1]
HAND = '## Shizu Code:'  # README from this heading on is written by hand


def swap(text, old, new):
    assert old in text, 'generator output changed, not found: ' + old
    return text.replace(old, new)


if len(sys.argv) != 3:
    sys.exit(__doc__)
DESIGN = pathlib.Path(sys.argv[2]).resolve()

with tempfile.TemporaryDirectory() as tmp:
    out = pathlib.Path(tmp)
    subprocess.run([sys.executable, sys.argv[1], str(DESIGN / 'icons.json'), '--out', tmp, '--framework', 'react-native'], check=True)

    base = out / 'src' / 'create-icon.tsx'
    base.write_text(swap(base.read_text('utf-8'), '(palette.light.default as Record<string, string>)[tone]', 'palette.light.default[tone]'), 'utf-8', newline='\n')
    # module-level render function: no component is declared inside the factory (lint: noComponentHookFactories)
    code = base.read_text('utf-8')
    start = code.index('export function createIcon(')
    head, factory = code[:start], code[start:]
    signature = factory[:factory.index(chr(10))]
    body = factory[factory.index('    const t: ToneResolver'):factory.index(chr(10) + '  })' + chr(10) + '  Component.displayName')]
    render = ['function renderIcon(', '  render: (t: ToneResolver) => React.ReactNode,', '  { size = 24, color, colors, title, children, ...props }: IconProps,',
              '  ref: React.ForwardedRef<Svg>,', ') {', body, '}']
    make = [signature, '  return Object.assign(React.forwardRef<Svg, IconProps>(renderIcon.bind(null, render)), { displayName })', '}']
    base.write_text(head + chr(10).join(render + [''] + make) + chr(10), 'utf-8', newline=chr(10))
    for code in (out / 'src').rglob('*.ts*'):  # the project keeps code without comments
        code.write_text(re.sub(r'(?m)^[ 	]*/\*\*.*?\*/[ 	]*' + chr(10), '', code.read_text('utf-8')), 'utf-8', newline=chr(10))
    icons = sorted((out / 'src' / 'icons').glob('*.tsx'))
    for icon in icons:  # named exports only (lint: noDefaultExport)
        text, n = re.subn(r'\nexport default \w+\n', '', icon.read_text('utf-8'))
        assert n == 1, icon.name
        icon.write_text(text, 'utf-8', newline='\n')

    shutil.rmtree(PKG / 'src' / 'icons', ignore_errors=True)
    shutil.copytree(out / 'src' / 'icons', PKG / 'src' / 'icons')
    for name in ('create-icon.tsx', 'index.ts'):
        shutil.copy(out / 'src' / name, PKG / 'src' / name)
    shutil.rmtree(DESIGN / 'svg', ignore_errors=True)
    shutil.copytree(out / 'svg', DESIGN / 'svg')
    for name in ('sprite.svg', 'icons.css', 'manifest.json', 'catalog.html'):
        shutil.copy(out / name, DESIGN / name)

    new = (out / 'README.md').read_text('utf-8')
    old = (DESIGN / 'README.md').read_text('utf-8')
    head = old[:old.index('## Use')]
    table = new[new.index('## Icons'):new.index('## Regenerate')]
    keep = old[:old.index('## Icons')][len(head):]
    (DESIGN / 'README.md').write_text(head + keep + table + old[old.index('## Regenerate'):], 'utf-8', newline='\n')
    assert HAND in old

subprocess.run('pnpm exec biome check --write packages/icons', cwd=ROOT, shell=True, check=True)
print('ok', len(icons), 'icons')
