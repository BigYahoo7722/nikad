#!/usr/bin/env python3
"""ساخت نام کاربری و رمز ۳۲ نویسه‌ای + public/auth.json (فقط «تأییدکننده»، نه خود رمز).
استفاده:  python3 tools/make_credentials.py --out ../nikad-credentials.txt
هشدار: فایل خروجی را هرگز در مخزن نگذارید. بعد از ساخت مجدد، public/vault.json قبلی بی‌اعتبار می‌شود (حذفش کنید)."""
import os,sys,json,base64,hashlib,secrets,argparse
ALPHA='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789'   # بدون حروف شبیه هم: 0 O 1 l I
ITER=600000
def kdf(user,pw,salt):
    b=hashlib.pbkdf2_hmac('sha256',(user+'\n'+pw).encode('utf-8'),salt,ITER,64);return b[:32],b[32:]
def make():
    u=''.join(secrets.choice(ALPHA) for _ in range(32));p=''.join(secrets.choice(ALPHA) for _ in range(32));salt=secrets.token_bytes(16);_,chk=kdf(u,p,salt)
    return u,p,{'v':1,'kdf':'PBKDF2-SHA256','iter':ITER,'salt':base64.b64encode(salt).decode(),'check':base64.b64encode(hashlib.sha256(chk).digest()).decode()}
if __name__=='__main__':
    ap=argparse.ArgumentParser();ap.add_argument('--out',required=True);ap.add_argument('--public',default=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public'));a=ap.parse_args()
    u,p,auth=make();json.dump(auth,open(os.path.join(a.public,'auth.json'),'w'),indent=1)
    open(a.out,'w',encoding='utf-8').write('نام کاربری:\n'+u+'\n\nرمز عبور:\n'+p+'\n\nاین فایل را هرگز در گیت‌هاب نگذارید. در یک مدیریت‌کننده‌ی رمز نگه دارید.\n');os.chmod(a.out,0o600)
    print('ساخته شد. auth.json نوشته شد و اطلاعات ورود در',a.out,'ذخیره شد.')
