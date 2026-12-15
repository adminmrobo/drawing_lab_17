# 실전 연습장 미션 판정 점검 (로컬 서버 8765번 필요). 직접 조작하기 전에는 미션이 판정되지 않아야 하고, 조작하면 판정돼야 한다.
import asyncio
from playwright.async_api import async_playwright
async def setr(page,sc,name,v):
    await page.evaluate("([sc,n,v])=>{const e=document.querySelector('#'+sc+' [name=\"'+n+'\"]');if(e.type==='checkbox'){e.checked=v;}else e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));}",[sc,name,v])
async def done(page,sc): return await page.evaluate("sc=>[...document.querySelectorAll('#'+sc+' .missions li')].map(l=>l.classList.contains('done'))",sc)
CBS=['teeth','tear','tear2','sweat','pale','gloom','hl0','vein','shake','noseWr','asym']
TARGETS={'irrit':dict(bIn=-0.5,bGap=0.6,open=0.65,gx=0.6,mC=-0.35,mO=0.05,asym=True,vein=True),
 'wail':dict(bIn=1,bGap=0.6,open=0.05,gx=0,mC=-0.8,mO=1,teeth=True,tear2=True),
 'shock':dict(bIn=0.8,bGap=0,open=1.3,gx=0,mC=0,mO=0.55,hl0=True,pale=True,gloom=True),
 'loathe':dict(bIn=-0.5,bGap=0.6,open=0.55,gx=0.5,mC=-0.6,mO=0.2,noseWr=True,asym=True,teeth=True)}
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        page=await b.new_page();await page.route('**/fonts.g*/**',lambda r: r.abort())
        errs=[];page.on("pageerror",lambda e: errs.append(str(e)))
        await page.goto("http://localhost:8765/practice/index.html#assemble");await page.wait_for_timeout(800)
        r0=await done(page,'assemble');print('assemble before',r0);ok&=not any(r0)
        for t,vals in TARGETS.items():
            await setr(page,'assemble','target',t)
            for n in CBS: await setr(page,'assemble',n,vals.get(n,False))
            for n,v in vals.items():
                if n not in CBS: await setr(page,'assemble',n,v)
        r=await done(page,'assemble');print('assemble after',r);ok&=all(r)
        await page.click('.tabs button[data-t=guess]')
        r0=await done(page,'guess');print('guess before',r0);ok&=not any(r0)
        for _ in range(60):
            ans=await page.get_attribute('#guess .g1','data-ans')
            await page.click(f'#guess [data-e={ans}]');await page.wait_for_timeout(650)
        r=await done(page,'guess');print('guess after',r);ok&=all(r)
        await page.click('.tabs button[data-t=workshop]')
        r0=await done(page,'workshop');print('workshop before',r0);ok&=not any(r0)
        for vals in (dict(emo='smile',level='2',upper='soft',lower='closed',body='still',who='fix',frame='bust'),dict(emo='irrit',level='5',upper='low1',lower='side',body='arms',who='fix',frame='bust')):
            for n,v in vals.items(): await setr(page,'workshop',n,v)
        r=await done(page,'workshop');print('workshop after',r);ok&=all(r)
        await page.click('.tabs button[data-t=desk]')
        SYM=['조용한 미소','그냥 놀란','김이 나고','고개를 푹','그냥 웃는','미간만','동그랗게','아이처럼']
        CA=['② 세기가 너무 큼','④ 하이라이트·창백 없음','② 세기가 너무 큼','③ 시선이 아래로','③ 눈썹 八자 없음','① 계열이 다름(분노)','④ 입이 아래로 당겨지지 않음','⑤ 고정값·나이 흔들림']
        r0=await done(page,'desk');print('desk before',r0);ok&=not any(r0)
        for _ in range(60):
            sym=await page.text_content('#desk .sym');k=[i for i,s in enumerate(SYM) if s in sym][0]
            await page.click(f"#desk .deskopts button:text-is('{CA[k]}')");await page.wait_for_timeout(560)
        r=await done(page,'desk');print('desk after',r);ok&=all(r)
        await page.goto("http://localhost:8765/practice/sheet.html");await page.wait_for_timeout(600)
        n=await page.evaluate("document.querySelectorAll('.tsheet .tcut').length");print('sheet cells',n);ok&=n==27
        await page.click('[data-mode=sample]');await page.wait_for_timeout(200)
        t=await page.text_content('.tsheet');good='통곡' in t and '미소' in t;print('sheet sample',good);ok&=good
        print('errors',errs);ok&=not errs
        await b.close()
    print('미션 점검 통과' if ok else '미션 점검 실패')
asyncio.run(main())
