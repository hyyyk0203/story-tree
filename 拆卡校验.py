#!/usr/bin/env python3
# 拆卡校验器 v2（12-04 14:00·16字段版·基准=爱意离港102卡实测结构·SOP v3.2终版）
import sys, json, re
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC

KEY = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=b'story-tree-salt-20261130', iterations=100000).derive(b'm7b3ascb')
POOL_PUR = ['误读维持','压力供给','反差蓄压','崩解引爆','挽留反转','终局兑现']
POOL_FAM  = ['交易族','台阶族','合理化族','告白挽留族','守望族','定罪族','宣战族','宣言族','对照族','执行族','撕裂崩解族','构陷表演族','模型依赖族','模式差族','清算族','秘密族','终局族','群体误读族','误会论族','误读族','贬闹族','轻重误读族','迟到族']
FC_MAP = {'交易族':'错认术族','台阶族':'错认术族','合理化族':'错认术族','定罪族':'错认术族','模式差族':'错认术族','群体误读族':'错认术族','误读族':'错认术族','贬闹族':'错认术族','轻重误读族':'错认术族','宣战族':'兑现术族','宣言族':'兑现术族','执行族':'兑现术族','清算族':'兑现术族','终局族':'兑现术族','对照族':'展演术族','构陷表演族':'展演术族','撕裂崩解族':'崩解术族','秘密族':'崩解术族','误会论族':'崩解术族','告白挽留族':'挽回术族','守望族':'挽回术族','模型依赖族':'挽回术族','迟到族':'挽回术族'}
POOL_LINE = ['审判线','新关系线','无法挽回线','离开线','还爱线']
POOL_PC   = ['判词类','前情推进类','回忆类','定义类','对照展示类','触发类']
POOL_PW   = ['场景前置','展示前置','物证前置']
POOL_T    = ['切断型','复走型','幸福大节点型','幸福终格型','执行型','新生活开摆型','登程型','终格宣言型','起程型']
POOL_W    = ['交易锚','仪式锚','动作锚','反应锚','宣言锚']
FIELDS16 = ['n','ch','chT','type','fc','fam','purpose','line','bS','bE','fact','mis','misBy','core','full','note']

def load(f):
    eb = open(f,'rb').read()
    return json.loads(AESGCM(KEY).decrypt(eb[:12], eb[12:], None))

def check(f):
    d = load(f)
    rows, fail = [], 0
    for c in d['cards']:
        cell = {}
        for k in FIELDS16:
            v = c.get(k)
            ok = bool(v) or v == 0 or (k == 'misBy' and v == '—')
            why = '缺'
            if k == 'purpose': ok = v in POOL_PUR; why = '池外'
            if k == 'fam': ok = v in POOL_FAM; why = '池外'
            if k == 'fc': ok = v in ('错认术族','兑现术族','展演术族','崩解术族','挽回术族') and (not c.get('fam') or v == FC_MAP.get(c.get('fam'))); why = '父类错'
            if k == 'chT': ok = v == '导语' or re.match(r'第\d+章', v); why = '格式'
            if k == 'ch': ok = isinstance(v, int); why = '非数字'
            if k == 'line': ok = v in POOL_LINE or (v and '×' in v and all(x in POOL_LINE for x in v.split('×'))); why = '池外'
            if k == 'pre':
                if not v: ok = True; why = '无前置'
                else: ok = all((p.get('pc') or p.get('c')) in POOL_PC and p.get('pw') in POOL_PW and p.get('x') for p in v); why = 'pc/pw/x池外'
            if k == 'anchors':
                if not v: ok = True; why = '无锚'
                else: ok = all(a.get('t') in POOL_T and a.get('w') in POOL_W and a.get('x') for a in v); why = 't/w/x池外'
            if k == 'core': ok = isinstance(v, list) and 1 <= len(v) <= 13
            if k == 'full': ok = isinstance(v, list) and len(v) >= 1
            if k == 'note': ok = '判定' in (v or '') or '【审核注释】' in (v or '') or '位置' in (v or '')
            if not ok: fail += 1
            cell[k] = '✓' if ok else f'✗{why}'
        rows.append((c.get('n'), cell))
    print('=' * 88)
    print(f"拆卡校验v2（16字段） · {f} · {len(d['cards'])}卡 · {'【拒过】' if fail else '【全绿可推送】'} 失败格数={fail}")
    print('=' * 88)
    print('|'.join(k.ljust(7) for k in FIELDS16))
    print('-' * 88)
    for n, cell in rows:
        print(f"卡{str(n).rjust(3)} | " + '|'.join(str(cell.get(k, '?')).ljust(7) for k in FIELDS16))
    return fail

if __name__ == '__main__':
    sys.exit(1 if check(sys.argv[1] if len(sys.argv) > 1 else 'j/data/yq/YQ09.enc') else 0)
