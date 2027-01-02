"""Writes the RSS files that Pinterest reads (its own tool: Settings > Create Pins in bulk > Auto-publish). Runs once a day by .github/workflows/pins.yml, needs no key.
pins.json: feeds = {name: {board, start, per_day, items:[{id,t title,i picture,d text,l link}]}}. Every day some more items appear (oldest first), the last 40 stay in the file. Items with a field `on` come out on that day (American books).
When all are out the row starts again, at the earliest 120 days after its start; then the address of the link gets another number, so that Pinterest takes it as new."""
import json,os,sys,datetime as D,math
from xml.sax.saxutils import escape as X
H=os.path.dirname(os.path.abspath(__file__))+'/'; now=D.datetime.now(D.timezone.utc)+D.timedelta(hours=3); today=now.date()
if len(sys.argv)>1: today=D.date.fromisoformat(sys.argv[1])
if len(sys.argv)<2 and os.environ.get('GITHUB_EVENT_NAME')=='schedule':   # the clock of GitHub is late, so the workflow tries every hour: the first one that runs writes the lists of the day, the others stop here
    old=open(H+'color.xml').read() if os.path.exists(H+'color.xml') else ''
    if f'<lastBuildDate>{now:%a, %d %b %Y}' in old: print('done today'); sys.exit(0)
def write(name,f,out,st):
    it=''
    for d,r,x in reversed(out):
        day=D.datetime.combine(st+D.timedelta(days=d),D.time(9)); link=x['l']+'?utm_source=pinterest&utm_medium=social&utm_content='+x['id']+(f'-{r+1}' if r else '')
        it+=f"<item><title>{X(x['t'])}</title><link>{X(link)}</link><guid isPermaLink=\"false\">{X(x['id'])}-{r+1}</guid><pubDate>{day:%a, %d %b %Y %H:%M:%S} +0300</pubDate><description>{X(x['d'])}</description><enclosure url=\"{X(x['i'])}\" length=\"0\" type=\"image/jpeg\"/></item>\n"
    open(H+name+'.xml','w').write(f'<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>{X(("Lawwin Kids: " if name.startswith(("us-","s-en")) else "لوّن كيدز: ")+f["board"])}</title><link>{"https://mizainsa.github.io/lawwin-matwiyat/bahth/" if name.startswith("s-") else "https://lawwinkids.com/"}</link><description>{X(f["board"])}</description><language>{"en" if name.startswith(("us-","s-en")) else "ar"}</language><lastBuildDate>{now:%a, %d %b %Y %H:%M:%S} +0300</lastBuildDate>\n{it}</channel></rss>\n'); print(name,len(out))
for name,f in json.load(open(H+'pins.json'))['feeds'].items():
    if 'on' in f['items'][0]:   # every item has its own day; again after 364 days
        S=[(D.date.fromisoformat(x['on'])+D.timedelta(days=364*r),r,x) for x in f['items'] for r in range(5)]; S=sorted((s for s in S if s[0]<=today),key=lambda s:(s[0],s[2]['id']))[-40:]; st=D.date.fromisoformat(f['start'])
        write(name,f,[((d-st).days,r,x) for d,r,x in S],st); continue
    L=f['items']; st=D.date.fromisoformat(f['start']); n=(today-st).days+1; k=f['per_day']; turn=max(math.ceil(len(L)/k),120); out=[]
    for d in range(max(0,n-60),max(0,n)):
        r,q=divmod(d,turn); a,b=math.floor(q*k+1e-9),math.floor((q+1)*k+1e-9)
        for j in range(a,min(b,len(L))): out.append((d,r,L[j]))
    write(name,f,out[-40:],st)
