"""Tells the search engines of the IndexNow group (Bing, Yandex, Naver, Seznam, Yep) which pages exist. The key file lies next to the pages, so it is valid for this folder."""
import json,re,glob,os,urllib.request,urllib.error
D=os.path.dirname(os.path.abspath(__file__)); k=[os.path.basename(f)[:-4] for f in glob.glob(D+'/*.txt')][0]; U='https://mizainsa.github.io/lawwin-matwiyat/bahth/'
L=re.findall(r'<url><loc>([^<]+)</loc>',open(D+'/sitemap.xml').read()); print(len(L),'pages')
for h in ('api.indexnow.org','www.bing.com','yandex.com','searchadvisor.naver.com','search.seznam.cz','indexnow.yep.com'):
    try:
        r=urllib.request.urlopen(urllib.request.Request(f'https://{h}/indexnow',data=json.dumps(dict(host='mizainsa.github.io',key=k,keyLocation=f'{U}{k}.txt',urlList=L)).encode(),headers={'Content-Type':'application/json; charset=utf-8'}),timeout=60); print(h,r.status)
    except urllib.error.HTTPError as e: print(h,e.code,e.read()[:200])
    except Exception as e: print(h,e)
