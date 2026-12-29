/* Gekozen foto's voor "Wie zingt dit?" (gezichten.js). Nummers zijn bestanden op Wikimedia Commons (pageid, basis 36); bij artiesten na de punt het jaar van de foto min 1930.
   Alles is op een overzicht bekeken: geen kinderen, geen groepen bij personages, geen verkeerde naamgenoten. Foto weg? Haal het nummer uit de lijst. */
'use strict';
const PIN_C = {
"elsa":"okwfa.k5k0q.1f6bdm.kkdz2.vqr35.vqjdy.oxvel.2z4mrf.jr2z7.orkdf",
"anna":"okvgo.p047w.jzkv5.ovjcv.t5k5l.1umwa7.k5k01.mx47n.t5k6g.ph5mr",
"rapunzel":"j0952.j0958.orke1.14cd49.k16kr.kg2mg.p170m.kg2mk.1eewyp",
"ariel":"2gjo9z.170d93.25evi2.pro8d.ojovk.31ddbm.ph5jd.1f2dns.31ddc5.ttvnx",
"belle":"vqgob.16a4ul.pndix.p9ucy.v6n6w.2i8nv8.oi63t.p173d.vjtya.c6vl6.qe9ov.wnfsj",
"jasmine":"2yf9x4.qha3p.2jqpub.p9ud6.p170l.qisbw.2jqpyh.18u6us.2z4mrq",
"ursula":"15x4ka.ozqz8.1r8hse.1dgzdd.2wmbon.2n1ptm.1uvgig.x1g9a",
"aladdin":"10dju7.k16j2.k16j5.1b5eih.1b5eii.ph5lg",
"maleficent":"vkf3k.2i91jp.njhcg.vqr2v.qiyf4.2i91ji.oxv8k.kvjdm.39gbsn",
"cruella":"209wqi.209vb3.2f4fra.q9g8a.tutng.2dprgk.30u7tg",
"tinkerbel":"k16k8.24y37p.k16kv.q0evf.qs8rg.ttvoi.209z3u",
"peterpan":"24yoje.jvyhg.1gcvkm.1f2dnq.2f20gb.2ebiho.2ebikf",
"cheshire":"1b1uqq.1cv46d.pro6q.1b1ufw",
"esmeralda":"wow3s.wow4g.vqjua.vqjub.q0g8q.jvyhh.24ze03.kvglf",
"olaf":"kvjgo.1g335a.1g3357",
"petemoei":"k16ee.20a1mr.swp58.3bctg9",
"gaston":"p9ozb.p9p5v.m1k2n",
"lumiere":"2i910g.2nuvlj.38vqvl.2i910h",
"jafar":"2i06xs.p173m.2odag0",
"alice":"jxrvi.qo5u9.37qcyk.oaqal.yp0rh.ppnpt.36h34q.37asm1.2ln0by.2eyd9d.yvoot",
"jack":"vakhn.1rfhpk.ph63q.2f1zvs.osry5",
"sally":"jvu4z.36h5qa.qylyq.prosq.10zet4.20a1p4.oxvga.njmve",
"oogie":"2f1la4.209vdh.2app06.tnrct.1b5egy.2xpcvt.2xoahv.23mxa2",
"kuzco":"2f1zqb.1al3fn.1akyso.oscyv.22wpcj.2yp0su",
"jane":"p9p5o.p9ozq.15x4ob",
"vanellope":"1f2duj.kg2ix.qhghv.p9p5k",
"winifred":"2boo6g.2boo6i.oihpg",
"woody":"ph5l2.209oum.1al1h4.1al08s",
"buzz":"jvyl0.osn21.osn23.1ze4v2.2ehgp1.1zchns",
"jessie":"k6yd0.1epa8w.1brrzx.jvyhp",
"giselle":"kg2e3.p9ud7.kg2e2",
"mulan":"mx4kf.dtfkc.osn9d",
"pocahontas":"2yfa1s.mx4tz.1f2dnu.ttv7a.2r4190.mx4u8",
"tiana":"ph696.10zet6.jvvo2.jw0u5",
"merida":"jvtjk.ojoxp.ojoxs.c6w8a.2okv0e.oeooe.oxvbo.k16gw",
"megara":"p9ucu.njmxw.15x4sj.15x3t8.p7wxa",
"hercules":"209wot",
"hades":"orh14.q0evm.qrgp0",
"mirabel":"25v1s8.25v1s4",
"maui":"10zet2.1acveg",
"facilier":"q0esk.ytvrk",
"simba":"103qks",
"genie":"1akvzd.vqimm",
"sneeuwwitje":"njmtv.209z3e.oae35.2i8gda.oae36.ovjch.p9ud1.p9udd.qqqw0.2xeg86.25hnrh.k16iy",
"assepoester":"1ehbwu.p9ud9.1rnm5k.neb8q.1mw0kg.1mw0kj.1w02y.3ana2t.jzjnb",
"doornroosje":"2i91jq.io1xy.okvg7.2i91jj.io1y4.23yvy4.tret3.ttvi1.geyco.1ehbwt",
"hoedenmaker":"2f1itd.vqhq3.jxrym.osrya.kg0ai.209viq.8s5la.2f1iu0.3bcth2.12b0ky.e61s3",
"koningin":"tutkh.m1k0h.ytvpi.jizfa.1au7j1",
"haak":"pcauu.1assti.2f4ra9",
"harten":"vqhpz.vqi0y.380qia.mx4ql",
"pinokkio":"2n8f3q",
"vaiana":"y2ife.1au7iy.2jzlmm.1eaf0g",
"minnie":"p3stz.16wnzh.esws3.z5s7i",
"kristoff":"kke2e",
"flynn":"24y2y5.jvypm",
"hans":"v614a",
"stiefmoeder":"ytvo3.1xld7o.1dtlp4",
"mask":"tutkp.2i06xj.14g36h.tutkq.vqfhq.1au5pv.1au5px",
"marilyn":"gfw5a.78mrz.10mn0",
"beetlejuice":"qs8u7.p0sul.2jacjn.5yk9s",
"edward":"qcvfz.jvvqz.2ml6m4.2fir4l.q2cyl",
"wednesday":"veuad.2v9vsb.209p9m.2f415a.ovj92",
"joker":"1eyg29.2k7k6u.2j11ou.1ekfow.1tkxh1.2jpo6y.2ztank.1g0lhh",
"poppins":"1zcg2s.zgl4s.gbq2f.1imksw",
"elphaba":"ppnoo.ovjbf",
"glinda":"ph6fs.14stqv.37e3uu.37e3uv",
"dorothy":"25ugyr.3740rl.os71u",
"vogel":"2jptuh",
"frank":"e874b.qcv9m",
"cats":"qe5dv.qhgb2.osrji",
"jessica":"k58pv.k16hb.k4woh.jvx9w.ppnpp.ojov7",
"phantom":"20bafr",
"wonka":"15x3sg.geyf6",
"rumi":"32pkx9.2yc95d.37qf56.2yr1fn",
"mira":"2yelkf",
"zoey":"2xwrww.2yelkd",
"shrek":"qs8ua",
"fiona":"48594.jvvnz",
"megamind":"6jbrd.37qf6e",
"bowser":"2i93jh.1xkhaz",
"peach":"2r494f.qylxy.2i0mxy.15n4gm.2i0my6",
"mario":"1462m3.1bg2zb.v613m.pzjr6",
"luigi":"26vxht.tutkt.15n4gl",
"spongebob":"muy3s",
"patrick":"27r7rh",
"kermit":"15x3td.2xmgcz",
"piggy":"311l40.enisu",
"grinch":"2muokw.2muoks.1dbn90.23u9vx.1q0d0o",
"smurfin":"24c9be",
"popeye":"31mceg",
"minion":"2bgfe0.zr100.15wq6j.z5s9a.p7wxb.qylxt",
"sparrow":"2f4r9u.wnfa2.12n9gi.1xkha5.1mw4k0.1mw4kb.lelk0",
"judy":"1rfhpv.ttv81.19fb0s",
"nick":"v614s",
"kim":"2i7z43.1v4tzz.3alhx2.15x4jc.1mppcv",
"barbie":"380qgd",
"plop":"rvwhp.28jmm",
"piet":"c2kv2.c2kvx.2ad9c5",
"mindy":"1wngi8.6md7l.6md7z",
"samson":"3a2cm",
"vader":"1uvgz9.10vijo.16ahxv.p0suv",
"marceline":"19bk4t.k6yc3.ge8v1.2n3fjj",
"bubblegum":"1opz17.1f2czp.10djy8.3b42lw.z5s8y",
"coraline":"2dzn1g",
"baymax":"1vcnyt.pjw8n.2a3dyd.209z5e",
"sulley":"pzjr5",
"elastigirl":"p170p.2i4w5z.1aksvm",
"ken":"2b7wof",
"jareth":"tgymb.1pm3uj.dwkfm.pro4t.qcvd9",
"emily":"209z42.2f4fr6.36e8qf.r3njh.1du7m5.v6nc5"
};
const PIN_A = `
Robbie Williams|6eu3v.24,1h8nia.2a
Enrique Iglesias|2f6nbw.26,104fdm.2d
Ricky Martin|1v8zk7.21,7wzjh.28,khw27.2c,1tsojr.1y
Mika|c6866.28,i40zu.2a,21uwpk.2a,xprum.2e
James Morrison|a9gpu.27,a9gq5.27,1hae9r.2a
Michael Bublé|312jr.26,rghv7.29,rghvc.29
Lenny Kravitz|1hb0g3.1y,2hft7j.28
Ronan Keating|atilj.2a,erbdv.2a
Paolo Nutini|qur1g.28,v5ce2.2c,v5ce4.2c,v5ce6.2c
Shaggy|2tdri.24,dz481.27,2c0khm.2h,2telz.24
Jamie Cullum|ayk3z.23,c6rx.24,qt35n.2d,14wnkw.2g
Gavin DeGraw|1z9lo.23,45r21.27,18ivgh.2g
Daniel Powter|wd1mh.2b,1e8sl,gh4wc.2b
Justin Timberlake|3dbdsl.28,3dbds9.28,4apie.27
James Blunt|5w3ms.25,v35yt.25,v35zl.25,v36lz.25
Will Young|2if9nd.2e,ckb2k.29,4nhpk.26
Gareth Gates|1mtkbf.29
Marc Anthony|18b4r1.28,aqdvj.28
Lou Bega|4blyb.27,4bm0x.27,4bm4u.27,4bm5e.27
Seal|1l9u5y.2a,1l9u73.2a,6r90w.28,1l9u0p.2a
Moby|1vm1ge.27,3ef81f.27,3ef843.27,10dvm.22
Craig David|9rpbj.26,153l58.2g,16dor1.2g,14wft6.2g
Gary Barlow|abpx8.27,h7rka.2b,h7rkc.2b,12z8rf.2f
Nick Carter|2onaqw.2n,1a75re.24,1jj01.24,98mbm.29
Eros Ramazzotti|1yaa4d.2d,1yaa70.2d,4db96.27
Andrea Bocelli|2eg2kr.2h,2jwc9x.2f,2jwcab.2f,27vxvw.2f
Juanes|1ycrz.25,50275.26,7kfxp.24,e8dw3.2a
Josh Groban|2x9zl.26,3z3lr.25,3z3lt.25
John Lennon|1zl4wf.13,2e2vg8.13,2ema5y.18,q9n2h.13
Paul McCartney|30w8zq.13,1k51fj.1e,31pce3.1q,317tgt.13
George Harrison|1rclu3.18,2e2vi7.18,rv50.18
Ringo Starr|3zlwz.y
Cat Stevens|3dvlix.16,20wnjn.16,3dzmwn.1a,ygkzv.11
Van Morrison|2qbcr.25,pek7o.2d
Neil Young|vhj01.14,4637u.1u
Paul Simon|2427qw.1d,1tpwr3.1k,36cu0s.1j,2107xm.1k
Eric Clapton|g5hss.1a,2torpl.15,2gbsi0.2l
Jimi Hendrix|2w9i6s.11,2j2iu2.11,2mhara.12,wu04v.12
Donovan|1qtjs1.10
Leonard Cohen|wford.1m,3650mm.1m,34c4qq.1m
Barry Manilow|s71r.1d,b5ly7.19,2gqlaw.1j
Mick Jagger|3c55j9.2g,3dx05l.1g,3dx01w.z
Lou Reed|3dy2cf.1b,326ego.10,i7jw9.1b
Iggy Pop|2jygy.1l,1yayg3.24,16hzvz.22,2jyhv.26
Bob Marley|39p1y5.1a,2soyr3.1a,2dhznr.1b
Jimmy Cliff|2yiygp.2a,dhlaf.2a,dhlld.2a,dhlvc.2a
Julio Iglesias|13zbtx.14,2bpdeb.2e,2fjuw.26
Demis Roussos|mnmcp.2b,i7xnj.2b,1rf1y2.17
Art Garfunkel|heo53.2b,1c6vgf.2h
Gilbert O'Sullivan|1423nb.16,1423jz.16
Frank Zappa|2k65yh.14,38l9wd.14,227d8i.14,hagfi.17
Isaac Hayes|3e1liv.16,3e1lhg.17,3e1lhq.17,3e1ljx.15
Al Green|2e93jm.15,2mety8.19,ip13k.17,131irl.15
Bill Withers|1gxopw.15,df18d.1a
Curtis Mayfield|2yfhcn.17,5u3ez.16,1rrn3.24
Udo Jürgens|1y9abr.12,15g0n7.17,13101y.12,1473gp.y
Albert Hammond|r6wui.2b,270ebu.2g,b5u01.25,126l1v.2f
Leo Sayer|2jp902.2h,1axfd0.2h,akylw.18,akyly.18
Rod Stewart|g4hvc.15,2b8brk.1i,btqln.16
Janis Joplin|38j6qb.13
Dusty Springfield|2032wb.z,g1k3v.11,g61n4.10
Nancy Sinatra|h9r50.11,g423u.15
Joni Mitchell|2exgyf.18,4s559.18,1vi06a.2j,256ks9.2l
Carly Simon|olov8.1c,hqx2v.1c,294jce.1n
Sandie Shaw|36gn73.11,bxdd1.11,2b7vcn.11,130q7x.11
Petula Clark|hc1h4.u,xm4h6.u,16fcnw.u
Cilla Black|laufp.14,1vst68.15,2mq9oz.1g
Marianne Faithfull|3nldq.27,3nlds.27,j7whj.25
Carole King|2e4kvq.15,1g0hu8.2h
Linda Ronstadt|2se5ou.1a,1kzbvm.1a,274wqa.18,2eeafi.1a
Roberta Flack|yv4w7.17,m5eme.15,z3r3r.1a,2qw30v.1e
Nina Simone|3a0pov.13,hes61.z,k5gq3.z,1iqfec.z
Joan Baez|2xpvnd.w,3jg3v.27,28rr2y.2e,qqzun.28
Dolly Parton|3a19dr.14,3a169s.1b,39zj8n.14,39zbb1.1b
Diana Ross|ohoyh.1f,308xr7.1f,iq5tz.1a,ok8pj.1g
Cher|19em7v.10,2oj05u.1o,2oou3r.1x,2oj09i.1o
Debbie Harry|2p8pzw.2m,3cw8mh.1g,2lrt9w.2m,1je0o9.29
Stevie Nicks|23j51d.1b,2y9zqh.1b,11irzf.1e,1hm9yp.1e
Patti Smith|2gsjlv.1c,hmij.1a,c6jhd.1c,1qfmgz.1c
Mariska Veres|vnj04.14,1vv658.14,20wo5r.16,1sh5k0.2j
Suzi Quatro|anova.17
Gloria Gaynor|majqc.1a,32ise6.2n,1k7o6r.2a,25unfn.2c
Donna Summer|1n4aft.1e,1n5r9v.1b,2rrpq0.1j,1reowe.1j
Barbra Streisand|3dqq7h.13,3dqq8k
Aretha Franklin|w2rsy.11,16opx3.12,s3mok.27,g1l0k.11
Tina Turner|2oqpkb.1j,14gagp.1o,vgc4r.27,3ashqe.1k
Shakira|9ssx1.29,59qu2.26,67dpv.26,azpbg.28
Jennifer Lopez|imvx.24,9k7lo.29,2d6n0n.2c
Daddy Yankee|1iovgr.2d,2h69mg.2j,2h69tz.2j
Luis Fonsi|ybd5f.2d,1j4wgp.27
Bad Bunny|31hzzj.2n,1gyb91.2h
J Balvin|ymazl.2c,n50m8.2d,xdiou.2d,1ps5ye.2e
Maluma|17yu3v.2f,17brhl.2g,127snj.2f,12iw1k.2f
Pitbull|9t4hd.29,9t4i5.29,m0h0u.29,2oorql.2g
Karol G|27kyn9.2e,1cba1q.2h,16rtqw.2g,1cb9nu.2g
Rosalía|3d3ern.2o,3dgp2h.2o
Don Omar|1h1nui.2d
Santana|2jqxt4.2a
Gipsy Kings|u6js3.2e,u6jsr.2e,u6jt0.2e,u6jt7.2e
Peter Tosh|2bhzl.1c
Sean Paul|1g5j6v.2a,225n99.2d,289m4k.29,1ivmx.25
Ziggy Marley|9g0ck.29,18incu.28,395ran.2o
Damian Marley|1vq4z0.2d,12afj.24,fe0qc.29,1vq4yo.2d
UB40|1tceb.24
Anitta|1b66ez.2h,3d17gb.2o,whexn.2e,17yu4i.2f
Becky G|28xfrg.2e,jm3t4.2b,u5oq0.2e,1b5o23.2b
Ozuna|1ie1sq.2f
Gente de Zona|1x3rcx.2k,22gscl.2d
Britney Spears|1011.21,3svf4.27,17vjj6.2e,aanfs.27
Christina Aguilera|jtuvr.24,252mpr.24,1r9cmk.25,jtuun.24
P!nk|14q1xq.2f,g6v3y.2b,1mots0.2j
Jessica Simpson|8s8ia.29,2hdm1b.24,ufgn.24,2n7x4.26
Mandy Moore|16bqyb.2g,18urpp.2g,1xp12d.2g,14vxa6.29
Nelly Furtado|31cec.26,7l3ex.24,cw2cf.2a
Kylie Minogue|1bb4ii.1y,dtki9.1y,11f3av.29,153lw0.2g
Anastacia|3nlb7.27
Avril Lavigne|787hv.20,92jr4.26,cs871.29
Sophie Ellis-Bextor|37tpk6.29,2e6l81.2b,eaoim.2a,i3tor.2a
Natalie Imbruglia|1bld3y.2d,1bld45.2d,1bld4g.2d,33lwiz.2d
Vanessa Carlton|2hri8,7ehvu,2dd6r.26,9j8hm.29
Michelle Branch|6iz1t.28,5xd0l.27,sd3at.2c,sd3b4.2c
Kelly Clarkson|c7sie.28,v5ma7.28,v5mar.28,v5maw.28
Kate Ryan|1bdnx5.2h
Sia|139fb.24,1c43ug.2e,1c45d1.2e,29uxtu.2e
Fergie|guyf4.29,7daxe.28
Robyn|4iobt.27,gcjvg.26
Belle Perez|9ixpl.24,1cykj8.2c,2kcq7.26
Geri Halliwell|4pxig.26,lo1jp.2c,fqldf.2b,fqliq.2b
Melanie C|1v1jcq.2h,m6ygy.2c,12rqgw.2f,12rqh5.2f
Lily Allen|2xvb44.2e
Katie Melua|3t1i6.26,4hu6o.27,dei7y.2a
Gwen Stefani|25vjr0.27,4ymw4.25
Pink Martini|lxrdo.2c,lxre0.2c,lxro2.2c
Taylor Swift|26z6m1.2l,2gmsez.2m,2gmsey.2m
Ariana Grande|mcbh6.28,1csbfq.2g,2mvzd7.2m,2n30ka.2m
Dua Lipa|2aecmw.2g,1qfoyr.2j,2j2egw.2m,2ebx1a.2g
Billie Eilish|1eoyyt.2h,2odnjj.2h,1ce5lg.2h,1eoyej.2h
Olivia Rodrigo|1th2bu.2j,2fj58u.2m,2fj5av.2m,2tt0xb.2n
Sabrina Carpenter|2vl37t.2n,2ntz80.2k,2vl3aq.2n,z55fm.2e
Selena Gomez|dr0e7.2a,1jf9is.2d
Miley Cyrus|68nla.28,1dqwsn.2h,2gz308.2h,27aoky.2h
Katy Perry|d3e9x.2a,d3ebw.2a,tzz9p.2e
Lady Gaga|3k2cz.26,2o6xpc.2n
Rihanna|cuu6g.2a,9c4fx.29,b0imv.29
Ellie Goulding|mlkza.2c,mlkzk.2c,mu37x.2c,mu381.2c
Halsey|pb76y.2d,2lkpnd.2m,2ybbnj.2n,2ycnc4.2n
Lorde|j6bbu.2c,js5a7.2c
Charli XCX|25chto.2k,25chub.2k,1wity8.2h
Zara Larsson|yr0tn.2e,1dczyl.2b,1dczz7.2b,1dczzw.2b
Kesha|9d13q.29,blenb.28
Demi Lovato|1j61on.2f,6r9q4.27,c4rtc.27,rdhxr.29
Rita Ora|cpw5c.2a,29djpy.2a,naa3u.2c,29djpl.2g
Bebe Rexha|1cv1ws.2h,1bhr41.2g,1m01ro.2i,290iwq.2l
Lana Del Rey|m6uzr.2b,11u0w6.2f,f0n1c.2b,112zho.2f
Doja Cat|1rw187.2j,2suou7.2j,2tktet.2j,2bq3wl.2j
Tate McRae|28f02p.2k,2oj91c.2k,3880be.2m,1humpj.2i
Chappell Roan|2hv5b8.2k,2hv5bc.2k,2hv5be.2k
Meghan Trainor|spz6h.2d,oa055.2d,3e8h7y.2c
Lizzo|1d8tb6.2e
Raye|3dc4j9.2n,3dc4lq.2n,2q15tk.2m
SZA|3djc1w.2m,2hc91j.2m,2kfo0t.2m
Camila Cabello|35ckcl.2m,367ojc.2m,1dgowd.2b,1fudyb.2b
Ava Max|1cxpz0.2h,290219.2l,2902cw.2l,2902z2.2l
Tones and I|1j6daz.2i,2mtmec.2k,2n017s.2k,1i23wx.2i
Carly Rae Jepsen|19kj7l.2d,kfn1g.2a,1mcnhs.2h,1k3vcs.2h
Jessie J|13m8s0.2f,13m8tr.2f,nm0z6.2c,fylgg.29
Birdy|i3s86.2b,i3s9t.2b,t980k.2b
Whitney Houston|1ryujn.1k,pjm3h.1p,1r6ywa.1p
Mariah Carey|2vwr22.1x,3ctetd.1x,2vwr3j.1x
Céline Dion|bx68f.1w,2xmpo0.1w,18i4wq.28
Toni Braxton|6xzpb.28,elgi0.2b,elgla.2b,29hreq.2d
Gloria Estefan|1794n.1o,dm8tl.1o,tp5g.1o,xzdp.1o
Janet Jackson|24qtn0.1k,1gvm0b.28,b21em.26,2q49x7.28
Madonna|2bpoqw.1l,26low.1o,30komp.21,26lq2.1o
Cyndi Lauper|33p16y.1i,1m6rcv.1j,1lx27x.1j
Bonnie Tyler|38d86b.1v,38ebfg.1v,38epww.1v,loa7o.1v
Kate Bush|2w9iuj.1g,2wgg3f.1j,2504hx.1f
Annie Lennox|1n0ih.1l,2k4whj,246v8d.29,6sfq6.28
Sade|2j0huz.1j,27gtzr.1k,19vw39.29
Kim Wilde|ii8p4.25,ii8p7.25,ii8pa.25,ii8pn.25
Shirley Bassey|2ysoou.15,giiv3.15,14559e.15
Dionne Warwick|1vl55q.10,a0861.13,1edgnr.14,130peb.10
Paula Abdul|dm92e.1o
Nena|m3je4.2c,fygu2.2b
Björk|boqhx.1q,fcevw.25
Bette Midler|1vi06j.2j,2f2jem.1f,1mql2p.2d,ogvs.1o
Chaka Khan|18dqu9.2a,23ma5f.2a,19vfxi.1v,vwlf.24
Grace Jones|21gv1d.1i,2pm0l6.1b
Roxette|3y02j,40ezj.27
Sheena Easton|2ko528.27,2zjd6w.27,31ifem.27,2ko53s.27
Laura Branigan|1rv2j6.1g,1rv2mh.1g,2b2j8r.1l
Irene Cara|2xlvcq.1l,2xlg57.1l
Belinda Carlisle|2lah1a.1l
Olivia Newton-John|15wxoh.1c,20cirx.1c,20dtj1.1c,20jd83.1c
Lisa Stansfield|kpkwn.2c,k7yuq.2c,k4v3c.2c
Taylor Dayne|2vpfg7.2l,m0bec.29,m0bfy.29,xnflt.2e
Joan Jett|1t7w5t.1a,1t7wf6.1a,1wu6fi.1q,2qs2h.26
Beyoncé|8yf8a.29,bzfg6.2a,1kdezj.2i,4r4sf.27
Alicia Keys|3oyzo.27,4xtnl.27,9qpx4.29,29aq36.20
Mary J. Blige|29hr6s.27,csr3.21,22z66.25,1uq2b.24
Aaliyah|tqfxh.1y,tqg00.1y,mv8i9.1y,mvb5w.1y
Ashanti|9qwpl.29,14cnvg.2a,d0ltj.23
Kelly Rowland|4it79.24,4mdq0.27,bd9rx.2a,bd9ts.2a
Lauryn Hill|3dy1nn.25,1l128.23,70mn1.25
Ciara|3m4a1.26,161ymk.2a
Amerie|1tv33.25
Kelis|4p9e5.25,6y4i1.28,26ogf1.29,1wqv5l.28
Erykah Badu|3cxsp4.2n,1hp1vn.26,2xpsvm.2n,501te.26
Macy Gray|503of.26,503pd.26,503qq.26,503qw.26
Joss Stone|4fhpi.27,4fksf.25,4fksl.25
Amy Winehouse|mxg9b.25,5ojaw.28,2c0dl.25,cc1an.25
Corinne Bailey Rae|qnta1.27,25obu.25,25oc2.24
Chris Brown|3bwvp.26,16mgvw.2a,3bwv0.26
Ne-Yo|3d9rq4.2d,1xakch.2g,2g9sxz.2k
R. Kelly|5l7er.21,23qidl.20,2egi7q.29,2egiry.2f
Bruno Mars|36ri6s.28
The Weeknd|19gk2z.2h,22i9ts.2j
John Legend|1b4vui.2h,1c8gf8.2c,kqr7d.28
Jason Derulo|qayif.2b,qayii.2b,qb5sm.2b,qb5uz.2b
Akon|17si45.2e,9qbok.26
Taio Cruz|m0lf5.29,m0lfp.29,m0lfu.29
Pharrell Williams|2ni70q.2m,mr23u.2c,mr2eh.2c,35lgjh.23
Lionel Richie|34upi5.1i,1zwu5k.1i,3d4lft.1h,276ogz.1j
Stevie Wonder|13k685.11,274z7j.19
Marvin Gaye|1lansq.17,3blpob.17,29no4c.18,g614k.z
Barry White|1cwm28.18,14cris.18
Ed Sheeran|2yyyje.2f,f4t9c.2b,1fjo9f.2g
Justin Bieber|3dmo0w.28,14ljzu.2g,f4ihq.2a
Harry Styles|1lk2zq.2g,1zrzo0.2k,1ljy8w.2g,1ljy8x.2g
Shawn Mendes|14wmma.2g,153lyd.2g,14ir0n.2f,14jjrg.2f
Charlie Puth|yfiov.2e,13yz1e.2f,165wti.2f,13yyzs.2f
Sam Smith|2ml9mh.2g,n1tjv.2c,n1tpr.2c
Lewis Capaldi|1hj34q.2h,1sevou.2h,1sevox.2h,1sevoz.2h
Niall Horan|bqw1d.2a
Troye Sivan|3cyq7i.2g,2lqhbo.2m,1al480.2h,15nj5y.2g
Olly Murs|ca868.2a,gqpy4.2b,gqq0t.2b
James Arthur|2lwxaw.2f,2fpk4c.2l,hzsn1.2b
Tom Odell|u11qu.2e,h6hf4.2b,1dl9a7.2b
George Ezra|nyoxp.2c,14eydp.2f,14eydq.2f,14eydv.2f
Hozier|rvn8n.2d,23cj1x.2d,23cj2f.2d,rvn2c.2d
Teddy Swims|3a72se.2l,2e9mjl.2l
Benson Boone|1zh2k2.2k,2hmhqf.2m,2eb28e.2k,2ewc99.2l
Milky Chance|gjk7x.2b,gjpat.2b,gjpbq.2b,gjpci.2b
James Bay|rsg31.2d,1xaxl7.2d,sb8lr.2d
Zayn|10dm8m.2c,2w8i6j.2m,bd3wu.2a,bd5bz.2a
Calum Scott|23veei.2l,16nmjl.2g,354dnp.2o,15wswq.2g
Alex Warren|2x1nig.2n,3bsjvm.2m,2nlwvp.2n
Rag'n'Bone Man|16ypfz.2f,19kg8g.2g,19kg8n.2g
Khalid|2sarqj.2n,1kbjkx.2g,13v1f9.2f,2ron7o.2n
Lauv|281u91.2h,1cdedl.2g,1cdeee.2g
Conan Gray|2wik4j.2m,2k83k0.2m,36d33o.2n
Mark Ronson|3472nv.26
Vance Joy|x9yl8.2d,1n6f2b.2h,k4x5t.2c
Michael Jackson|2pnjbp.1h
Prince|2xqav9.1f,2ygk63.1m,2hf2q.1k,36z3d5.1k
George Michael|3dgj98.1i,1ha0ou.1i
Rick Astley|2y2hg.26,3ckyuf.2o
Phil Collins|vi4nx.1f
Billy Idol|2fp674.1i
Bryan Adams|2ppe2p.1i,3dp7c.24,3dt3c.24,3dp7y.24
Bruce Springsteen|31sgjr.1j,389gx.1m,fudj.23
David Bowie|2bajcg.18,gvham.18,2wo9f7.1h,29dzn8.18
Peter Gabriel|1495e.1c,18u6zx.26,1d2yxd.29
Robert Palmer|59rrr.1a
Paul Young|9123i.1l,2e5crs.1t,o7ll.22,a47zk.27
Billy Ocean|6xhlv.1m,2rrrwm,2vnjyl.2a,atail.2a
Billy Joel|2tbgsm.17,2td41a.1b,2f3ugl.1s,2tbh3a.1b
Elton John|1vz417.15,39ng6.26
Joe Cocker|a4m2k.14
Sting|2dn438.1d,475si.27,6dua3.28,475su.27
Chris de Burgh|2aaww
Huey Lewis & The News|5anr0.27
Michael Bolton|qy9b.1o,dm929.1o
Shakin' Stevens|3cw7r.25
Chris Rea|3scb2,2zhp5o.27,aw16z.2a,1z709x.2a
Meat Loaf|1rdvl4.2h,1xkwxx.2h,3zedp.27,1w9b6a.27
Limahl|1hzfcm.2a,edj88.2a,2zxza.24
Nik Kershaw|1k2m6e.2h,1tnek1.2b,1tnek3.2b,2pxis3.2m
Howard Jones|2z6olu.1j,1202hk.2d,1206ks.2d
Kenny Loggins|3b6d05.1t,1bouws.1t,1nik3k.2b,27b8g0.1j
Eddy Grant|4dzoj.27,4dzl7.27
Jimmy Somerville|ok1q3.2d,26vgsc.2d,9kuq8.29
Bruce Hornsby|1bz21t.2h,1b24vs.2h
Richard Marx|2x3dzy.2n
John Farnham|3a9212.15
Bryan Ferry|2ypk9,13zky3.17,anou9.17,anouc.17
Morrissey|14t66v.23,357mgz.29,1ltv4.23
Duran Duran|2503d9.1k,2dqqh1.1h,2dqql0.1h
Depeche Mode|2b5of1.1i,24as8k.1i,1ygxux.24,24a50q.1h
The Police|29rzn.25,6b1lv.26
Tears for Fears|2do3y4.1j,2do46x.1j
INXS|2dskcf.1h,m0vug.29,4ly8u.25
Pet Shop Boys|1zg61s.2k,1zg63n.2k,1zg65q.2k,1zg6ei.2k
Erasure|1mxmb.1k,9kuxk.29
a-ha|2ysng2.1i,2w9j23.1j,2och5c.1i
Spandau Ballet|2umuq8.1h,1c728r.2c,1c7296.2c
The Cure|1pqcmq.2e,1pqcms.2e
Eurythmics|24so5x.1j,3s6oj.1l,2lhwce.2m
Culture Club|24arn9.1h,2wi7xn.2e,2gtaeg.2e
Genesis|2ud4ea.1a,2uf4yo.1k,368ohp.1k
Dire Straits|2iwkcz.2k,1y9oa8.2k,2kow81.2k
Wham!|3dxt11.1i,32acni.1i,32aigy.1i,1i0wlh.1i
Soft Cell|2dus4x.1h,2gm1dg.1f,24zs9c.1h
Talk Talk|19f6l7.2h
The Human League|2ckys.26,3bdpo.26,2f2d5m.26
Modern Talking|2pqavz.1j
Frankie Goes to Hollywood|42ayf.1e
Simply Red|49tmg.27,115n09.27
Madness|503tf.26,503te.26,2h650q.27
Talking Heads|2a8px2.1e,2k723x.1e,2dusd8.1e
New Order|19b3ic.2h,2inuru.2h
The Smiths|2g0xz5.1i,24zi4k.1i,2g0xsm.1i
Foreigner|28ovhw.1d,28pnwu.1d,28pode.1d,28qdxf.1d
Men at Work|hfj98.1h
Ultravox|4984k,4h0jp.27,hwv8y.27
Alphaville|39qcvr.2o,1vajw.22
Orchestral Manoeuvres in the Dark|2ixk80.1j,do0ji.26,ezymm.29
Thompson Twins|2b40ex.1i,22w98c.1k,22w99a.1k,24wbzv.1k
The Pointer Sisters|5u3ag.18,14h85d.18,14h85s.18
Bronski Beat|2dw05z.1j
Level 42|2vyeut.2f,gw1f7.2b,1c72r5.2c
Starship|117vj4.1f
Survivor|2saatc.1i,ftl5a.2b,1y8brv.2b,1ylbnx.2b
Crowded House|64axs.1l
The B-52's|2b5ly4.1e,1qp90x.2g
The Beatles|371gk7.z,32jqx2.11,31ph71.11,2ihfe2.y
The Rolling Stones|186pkl.11,a0y8k.1f,6cuof.z
The Beach Boys|27wdu9.13,9kxvv.y,1h0buf.y,37a8hd.v
The Doors|387azw.10
The Who|29a6ze.14
The Kinks|2rm5lf.11,24s4bg.z
Led Zeppelin|32d064.15,2tpa7q.19,2ifcqc.15,2eujun.15
Pink Floyd|2vvp7n.15
Fleetwood Mac|hjszy.1b,3djedv.1h,7zetp.29
ABBA|garnz.1a
Bee Gees|iqzpo.17,a7tpa.1b,1jv94k.17
Supertramp|11irzh.1d,11irzj.1d,6dtdi.15,cuip
Creedence Clearwater Revival|24hoix.13,brva8.15
The Monkees|hnxmd.10,3dmib7.11,1vfdgi.10
Golden Earring|138p71.13,3b5la.18,alzmx.18,alzmv.18
Slade|anof2.17,anof3.17,anof6.17,anof7.17
Electric Light Orchestra|yta4c.17,2vi6h3.1b,14936.1c
10cc|xqpyp.1a,alial.18,alian.18
The Animals|2mw7uu.z,yjexv.11,yjexw.11,yjexx.11
The Hollies|20z8cm.16
Carpenters|1xr1u.16,1963ce.19,2mpdfs.19,2d0m6k.16
Village People|3dnsaz.1d,gy2gt.1c
Roxy Music|anotn.17,anotp.17,anotq.17,anotr.17
Steely Dan|384vye.1b,35argm.1b,2qxjat.1b,2qxcfb.1e
Chicago|2dtikb.18,29emnk.17,2kcbeb.2m,3e2t16.2f
Lynyrd Skynyrd|t1iy5.19,ghfry.17,2qt31f.1a,htmpo.1b
ZZ Top|2i9cw.1h,1sac06.26,71g3w.26,71geo.26
Mud|alif7.18,alif8.18,alifa.18,alifd.18
The Clash|36vckr.1c,1qfmg7.1c,2vqh4y.1c
Ramones|3b7w22.1b,2s6nbq.1b,299ht4.1b,39mnfu.1b
Sex Pistols|bya0t.1b,1tr74s.1b,ts4hl.1b
Shocking Blue|cb23x.14,cb245.14,13dmuh.14
Earth, Wind & Fire|16i104.2b,25ldke.2l,25ldl7.2l
The Jackson 5|ij4g8.13,30zcum.1a,30zdav.1a,39l53j.18
The Supremes|a3qa2.10,k2l10.z,26qbv7.z,mchys.z
The Temptations|1rq9su.y,f01nl.13,ifonv.15,2tbn86.13
Kool & the Gang|2uf6kp.1h,14am3o.2f,235s5d.2k
The Shadows|13zgje.w,13zgjr.w,13zgkq.w
The Searchers|1h7eva.y,1hich6.y,k35i6.z,139xib.z
The Four Tops|12w35r.12,224te9.2k,224tef.2k,224tem.2k
Thin Lizzy|2n0fnt.1b,641zv.1b,akunv.18
Boston|bvuu0.1a
Styx|2b6w6h.1h,2nt0jz,2c54du.2c,3tthb.26
Middle of the Road|cbl72.16,131j4a.16,1423o1.16,15g0r4.19
The Cats|20xajx.16,tc8lw.12
Elvis Presley|3ci370.q,19ghrl.s,33bb5o.r,36zlqr.s
Chuck Berry|y205m.z,y2nr9.15,y20p6.15,y3b3z.r
Buddy Holly|1bon2u.r,3c7oml.r,abj2d.r,2pcjid.r
Little Richard|1jp2eb.r,hl1ke.r,g61m7.10,28y3nj.1i
Jerry Lee Lewis|s7a8h.q,a73no.q,2290cl.q
Johnny Cash|1cvt6r.p,1kjykz.15,2cs2hg.15
Frank Sinatra|1j5zzz.r,3e933d.z,yg65l.12,3e92zw.z
Dean Martin|bkz2y.u,10n3bt.t,ksjw7.r
Roy Orbison|g0lka.z,2yzip8.z,nny3y.1l,jvosz.z
Bob Dylan|2vhije.z,2vgeov.10,30yfg7.x,2vz2i8.x
Ray Charles|z6f5t.11,z6f5z.11,13zwit.x
Sam Cooke|gzd0r.v,gzczp.v,h0vmr.10
James Brown|2yfhlx.14,3cww0e.14,20gv5b.17,7bvuw.17
Otis Redding|ha9pi.11,g1eq5.11
Louis Armstrong|s2o1.10,31357n.n
Nat King Cole|hoqfb.m,hhco8.y,hhdan.t
Tom Jones|13kkt4.11,1edwax.14,1l3cq0
Neil Diamond|bv7xw.1a,2a25pp.16
Paul Anka|2079j9.u,bu2hi.u,1cht88.v
Cliff Richard|1006nh.u,230tnk.w,anegi.19,38n8pa.17
Harry Belafonte|165p07.o,13bgjs.o,13bgqu.o,34y8.o
Connie Francis|26olay.t,2uw0ff.v,b02oc.v,2yhd38.y
Andy Williams|cw5w4.x,16eda7.11,cw5ly.x,cw708.10
Bobby Darin|c0gtm.t,aupso.t,c0g3k.y
Perry Como|16fe3s.v,e30ct.r,a7ouo.q
Hank Williams|a5smo.m,a5sp2.m,f2xgt.m,a5srg.m
Patsy Cline|1ulpy9.u,1ulqbq.u,1hugpx.r,9knc3.29
Ricky Nelson|feaqe.u,22svqc.x,r2kdr.s,1dcxtf.t
Peggy Lee|1p9642.n
The Everly Brothers|biz15.s,33nf25.z,26r73o.r,biz0i.s
Neil Sedaka|akunf.18,akunh.18,2j3gly.2f,328kph.2b
Fats Domino|1h023l.w,oemay.w,142szo.w
Bill Haley|mj2mb.18,2h3h1o.2g
Gene Vincent|hl24d.r,1muw57.r,akfuj.11
Eddie Cochran|33nezd.t,33l184.s,f87um.r
Doris Day|22o0re.s,1h1586.r,1azq3d.r,fcrqa.r
Ella Fitzgerald|2m4yod.a,2wcvdi.a,30qls4.a,30qls5.a
Dalida|omsja.u,16m39n.18,15bv30.11,35u7ux.1a
Metallica|2dp3r2.1h
Iron Maiden|1dbkq7.1f,6fags.1g,2h4zu.21
AC/DC|1ebbg.1a
Guns N' Roses|yzgpf.29,yzgps.29
Bon Jovi|2zexc3.1k,3n0ep.27,1z5u32.24,1nee3x.2f
Black Sabbath|20z8cl.16,2uuxig.1h,g2xm6.14
Judas Priest|1y6n0f.23,3b9zjy.2o,acpy7.29,3b9zos.2o
Motörhead|3cdrfu.1m,32xa6n.2d,oj4cb.2d
Slayer|2dl93u.1h,1cklsp.2h,1cklsv.2h
Megadeth|2yr668.1k,15wkof.2e,10vyjf.2f
Def Leppard|1n2urh.2a,1n2w94.27,1n2ute.2a,1n2ush.2a
KISS|eu2a6.1c
Aerosmith|2hg5yo.28
Van Halen|2dnquk.1i,1skc6s.1r,emshh.1c
Whitesnake|2h0v7i.1i,2h1kse.1i,6j9mu.1f,1mhzqn.2d
Ozzy Osbourne|2svi67.17,2tj7kl.14
Rammstein|egztp.29
System of a Down|28t1f.24,dz2jl.2a
Slipknot|372740.23,wjxcb.2f,4l206.23
Korn|dllnd.2a,6d6hc.28,1blqz.24
Disturbed|ueg1b.2e
Ghost|1s3zti.29,170upz.2g,27sel2.2l,170usp.2g
Volbeat|tu1f1.2e,z31ll.2e,12h2ct.2e,z31lo.2e
Nightwish|24bnd3.2d,geje3.2b,qx3an.2d,hc5ts.25
Within Temptation|2k41oh.24,22rlx0.2k
Sabaton|gezzq.2b,gf03d.2b,1ckd6b.2h,y4d4n.2b
Mötley Crüe|dm92c.1o,1b3sb
Marilyn Manson|2jw88d.25,1l5fwe.21,76b76.1w,130nw3.2f
Amon Amarth|kipk9.2c,9lkqc.29,16t0ss.2e,kiq0u.2c
Powerwolf|ttgqe.2e,ujf7u.2e,1a3wy4.2h,z4pp2.2e
Five Finger Death Punch|1j1lj9.2f,1ifval.2f,1131hm.2f,2pelop.25
Bring Me the Horizon|2cexy5.27,kkdwp.2c,37k6rn.2o,klsco.2c
Avenged Sevenfold|1ut9w7.26,18m8kt.2b,18m8nm.2f,18m8l9.2b
Tool|9lr61.24,36m1rg.2h
Deftones|ydly.24,1wc3zo.2e,tert9.2e
Gojira|278s1p.2l
Anthrax|1cxxhm.2h,ghjju.2b,r0n1i.26,1ckglg.2h
Manowar|26b2cu.2e,10225.20
Helloween|1b4l6r.2e,1k6082.2g
Halestorm|2t2mhz.2d,1buc4k.2h,1p11r4.2h,1buc8z.2h
Parkway Drive|dz2lp.2a,1ciibc.2h,1szji7.2h
Bullet for My Valentine|2i970.26,fsqts.2b,fsqu0.2b,fsqtx.2b
Trivium|2hjn38.2c,urfom.2e,1u0g70.2a,12i17g.2f
Arch Enemy|uykcv.2e,10jnvq.2f,iv12w.2a,iv1lu.2a
Sepultura|r3z2s.22,510t2.27,510t6.27,8bsi7
In Flames|9klxx.27,pcsf6.2d
Alice Cooper|m3j75.19,a62fq.1b,9yl5x.1a,2gllc9.17
Epica|27k2ps.2f,27k2q0.2f,27k2q2.2f
Babymetal|15p92y.2g,15p97u.2g,1mngsc.2j,2a5s9v.2l
Electric Callboy|266hwc.2l,2ybrwh.2n,2sumet.2n
Accept|2hs1kl.2k,1ztnye.2b,g14bw.2b
Saxon|ttjik.2e,ttjir.2e,2f2t0b.2l,vla3k.2e
Kreator|pxs80.2d,167ckk.2g,167ckt.2g
Opeth|qkupm.21,qkupt.21,qkuq4.21
HIM|fznit.2b
Lordi|23nj0b.2k,23nj30.2k,23nj3c.2k
Apocalyptica|klc7y.2c,klcio.2c,mrzsm.2d,mrzst.2d
Lamb of God|dsxm5.24,4ef8p.27,oh6pe.2d,oh6py.2d
Airbourne|kpunh.2c,kpvc3.2c,zolc1.2f
Alestorm|gjdww.2b,gjdwy.2b,gjdx4.2b,gjdxd.2b
Machine Head|2jq86b.2d
Twisted Sister|v1yh4.2e,vnx0k.2e,vnx0t.2e,uzksa.2e
Skid Row|1hdmq8.26,1hdmqc.26,1hdmqn.26,1hdmr2.26
Pearl Jam|1mr2j0.1p,arvlj.27,arvo8.27,arvlr.27
Red Hot Chili Peppers|l71ct.2c,l71d3.2c,l71d2.2c
Foo Fighters|327nqs.2o
Green Day|1a7a6i.27
The Offspring|1zkkbr.2k,1n5r5m.2e,1zkkbw.2k,34bfu.26
Blink-182|2hp15.21,v595a.2e,v5957.2e
Linkin Park|12ufk3.26
Limp Bizkit|2gk340.29,1t1l7a.2h,gism8.2b
Radiohead|11f4d.23,2n4h4.26,1wzhv8.29
Coldplay|ohw2l.26,2hd9dh.2m,30q8a6.2k,8n9sl.26
The Killers|2gu3xi.24,2gu3na.24,2gu3po.24,2gu3oi.24
Arctic Monkeys|2o3k2.24,butph.2a
Kings of Leon|1a7ad1.27,1a7adi.27,1a7aep.27,1a7aej.27
Placebo|189v1h.28,189v1l.28,189v1i.28
R.E.M.|2ud89f.1j,1ebvrq.21,1ebvrz.21,1ebvrw.21
The Cranberries|19v3qv.27,19v3rg.27,19v3rz.27,19v3s6.27
Evanescence|cgt6v.21,1tspz.25
Nickelback|n2iu9.24,aj1kw.27,9di79.29
3 Doors Down|3181m3.2l,372qxl.2l
Franz Ferdinand|1gegft.26,51a5j.27
The Strokes|v2vt9.20,1h24fg.2i
The White Stripes|30d0pm.25,4eb7e.25
Smash Mouth|29lhj9.2b,3colvm.27
Garbage|efi6.23,efip.23
No Doubt|160sm.20,1ic691.2d
Skunk Anansie|9890u.29,cdw3d.29,mmjtb.29,9gbeo.28
Imagine Dragons|10l9sn.2f,18u4l1.2e,18u4lf.2e
Maroon 5|2lsc1s.2e,1astu1.2e,1astv7.2e,1astus.2e
Alice in Chains|1r4eng.1m,6idwy,7cunt.28
The Smashing Pumpkins|1kpfqy.2g,2vbawh.2n
Queens of the Stone Age|9frxy.29,27rrrw.2l,27rrru.2l
Thirty Seconds to Mars|15w0v9.2g,15w0vc.2g,15w0ve.2g
Snow Patrol|1xe5vd.27,1mkrrf.27
Kaiser Chiefs|31mb1n.23,16pp2.24
My Chemical Romance|3eacv2.2o
Fall Out Boy|5ux01.25,jugxy.2c
Paramore|gr0uz.2b
Sum 41|1klb90.28,1klb91.28,cf0kh.2a
Papa Roach|1rclz1.2d,oh2e4.2d,1rcnlo.2g,oh2e5.2d
Weezer|3zf4t.26,7czvb.27,263j73.2f
Soundgarden|1mg5xh.1l,1kxykt.2c
Faith No More|5132y.27,arvb6.27,arvbe.27,arvbk.27
Måneskin|1zepif.2k,1zeqpa.2k,1zeqrn.2k,1zepdy.2k
The Black Keys|b76bc.2a,3e8e7b.29
Arcade Fire|1ebv0.25,1ebv8.25,1dloh0.2f
Editors|1gfq03.24
Twenty One Pilots|wogce.2e,148vit.2c,14akb1.2c,148vdv.2c
Royal Blood|294sxw.2l,294szq.2l
The 1975|1j630v.2c,104ryn.2e
The Script|gfwol.2b,gfwoo.2b,gfwop.2b,gfwot.2b
Simple Plan|9gss5.29,9p878.29,2fosw8.2f,qojp2.29
Good Charlotte|16he1.23,1kmvo4.2f
Jimmy Eat World|1l1df.25,24zxi.26,251f6.26,24zw9.26
Stereophonics|504rl.26,504rt.26,504rp.26,2yy3w8.2b
Travis|2noia.25,504zz.25,50501.25,50504.25
The Verve|209ii7.1x
Pulp|c6q5x.2a,50236.27,zqq9d.2f
Counting Crows|3abz8i.26,1166r7.25
Live|1qn2e.25,52qpv.27,52qyk.27
Incubus|3afmpt.2a,calq0.2a,282yib.2l,2d6an.25
Staind|1vsd5o
Florence + the Machine|2ju81m.2m
The Hives|3bbtri.25,1eggq.25,1eghp.25,1eght.25
Kasabian|jskim.2c,v5bj6.2c,c963e.28
Mumford & Sons|1b3c56.2a,1rs9fg.2h
Biffy Clyro|2m82g.26,2m82j.26,2m82l.26,1vas6.25
Bloc Party|3uswo.25,2ilfpi.25,2ilfpm.25
Stone Sour|zhccq.28,1crdib.2g,1zuwyv.2g
Audioslave|2u0uxu.21,1834d7.21,1kgks.23,1kglc.23
Backstreet Boys|30n94.26,1h22ey.2h
*NSYNC|2chm4w.2l,2chm5o.2l
Take That|v5b33.2d
Westlife|a6w6p.29,2gsab5.2j,a6w16.29
Boyzone|dlomb.27,dloma.27
Five|9v9dy.28,9v9dz.28,9v9e0.28
One Direction|v5o6n.2d,v5oay.2d,v5o64.2d,v5o66.2d
New Kids on the Block|dlwup.1o,dm92p.1o,1azxf.1o
Spice Girls|6lorl.28,6qgsl.28
Destiny's Child|52yho.26
Sugababes|30md2.26,6llry.28,9t90.23,b0j2p.24
Girls Aloud|2il8yq.23,f0rn9.2a,2il974.26,f0izc.23
Little Mix|v5o2n.2b,v5o5e.2b,1im1yx.2e
Atomic Kitten|hn0sh.2b,fhi1l.2b,wii6.23
Bananarama|2b6mr8.1h,2a1dz4.1i,9ny6u.24,181bya.2g
The Bangles|2e90u0.1i,29c8f0.1i,2l96yy.1g
BLACKPINK|2frm7i.2m,2frm7j.2m
East 17|bexlu.2a,bexm9.2a,bexml.2a,bexnn.2a
Boyz II Men|3d0bfg.1t,3d0bfz.1t,3d0bh8.1t,3d0bgr.1t
S Club 7|17zlql.2d
Bay City Rollers|2ip3tx.1a,oi9z5.1c,2iwgn2.1a,2iwgq7.1a
McFly|2qeao.25,1xqjsh.29,1xqk0c.29,1xqk1j.29
Busted|gef08.28,6qys6.28
5 Seconds of Summer|1bqse4.2g,1bqseb.2g,1bqsee.2g,2b4t46.2l
Jonas Brothers|2huh24.2j,2huh4v.2j,2ssgdl.2j,2vpby1.2j
Stray Kids|1cog3t.2h,2gcbgj.2m,2gcbq7.2m
Twice|349w99.2o,33wc69.2o,33n48g.2o
The Corrs|p2yr.22,4cujp.22
The Saturdays|5z6z5.27,67oca.27,5z6yl.27
Fifth Harmony|r0squ.2c,1cyhnc.2f
Aqua|erfbh.2a,erfbj.2a,erfbn.2a,erfbo.2a
t.A.T.u.|2n0ahg.21
Eminem|2of059.1x,17h232.22,w2d24.2c,3eewyp.2a
50 Cent|dlqk8.24,6r9wp.27,3caenb.27,1uz5qk.29
Snoop Dogg|2xu3lc.1t,c08u.23,bdukq.29,1a7ahr.26
Dr. Dre|dr3l6.2a,1ivq1i.2b,r9im9.2b
2Pac|2lvuk2.1t,302rnd.1m,2lvu72.1t,2zi8qu.1m
Jay-Z|1xe51v.26,esaml.29
Kanye West|jt0vn.27,3ab1di.2a,3dt0wm.2a,3dbadd.29
Nelly|2p67az.25,2p67an.25,2q4d8.26,dy10a.2a
Coolio|21jj93.2a,2k5lc.25
Will Smith|3djjql.1x,1jn4ww.1r,1apzi1.1x,3djjph.28
Missy Elliott|110vwl.24,8974x.28,r4vxz,r4lu0.2d
Kendrick Lamar|2mtppr.2g,1r2mlw.2j,15fa9v.2g,23lq7d.2g
Nicki Minaj|16povq.2a,16pox0.2a,1wyba4.2a,2csemg.2e
Cardi B|1d7bu9.2h,19i86t.2g
Macklemore & Ryan Lewis|16gprd.29,1r9zla.2e,1vsrmo.2e,95k9q.29
Flo Rida|erel8.2a,erelk.2a,erelt.2a
Lil Wayne|3dqlpe.29,3dqlqs.24,3dqlpp.26,3dqlod.2d
Post Malone|1h156z.2g,2m8cbe.2i,19zwpa.2g,2m8e4o.2g
Travis Scott|1hbujd.2f,2mp0ia.2g,19e9m6.2f
LL Cool J|18mz9r.1x,b3c6a.1z
Ice Cube|brioc.1l,106939.1l
Vanilla Ice|1qsscw.28
MC Hammer|37k6y.26,1zcit.26
Cypress Hill|mv8hk.1w,mvod5.1w,dz3j9.28,dz3jj.28
House of Pain|9cqco.29,9cqcv.29,9cqda.29
Beastie Boys|2dm3wn.1l,21mg4p.25,35rguf.27
Run-DMC|33dkqd.1k,2dm3wn.1l,3a88o3.1m,2avh62.1i
Black Eyed Peas|2o6wmt.24,593ez.27,593f0.27
Salt-N-Pepa|hvujs.2b,294qgp.2b
Public Enemy|2nrwg.26,2nrx4.26,mwm67.1y,12zq8g.7
De La Soul|2y1y7l.22,2y1zcq.2h,3711o5.2n
Juice WRLD|1v44ru.2h,2jtee1.2h,3dt0ro.2h,2ku275.2h
Lil Nas X|1ffpvb.2h,2kquka.2m,1alfm0.2h,1cmoq6.2h
Wiz Khalifa|92y74.29,c7dfm.2a,c7dgh.2a,8rue8.29
Orelsan|214r9f.2a,214rc5.2a
Booba|1e2v11.2h,1e2v4i.2h
M.I.A.|g6czc.25,1id6yx.27,vqohc.2d
Busta Rhymes|21fze4.2k,150n2j.2d,b3gpf.20,2h3lye.2k
Ludacris|2lgu8c.2m,1pl5bt.26,3cfr1.26,bd9jj.2a
Timbaland|1yk35k.2h,33f3b0.2h,1yk339.2h,1yk33c.2h
Stormzy|1bxyx1.2h,1bxyx7.2h,1bxyxc.2h,1bxyxh.2h
Tyler, the Creator|221862.2k,2m75jc.2k,2mbi45.2e,1dlccj.2g
Megan Thee Stallion|23nrpc.2k,2ha4vb.2m,2fz6qi.2m,2fz6qj.2m
Wu-Tang Clan|1v25b.25,5lcpw.25,16hnlr.2b
IAM|1xww27.26,1vi40q.2c
David Guetta|26mq9y.2g,erzhm.2a
Calvin Harris|15gbe2.29,2vu3dw.2a
Avicii|14r5g2.2c,15nx5x.29,mvkmw.2c,nb7se.2c
Tiësto|1c3a7q.25,55pa9.25,55pbg.25
Martin Garrix|10hosm.2b,1278xw.2f,38n3q6.2l,wrtls.2e
Armin van Buuren|p41yk.23,306hix.2n,lh4eb.2a
Swedish House Mafia|mwbh3.2a
Daft Punk|2aurjl.2b,2oboih.2b,2obpgh.2b
The Chemical Brothers|294myr.25,u07rf.25
Fatboy Slim|t8cv.24,158bh.22,1bbuyz.2b,mnd8u.24
Faithless|aivpz.28
The Prodigy|5conh.27,1674pa.2d
Robin Schulz|1a6vgl.2f,1a6vgs.2f,1a6vgw.2f,jchqs.2c
Kygo|15uiz7.2e,vo4a3.2e
Alan Walker|1x1uw0.2e,2mndey.2e,2msc2i.2g,uk0gx.2e
Marshmello|140nqv.2e,u1ub3.2e,u1ub8.2e
Lost Frequencies|tyi56.2e
Dimitri Vegas & Like Mike|mnwmu.2b
Netsky|6rve0.26,kzkah.26
2 Unlimited|w1j6f.2e,w1j67.2e,w1j6c.2e,m3s0v.2c
Eiffel 65|f6p7v.2b,150ubl.2e
Vengaboys|u5xza.2e,u5y4g.2e,r1lhy.2d,r1lpb.2d
Scooter|2dfwj,2dfv9,58hvq.22,76igr.28
Snap!|1be709,1be6zb.2h
Haddaway|r1w25.2d,m3qa7.2c,m3qax.2c
Dr. Alban|g0myw.2b,1cezqg.2g,8rwg.23,8rwj.23
Culture Beat|18il83.2g,1eq3c8.2h,1eq3cj.2h,1eq3ff.2h
Milk Inc.|30onl.26,2vtrbp.2n
Ace of Base|3shcr.26,8bgof.28,3shcv.26,30k5k.26
Technotronic|3e4ucb.2o,3e4uce.2o,3e4udz.2o,3e4u9g.2o
Lasgo|1to812.1z,63gya.28,1tyzte.2h,1tyztn.2h
Ian Van Dahl|63lt3.27,cpba.1z,bewvi.2a
DJ BoBo|57u6f.26,s0um.23,3724bi.2o,3724bw.2o
Basshunter|1i5qb.25,36oaoc.27,1mwg26.25
The Chainsmokers|19f95e.2g
Major Lazer|10onpd.2e,tdmeq.2e,tdmf2.2e
Hardwell|1teujp.2g,hngb7.2b,du6nu.2a
Eric Prydz|1a3q5p.2b,1a3q4z.2b,pn540.2a
Gigi D'Agostino|20ztda.21,bkjr.24,ioxoo.25
Pendulum|2tqwm9.2b,1xa5b.25,g7a16.2b
Clean Bandit|1av9nh.2e,1av9qx.2e,1av9r3.2e
Martin Solveig|2moeet.28,9m8w4.27,3ez19.26,16nfe0.2f
deadmau5|2rky66.2l
Skrillex|c26qt.2a,c26ri.2a,1mq4cd.2a,ity57.29
Diplo|ejugs.27,spsdh.2c,2zy3jg.2e,c2upu.29
Zedd|j6oee.2c,iwavp.2a,1g8ssh.2f,1a6vca.2f
Alesso|ng2np.2c
Steve Aoki|1rgifk.2h,f4t59.2b
Afrojack|3bzz0r.2a,b0pgx.2a,9cq68.29
Paul van Dyk|sutfl.26,suugo.27,suuo4.27,14r5tp.2b
Carl Cox|ylmn.23
Charlotte de Witte|12ospb
Amelie Lens|26l8o1.2k
Felix Jaehn|ou4mw.2d,ozm6w.2d,11tvq3.2e
Purple Disco Machine|1o7elt.2g,2wljgm.2n,2wljgn.2n
Basement Jaxx|8davv.27,8dawg.27,dz45v.27,dz45w.27
Underworld|d2z8u.25,19xgj6.2e
Massive Attack|2m8r0.26,2m8r5.26,2m9oc.26
Kraftwerk|2gdx6p.19
Jean-Michel Jarre|1ivygf.2g,454wt.27,v8zpl.2e
Clouseau|ia08l.2b,2i3f81.2m
Niels Destadsbader|14t583.2g,9cvke.29
Bart Peeters|5wup2.27,b8rks.2a,8u3ol.29,2ez5zh.2m
Raymond van het Groenewoud|1cdi2f.2h
Will Tura|6mdtx.28
Helmut Lotti|34iy5o.2l,179rlc.2g,3aio6,dj7o2.25
Pommelien Thijs|2f6700.2m,2xpp6y.2n,2egjvy.2m,2ihmmg.2m
Bazart|2e3siu.2d
Axelle Red|9x5kv.27
Dana Winner|15iiky,1fbq90,1al8r4.2f,1al8r6.2f
Laura Tesoro|l1370.2c,t0qco.2e,t0qcs.2e,t0qdn.2e
Sam Gooris|2voq0e.2n
Willy Sommers|1co925.2h,emavp.2b
Christoff|phvig.2d
Yevgueni|17dcq.25
Eva De Roovere|4j7pa.26,20jf2y.2k,4irey.27,b727j.29
Stef Bos|6e8b8
K's Choice|1m5i8t.28,yy2l3.2e,yy2l4.2e
dEUS|2ma1c.26,2ma1e.26,2ma1f.26
Hooverphonic|1qri33.2c,tyrsv.29,1cbjzs.2h,tyrt3.29
Triggerfinger|kkrcc.2c,kkrjw.2c,kksio.2c,kkt3t.2c
Tourist LeMC|1prkkb.2j,2ooh01.2m
Het Zesde Metaal|152sj6.2g,152scg.2g
Selah Sue|9qzsz.27,16ngui.2g,16nguk.2g,16ngum.2g
Stromae|o8br2.29,lwrdz.29
Angèle|1bbax1.2h,15lt2z.2g,18kdf3.2g
Ozark Henry|27gj7y.2l,1i9nnh.2i
De Kreuners|1emfmt.2h
Novastar|2t9bbn.2n,2aq5ay.2l,2icdco.2m
Johan Verminnen|mlk8d.2c
Admiral Freebee|1s56qu.2j
Absynthe Minded|1m8h9m.28,5dxff.28,1m8d0l.28
Bart Kaëll|cc2rv.2a,2voryx.2n,9cvi4.29
Salvatore Adamo|3azogd.2o,3edag.25,jlmyj.y,14ii8b.2b
Jimmy Frey|imzhg.2c,10lhst.2c
Tamino|17m89v.2g,13474r.2f,1eqc1n.2h
Black Box Revelation|8rwo8.26
Channel Zero|o3cyl.2d,o3cz0.2d,o3d0w.2d
Gers Pardoel|c95qt.2a,1al8r3.2f
Marco Z|ca2lt.2a
Tom Helsen|32j2t.26
Emma Bale|meie9.2c,1t56i5.2j
Tom Dice|67l41.28,695cz.28,6rr4o.28,701h0.28
Gustaph|242pwp.2c
Sandra Kim|sxdvc.29,t9r8o.2a,sxekk.29,1iquq4.29
Plastic Bertrand|27cd21.2l
Toots Thielemans|5v757.19,2aj1rv.23
Jo Vally|11n9jn.2f,11n9jo.2f
Luc Steeno|2i3f84.2m
Laura Lynn|5ky80.27,17t85w.2g,2voq09.2n
Free Souffriau|j2nx0.26,j2nxa.2c,4dyc9.25
Wannes Van de Velde|2bp15p.1d
Kris De Bruyne|1na1pg.24,22wsf.24,1e1fdy.2f
Zjef Vanuytsel|rfmww.29
Miel Cools|1fvjt2.2b,e4rtn.2b,13spld.13
Flip Kowlier|22wsa.24,2f2fy7.2m,v0j5s.24
Daan|bvk7z.29,1ktn1a.2i,12kqx8,1fwvap.2i
Isabelle A|22wsc.24
Praga Khan|1fi0nv.2h,1csd87.2h
Front 242|h3nql.26,h3ns1.26,h3nsr.26,h3nuw.26
Marco Borsato|79z4i.25,7aof0.28,7atz5.28,79z3f.25
André Hazes|13gs3l.1g,17rgll.1h,13gs4q.1g
Guus Meeuwis|mjpyg.2a,mjpyh.2a,mjpyj.2a,1uqcv.25
Frans Bauer|2e9q1.25,lpyd5.2c,11st3f.2c
Jan Smit|2pmig2.2f,1hozzc.2f,sgfhn.25,nr1z4.2d
Nick & Simon|rrkfv.25,rrkfw.25,44t6b.25
BLØF|31cbx.26,17cfw0.29,17cfw4.29,17cfw1.29
Doe Maar|1xuyjj.1g,1xuyjk.1g,1xuyjl.1g,1xuyjf.1g
Het Goede Doel|2irv3a.2m
De Dijk|2gienf.1n,2giell.1n
Boudewijn de Groot|13qqgr.13,1xxd2k.1a
Rob de Nijs|141ccz.x,5piy7.18,13jkbe.1i
Anouk|2id7x.26,298drq.2b,9w1nb.29
Ilse DeLange|2e0qb.25,11534u.2e,12zga.21
Suzan & Freek|3axz0y.2o,1azzr7.2h,39qzhb.2o
Snelle|2lyjkd.2h,23nodc.2k
Di-rect|2dsjj.26,65uc4.26
Gerard Joling|5ox00.27,15dwle.2a,14bc19.2g,4naw0.22
René Froger|3hcyf.27,cuwu3.2a,51k9c.27,14rv9z.2a
Lee Towers|1wipvm.1c,1xc4o6.1t
Trijntje Oosterhuis|nxjgw.2d,nxn08.2d,nxn0c.2d,nxn0g.2d
Waylon|154ijc.2g,154iut.2g,154iuu.2g
Duncan Laurence|1b2r59.2h,2gaxug.2h
Froukje|2lzaoc.2m,9ld9u,1nfm1w.2i
Jeroen van der Boom|2dj2p7.2d,51kc8.27,qinas.2a,10h3xp.2f
Ramses Shaffy|147gnz.15,hfbgk.14,1qgzzb.10,hfbbt.z
Herman van Veen|13d8oi.1d,13izpm.1h,13izr2.1h,6ubtz.1f
André van Duin|13309h.1f,13jylt.1i,3xu8r.26,17snib.1d
Willeke Alberti|12vfqo.y,143g7f.y
Danny de Munk|19phu9.1i,12ufnd.1j
Wolter Kroes|bks4n.29
Snollebollekes|vnik0
Tino Martin|2041z7.2k,rgslo.2e,rgsq3.2e,2041z6.2k
De Jeugd van Tegenwoordig|fsxas.25,fsxbi.25,fsxbm.25
Kraantje Pappie|x3nee.2b,x3nft.2c,nz6vx.2b,jl0g6.2c
Chef'Special|6e9v0.27,6e9v2.27,6e9v6.27,6e9vf.27
Rowwen Hèze|uk828.2b,uk82b.2b,uk82g.2b,uk83h.2b
Vader Abraham|22lq9a.18,22lqad.18,6ezm6.1e
Lenny Kuhr|bwpt2.1g,17p47h.1g,147nfy.17
Danny Vera|3a26bl.2n,qim9e.2d,bnrp5.2a
Davina Michelle|1vdotz.2h,26n128.2l,26n13e.2l,26n13h.2l
Roel van Velzen|2ixk9.25,caxlh.2a,5178i.27
Krezip|z2qy.23
EliZe|3yxk5.27,3yxlg.27,3yxlr.27
Tatjana|1wn4wu.1u,ga4wz.2b
Joost Klein|2g9l1b.2m,2gcmez.2m,2gebrc.2m,2g9kw2.2m
Claude Kiambe|2lgkkq.2l,2lgki6.2l
Goldband|26ydpy.2k,2uir9r.2n,2uirac.2n,2uirbi.2n
Roxy Dekker|2o7y0i.2m,39f9f7.2o,3a30mq.2o,2gugil.2m
Yves Berendse|2mcbre.2m,2lfjml.2m
Mart Hoogkamer|1jvukj.2h,1jvuo0.2h
Flemming|27amqw.2k,njck9.2d
Frank Boeijen|2ly28b.1m
Henny Vrienten|12olvx.2f,12s2bn.2f,1xuzbv.2e,2jk0v.26
Hermes House Band|2vwuaq.2n,2vwuay.2n,2vwuc9.2n
Normaal|iav9q.1i,9f61v.29
Herman Brood|2ih3c.1y
Corry Konings|13jkbx.1i,132cyj.1i,ljoq7.14
Édith Piaf|1kyxq3.k,1kyxq4.k,1kyxqb.k,2ihdfk.g
Jacques Brel|13z453.w,13z464.w,kylee.15,13z46j.w
Charles Aznavour|17nv8x.v
Johnny Hallyday|277iis.z,12herc.2a,2h8ny5.1o
Serge Gainsbourg|2t8dt1.t,25xoop.z,23qfg6.1f
Françoise Hardy|1ftahk.10,2hw3xe.10,2h1w7o.y,12dxjh.10
France Gall|3aq40n.10
Claude François|k35qw.z
Joe Dassin|145kle.14
Michel Sardou|jrire.2c,oz1u.23,oz36.23
Jean-Jacques Goldman|46ss5.20
Vanessa Paradis|1sx43.25,1ti6b.25,atkzq.2a
Patricia Kaas|1mwnrq.27,18r7gy.27,4rifk.27,4rifm.27
Alizée|1xzvi.25,341wa.25,341s0.25,337q6.26
Zaz|g36e4.2a
Indila|m91z8.2c,se7qn.2d,33js4c.2c,l91to.2c
Louane|y3uqa.2e,10vakp.2e,vxnc3.2e
Vianney|u0cau.2e,1tdda2.2j
Manu Chao|17tzkj.26,1dxp3z.27,2h4ma6.2i
Michel Fugain|2a82ht.10,9kqrd.29,9l44d.29
Gilbert Bécaud|fx9vr.z,qslxk.y,1v0ky4.2j,ohhlh.16
Mylène Farmer|1ja6n5.2i,1wvwj1.2h
Kendji Girac|1aqm4o.2e
Jacques Dutronc|yh0y2.10,7adfl.15,9qy2m.28
Francis Cabrel|349fn.25,3biu6.26,3bius.26,4rtqz.27
Daniel Balavoine|vi4n4.1f,297rkq.2l
Charles Trenet|2e9o99.l,2e9o6r.l,ks6ka.g
Nino Ferrer|26li5a.14,2a0xat.y,ok7mr.14
Michel Polnareff|u0cb8.2e,26a6xq.2l,269do7.2e
Sylvie Vartan|2oyf5p.w
Patrick Bruel|t7j3n.2b,2fkwqa.2m
Lara Fabian|34kxib.2e,5d9t6.27,b00xd.2a
Christophe Maé|aunq1.2a,9wxvd.29,1nedoo.2g
Pierre de Maere|29mf1r.2l,29mf1s.2l
Clara Luciani|2t1iri.2n,2x8wr0.2n,36uadl.2o,23hxuu.2k
Juliette Armanet|11vmjm.2f,29mf10.2l
Soprano|rdxo8.2d,rdxoa.2d,rdxoe.2d,rdxom.2d
Léo Ferré|grw52.2b
Nana Mouskouri|v7x4d.2a,xxstx.15,14eula.15,14euo9.15
Mireille Mathieu|2e1kv8.2c,75zuu.28,75zvi.28
Isabelle Boulay|10spsm.2f,10spso.2f,ftpaw.2b
Desireless|s2g7n.2e,ftrsx.2b,s2g7p.2e
Shania Twain|9hhjw.1x,miyz.22,miyy.22,miz1.22
Kenny Rogers|3928tc.1b,1gn1dv.1v
Willie Nelson|1n9pop.18,32xswx.1c,3c5vcg.1b,f95nv.z
Faith Hill|k9l1p.24,st76.24,190z.27,9mt6m.29
Carrie Underwood|oe2rn.25,oe2s0.25,oe2s3.25
Garth Brooks|135r4w.1p,1cjuy7.1u,2fm48q.1p,2fm4kl.1p
Luke Combs|1bfkt4.2h,sp9gp.2e,26lxkq.2i,2h2ray.2j
Chris Stapleton|1x4o0a.2h,15i8wr.2f,1g93ug.2i
Billy Ray Cyrus|2ixyr.23,2ixz4.23,204pgf.1t,2bkjv.26
Emmylou Harris|2fixjr.29,29d70e.24,11jjru.27,11jmbp.26
John Denver|17n9qc.19,10gdk0.18,d1n6y.19,d10jl.17
Alanis Morissette|1vm4d6.26,19s43m.2b,3t2o2.26,3t2ou.26
Sheryl Crow|21ezx.20,3m5rn.26,5ui98.27
Tracy Chapman|8t3sp.1m,2wcq7o.1w,14q9b
Norah Jones|1g1189.25,6h09x.28,9q96j.28,400ce.25
Suzanne Vega|3tz8r.26,62n39.26,ij992.2c,1tlkc3.2f
Joan Osborne|1jor0a.1u,5uceb.27,1c7m1r.2g,2wc0pn.2n
Natalie Merchant|tyza9.2e,1aqj33.2f,1aqj7i.2f,1aqj9n.2f
Jack Johnson|kj6ma.2c
Damien Rice|v7q0.21,feqt.21,4n3ee.25,20qjnt.28
Passenger|i3gqv.2b
Jason Mraz|n9oar.26,3rj4b.27,1nedfv.2g,1ggfoq.23
John Mayer|3afnw0.25,1c52yl.25,3e1whw.2f,58lar.26
Bob Seger|bhpo8.1b,1xawuq.2b,aivn5.29
James Taylor|1wtjcf.1n
Tom Waits|1ngrm2.18,1ngrs0.18
Nick Cave|4nidf.27,72mtk.28,36x1jy.2j,37lxzl.2j
Tori Amos|10gwo.1u,44wfh.25,6zz0c.28
Ben Howard|l4l1s.2a,l4lkn.28
Amy Macdonald|5ngng.25,4x34f.26,66zu4.28,g2f1u.2b
KT Tunstall|jtci.23,1ash7z.2b,1ashml.2b,tgh33.2c
Jewel|e4gt.1y,8n8di.27,8n8e8.27,a8o6m.27
Sinéad O'Connor|28fyso.1l,28fz4v.2b
Enya|2i8nq2.1n,2hts55.1n
Dolores O'Riordan|1h4le2.2e,13y6s7.2a,1gvzib.22,3duqpp.2g
Elliott Smith|1iqrxx.24,1yav3.24,4u3mk.21,thmwg.2e
Sufjan Stevens|1geg51.27,1geiio.27,1gel41.27
Kris Kristofferson|eujbk.1c,2jbh3o.2b
Tammy Wynette|1zdeux.14,jff70.19,1u0tfo.13,22iii3.28
Loretta Lynn|1pfopa.19,21zr54.w,22tjka.19,24mxs8.z
Zach Bryan|2dn5g6.2l,2bt2dc.2j
Morgan Wallen|2fjsxj.2j,2mohbw.2m,2mohby.2m,2mohc3.2m
Kacey Musgraves|19lahr.2h,2jtjbu.2h,2ez71m.2e,2ez6vb.2k
`;
