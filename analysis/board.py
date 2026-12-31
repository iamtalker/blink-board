import sys,random
from collections import Counter
L='ㄱ ㄲ ㄴ ㄷ ㄸ ㄹ ㅁ ㅂ ㅃ ㅅ ㅆ ㅇ ㅈ ㅉ ㅊ ㅋ ㅌ ㅍ ㅎ'.split()
V='ㅏ ㅐ ㅑ ㅒ ㅓ ㅔ ㅕ ㅖ ㅗ ㅘ ㅙ ㅚ ㅛ ㅜ ㅝ ㅞ ㅟ ㅠ ㅡ ㅢ ㅣ'.split()
T=[''] + 'ㄱ ㄲ ㄳ ㄴ ㄵ ㄶ ㄷ ㄹ ㄺ ㄻ ㄼ ㄽ ㄾ ㄿ ㅀ ㅁ ㅂ ㅄ ㅅ ㅆ ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ'.split()
S={x[0]:x[1:] for x in 'ㄲㄱㄱ ㄸㄷㄷ ㅃㅂㅂ ㅆㅅㅅ ㅉㅈㅈ ㄳㄱㅅ ㄵㄴㅈ ㄶㄴㅎ ㄺㄹㄱ ㄻㄹㅁ ㄼㄹㅂ ㄽㄹㅅ ㄾㄹㅌ ㄿㄹㅍ ㅀㄹㅎ ㅄㅂㅅ ㅒㅑㅣ ㅖㅕㅣ ㅘㅗㅏ ㅙㅗㅐ ㅚㅗㅣ ㅝㅜㅓ ㅞㅜㅔ ㅟㅜㅣ ㅢㅡㅣ'.split()}  # 이름으로 쓴 자모는 파이썬이 다른 글자로 바꾸므로(NFKC) 문자열로 적음
C='ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ'; W='ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣㅐㅔ'
def jamo(s):
    o=[];n=0
    for ch in s:
        i=ord(ch)-0xAC00
        if 0<=i<11172:
            n+=1
            for j in (L[i//588],V[i%588//28],T[i%28]): o+=S.get(j,j)
    return o,n
def cost(sents,cr,vr,alt):
    # cr, vr: 자음 줄과 모음 줄. alt: 자음 다음에는 모음 줄부터 읽음
    pos={}
    for first,rows in (('c',cr+vr),('v',vr+cr)):
        for r,row in enumerate(rows,1):
            for c,x in enumerate(row,1): pos[first,x]=r+c
    t=n=0
    for js,k in sents:
        prev=None; n+=k
        for x in js:
            t+=pos['v' if alt and prev and prev in C else 'c',x]; prev=x
    return t/n
def opt(sents,letters,shape,cnt):
    # shape: 줄마다 칸 수. 많이 나오는 자모를 (줄+칸)이 작은 자리에 둔다
    cells=sorted((r+c,r,c) for r,w in enumerate(shape,1) for c in range(1,w+1))
    rows=[['']*w for w in shape]
    for (_,r,c),x in zip(cells,sorted(letters,key=lambda x:-cnt[x])): rows[r-1][c-1]=x
    return [''.join(r) for r in rows]
def parts(n,m=None):
    m=m or n
    if n==0: yield []
    for i in range(min(n,m),0,-1):
        for p in parts(n-i,i): yield [i]+p
if __name__=='__main__':
    lines=[l.rstrip('\n').split('\t')[2] for l in open(sys.argv[1],encoding='utf8')]
    d=[jamo(s) for s in lines]; d=[x for x in d if x[1]]
    random.Random(1).shuffle(d); h=len(d)//2; tr,te=d[:h],d[h:]
    cnt=Counter(x for js,_ in tr for x in js); tot=sum(cnt.values())
    print(len(d),'문장',sum(n for _,n in d),'글자; 자모/글자',tot/sum(n for _,n in tr))
    print(' '.join(f'{x}{c/tot*100:.1f}' for x,c in cnt.most_common()))
    ga=['ㄱㄴㄷㄹㅁ','ㅂㅅㅇㅈㅊ','ㅋㅌㅍㅎ'],['ㅏㅑㅓㅕㅗ','ㅛㅜㅠㅡㅣ','ㅐㅔ']
    print('가나다, 늘 위부터',cost(te,*ga,False)); print('가나다, 번갈아',cost(te,*ga,True))
    small=tr[:1500]; best=[]
    cs=[p for p in parts(14) if 2<=len(p)<=5 and p[0]<=7]; vs=[p for p in parts(12) if 2<=len(p)<=5 and p[0]<=7]
    # 줄 수가 섞임 비용을 정하므로 모음 줄 모양을 고정해 가며 좋은 것만 남긴다
    v0=opt(tr,W,[5,4,3],cnt); cc=sorted(cs,key=lambda p:cost(small,opt(tr,C,p,cnt),v0,True))[:6]
    c0=opt(tr,C,cc[0],cnt); vv=sorted(vs,key=lambda p:cost(small,c0,opt(tr,W,p,cnt),True))[:6]
    for a in cc:
        for b in vv:
            A,B=opt(tr,C,a,cnt),opt(tr,W,b,cnt); best.append((cost(tr,A,B,True),A,B))
    best.sort(key=lambda x:x[0])
    for v,A,B in best[:4]: print('빈도, 번갈아',cost(te,A,B,True),A,B)
    A,B=best[0][1:]; print('같은 판, 늘 위부터',cost(te,A,B,False))
    # 가나다순을 지키되 자주 쓰는 자모를 앞줄로
    from itertools import accumulate
    def orderrows(R,al): return [''.join(sorted(r,key=al.index)) for r in R]
    print('줄 안은 가나다순',cost(te,orderrows(A,C),orderrows(B,W),True),orderrows(A,C),orderrows(B,W))
