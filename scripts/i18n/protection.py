"""Pure helpers: translate whole phrases while preserving literal protocol values."""
import collections
import re
import unicodedata

# ASCII letter boundaries allow a protected symbol directly adjacent to CJK text.
# Longest terms first; exact original spelling is restored after translation.
import json
from pathlib import Path
PROTECTED = re.compile(json.loads((Path(__file__).resolve().parents[2]/'src/i18n/protection-pattern.json').read_text(encoding='utf-8'))['pattern'],re.IGNORECASE)


def tokens(value):
    return collections.Counter(m.group(0) for m in PROTECTED.finditer(value))


def words(text):
    return ''.join(c if unicodedata.category(c)[0] in 'LMN' or c == '_' else ' ' for c in unicodedata.normalize('NFC', text).lower()).split()


def repeated(text):
    a = words(text)
    for n in range(1, min(12, len(a)//3)+1):
        for i in range(len(a)-3*n+1):
            if a[i:i+n] == a[i+n:i+2*n] == a[i+2*n:i+3*n]:
                return True
    return False


def char_loop(text):
    return any(unicodedata.category(m.group(1))[0] in 'LM' for m in re.finditer(r'(.)\1{11,}',text))


def quality_issue(source, result):
    if not isinstance(result, str) or not result.strip(): return 'empty'
    if len(result) > max(60,len(source)*5+20): return 'expansion'
    if repeated(result) and not repeated(source): return 'repetition'
    if char_loop(result) and not char_loop(source): return 'character-loop'
    return None


def valid(source, result):
    return not quality_issue(source,result) and tokens(source) == tokens(result)


def _code(i):
    # Alphabetical markers avoid accidental number translation.
    return 'ZXQ' + chr(65 + i // 676 % 26) + chr(65 + i // 26 % 26) + chr(65 + i % 26) + 'QXZ'


def translate_protected(source, engine):
    if not source.strip():
        return None
    # A bare protocol symbol/address has no linguistic content.
    if PROTECTED.fullmatch(source):
        return source
    direct = engine(source).strip()
    if valid(source, direct):
        return direct
    marks = []
    def mask(match):
        marker = _code(len(marks))
        if marker.lower() in source.lower():
            raise ValueError('Marker collision')
        marks.append((marker, match.group(0)))
        return marker
    masked = PROTECTED.sub(mask, source)
    if not marks:
        return None
    result = engine(masked).strip()
    for marker, original in marks:
        # Permit case/spacing differences introduced by tokenization, not edits.
        pattern = re.compile(r'\s*'.join(map(re.escape, marker)), re.IGNORECASE)
        if len(list(pattern.finditer(result))) != 1:
            return None
        result = pattern.sub(lambda _: original, result, count=1)
    if re.search(r'Z\s*X\s*Q|Q\s*X\s*Z', result, re.IGNORECASE):
        return None
    return result if valid(source, result) else None
