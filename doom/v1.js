/* the rules as they were, only used to carry an old game over */
window.OLD=(()=>{const Z=(()=>{
/* everything you can meet, hold, grow, build and learn */
const N=9, HP=6, FULL=6, AP=4;
/* places. l: how often it can be searched, r: risk that something is inside, loot: weights, tall: seen from three streets away, base: can become home */
const PL={
  road:{n:'街道',l:1,r:.12,x:'车都停着，没有一辆是熄火的。',loot:{scrap:5,snack:3,cloth:2,part:2,fuel:1}},
  home:{n:'居民楼',l:3,r:.22,x:'三楼还晾着衣服。',base:'便宜，安静，有个小院子',loot:{can:5,snack:4,cloth:5,wood:5,note:2,band:2,seed:3,'w:knife':1,'w:pan':1,'w:bat':1}},
  shop:{n:'便利店',l:3,r:.25,x:'门一开，还会说「欢迎光临」。',loot:{can:6,snack:8,cloth:1,band:2,fuel:1,flare:1,seed:1}},
  market:{n:'超市',l:6,r:.4,x:'购物车排得整整齐齐，没人排队。',base:'占下来白得 14 份吃的',loot:{can:9,snack:7,seed:4,cloth:3,band:2,chem:2}},
  hospital:{n:'医院',l:6,r:.45,x:'叫号屏停在 47 号。',base:'在家歇着多回 1 点生命，疗效加倍',loot:{band:8,chem:5,herb:3,serum:1,note:3,cloth:3}},
  pharm:{n:'药店',l:3,r:.25,x:'柜台上有张没写完的药方。',loot:{band:7,chem:5,herb:4,snack:1}},
  police:{n:'警局',l:5,r:.45,x:'电话还在响，响到没电为止。',base:'墙厚，防御 +5',loot:{ammo:7,scrap:4,'w:pis':2,'w:shock':1,'a:vest':1,band:2,note:1}},
  army:{n:'军营',l:5,r:.6,x:'门口的沙袋后面没有人。',loot:{ammo:9,scrap:4,'w:rif':1,'w:shot':2,'a:riot':1,bomb:2,fuel:3,flare:2}},
  school:{n:'学校',l:6,r:.35,x:'黑板上写着：明天春游。',base:'地方大，多 2 张床，每天多 1 页笔记',loot:{note:9,wood:4,cloth:3,snack:3,'w:bat':1,elec:1}},
  lib:{n:'图书馆',l:6,r:.18,x:'安静，这回是真的安静。',loot:{note:14,wood:2,seed:2,cloth:1}},
  lab:{n:'研究所',l:5,r:.55,x:'门禁卡插在门上，人不在。',loot:{note:9,chem:8,elec:6,serum:1}},
  hard:{n:'五金店',l:4,r:.2,x:'老板的计算器停在八折。',loot:{scrap:8,wood:6,part:6,chem:2,'w:axe':1}},
  site:{n:'工地',l:5,r:.25,x:'塔吊吊着一车砖，吊了很久。',loot:{wood:9,scrap:8,brick:9,part:2,'w:axe':1}},
  garage:{n:'修车厂',l:5,r:.25,x:'有辆车就差一个轮胎。',loot:{part:9,scrap:7,fuel:5,elec:2}},
  gas:{n:'加油站',l:4,r:.25,x:'油价牌还亮着，便宜得让人想哭。',loot:{fuel:11,snack:4,chem:2,can:2}},
  garden:{n:'苗圃',l:5,r:.15,x:'没人浇水，它们照样长。',loot:{seed:14,herb:5,chem:1,wood:2}},
  farm:{n:'城郊农场',l:5,r:.2,x:'稻草人还站着，挺敬业。',base:'多 2 块地，每块地多收 1 份',loot:{seed:9,potato:5,corn:4,wood:4,fuel:1}},
  mall:{n:'商场',l:6,r:.5,x:'扶梯还在走，一阶一阶，没有人。',loot:{cloth:9,elec:5,snack:3,part:2,'a:coat':2,'w:pan':1}},
  station:{n:'火车站',l:5,r:.5,x:'大屏上所有的车都晚点。',tall:1,loot:{can:4,cloth:4,part:3,flare:3,elec:2,note:1}},
  pet:{n:'宠物店',l:3,r:.1,x:'笼子都开着，有人走之前全放了。',loot:{can:5,cloth:2,snack:2}},
  park:{n:'公园',l:3,r:.15,x:'长椅上放着半盘棋。',loot:{wood:7,herb:5,seed:4}},
  water:{n:'水塔',l:2,r:.15,x:'塔身上刷着「节约用水」。',tall:1,loot:{scrap:5,part:4}},
  wheel:{n:'摩天轮',l:3,r:.3,x:'停在一半，有个座舱的灯还亮着。',tall:1,loot:{elec:5,part:5,cloth:2,snack:2}},
  tv:{n:'电视塔',l:4,r:.35,x:'全城最高的地方，风很大。',tall:1,loot:{elec:9,part:4,note:2}},
  church:{n:'教堂',l:3,r:.25,x:'蜡烛都烧完了，彩窗还在。',tall:1,loot:{cloth:4,wood:4,can:3,band:2}},
};
const COUNT={home:21,shop:5,pharm:2,hard:2,market:1,hospital:1,police:1,army:1,school:1,lib:1,lab:1,site:1,garage:1,gas:1,garden:1,farm:1,mall:1,station:1,pet:1,park:2,water:1,wheel:1,tv:1,church:1};
/* things. f: food value */
const IT={
  wood:{n:'木料',m:1},scrap:{n:'废铁',m:1},cloth:{n:'布',m:1},part:{n:'零件',m:1},brick:{n:'砖',m:1},chem:{n:'药剂',m:1},elec:{n:'电子件',m:1},fuel:{n:'汽油',m:1},
  note:{n:'笔记',m:1,x:'拿回家研究科技'},heart:{n:'尸王结晶',m:1,x:'做疫苗用'},
  ammo:{n:'子弹',x:'开枪用'},arrow:{n:'箭',x:'弓和弩用，不响'},
  can:{n:'罐头',f:3},snack:{n:'饼干',f:1},egg:{n:'鸡蛋',f:1},
  potato:{n:'土豆',f:1},tomato:{n:'番茄',f:1},corn:{n:'玉米',f:2},pumpkin:{n:'南瓜',f:3},berry:{n:'草莓',f:2},pep:{n:'辣椒',m:1},herb:{n:'草药',h:1,x:'生命 +1'},
  stew:{n:'土豆炖罐头',f:6,meal:1},soup:{n:'玉米浓汤',f:5,h:1,meal:1},fry:{n:'番茄炒蛋',f:5,ap:1,meal:1},pie:{n:'南瓜派',f:5,h:1,ap:1,meal:1},jam:{n:'草莓酱',f:4,h:2,meal:1},hot:{n:'末日火锅',f:6,h:1,ap:2,meal:1},
  band:{n:'绷带',h:2,x:'生命 +2'},salve:{n:'草药膏',h:4,x:'生命 +4'},anti:{n:'抗生素',x:'感染多撑 3 天'},serum:{n:'血清',x:'治好感染'},
  flare:{n:'信号弹',x:'告诉对方你在哪边，丧尸也看得见'},molo:{n:'燃烧瓶',p:5,noise:1,x:'每只都烧掉 5'},bomb:{n:'土炸弹',p:10,noise:4,x:'每只都炸掉 10，很响'},bait:{n:'闹钟',x:'放在隔壁街，把丧尸引过去'},
};
/* crops. d: days, y: harvest */
const CR={
  potato:{n:'土豆',d:3,y:4},tomato:{n:'番茄',d:3,y:4},herb:{n:'草药',d:3,y:3},pep:{n:'辣椒',d:3,y:3},
  corn:{n:'玉米',d:4,y:4},berry:{n:'草莓',d:4,y:4},cotton:{n:'棉花',d:4,y:4,to:'cloth'},sun:{n:'向日葵',d:4,y:2,to:'fuel',x:'榨油，能当汽油'},
  pumpkin:{n:'南瓜',d:5,y:3},
};
const COOK={
  stew:{potato:2,can:1},soup:{corn:2,potato:1},fry:{tomato:2,egg:1},pie:{pumpkin:1,egg:1},jam:{berry:3},hot:{potato:2,tomato:1,pep:1,can:1},
};
/* the dead. hp, b: bite chance, d: damage, s: steps a night */
const ZB={
  walk:{n:'走尸',hp:2,b:.3,d:1,s:1,x:'慢，但是多'},
  run:{n:'跑尸',hp:2,b:.5,d:1,s:3,x:'比你跑得快'},
  fat:{n:'胖尸',hp:5,b:.25,d:1,s:1,x:'近身打死会炸，掉 1 点生命'},
  deaf:{n:'听声的',hp:4,b:.6,d:2,s:2,x:'看不见你。不出声，它就不咬'},
  tin:{n:'铁皮尸',hp:9,b:.4,d:1,s:1,x:'穿着防暴服，得用狠的'},
  king:{n:'尸王',hp:22,b:.7,d:2,s:1,x:'别一个人上'},
};
/* weapons. p: power, d: wear, noise, a: ammo, all: hits each one, far: can shoot the next street, lead: they bite less, stun */
const WP={
  fist:{n:'空手',p:1,d:0,x:'总比没有强'},
  knife:{n:'菜刀',p:2,d:14,x:'安静，趁手'},bat:{n:'球棒',p:2,d:20,x:'安静，耐用'},pan:{n:'平底锅',p:2,d:40,x:'敲不坏，还能煎蛋'},axe:{n:'消防斧',p:4,d:14,x:'一下是一下'},
  nail:{n:'钉棒',p:3,d:18,c:{wood:2,scrap:2},t:'nail',x:'球棒加一把钉子'},spear:{n:'长矛',p:4,d:18,lead:1,c:{wood:3,scrap:2},t:'spear',x:'扎得远，少挨一半咬'},
  mach:{n:'砍刀',p:6,d:24,c:{scrap:5,part:1,cloth:1},t:'mach',x:'磨了一整天'},shock:{n:'电棍',p:4,d:20,stun:1,c:{scrap:3,elec:3},t:'volt',x:'电过的这一轮不还手'},
  saw:{n:'电锯',p:11,d:40,noise:2,a:'fuel',c:{scrap:5,part:5,elec:1},t:'saw',x:'喝油，很响，很痛快'},
  bow:{n:'弓',p:3,d:30,a:'arrow',far:1,lead:1,c:{wood:3,cloth:2},t:'bow',x:'不响，能隔街射'},xbow:{n:'弩',p:6,d:30,a:'arrow',far:1,lead:1,c:{wood:3,scrap:3,part:2},t:'xbow',x:'不响，狠'},
  pis:{n:'手枪',p:5,d:40,noise:2,a:'ammo',far:1,lead:1,x:'能隔街射，一响全知道'},shot:{n:'霰弹枪',p:4,d:30,noise:3,a:'ammo',n2:2,all:1,x:'一喷一片'},
  rif:{n:'步枪',p:10,d:40,noise:3,a:'ammo',n2:2,far:1,lead:1,x:'能隔街射，最准'},flame:{n:'喷火器',p:8,d:30,noise:1,a:'fuel',all:1,c:{scrap:6,part:4,chem:2},t:'flame',x:'每只都烧，喝油'},
};
/* one extra on each weapon */
const MOD={
  barb:{n:'倒刺',x:'威力 +2',for:'近战',c:{scrap:3},t:'mach'},volt:{n:'通电',x:'打完这一轮，它们少咬一半',for:'近战',c:{elec:3,part:1},t:'volt'},
  sil:{n:'消音器',x:'动静小 2 格',for:'枪',c:{scrap:3,part:2},t:'mod'},scope:{n:'瞄准镜',x:'威力 +2',for:'远程',c:{elec:1,part:2},t:'mod'},
};
const AR={coat:{n:'厚外套',a:.25,c:{cloth:5},t:'band'},vest:{n:'防刺服',a:.4,c:{cloth:5,scrap:4},t:'tin'},riot:{n:'防暴服',a:.6,c:{cloth:6,scrap:8,part:3},t:'conc'}};
const GEAR={
  arrow:{y:6,c:{wood:1,scrap:1},t:'bow'},ammo:{y:6,c:{scrap:2,chem:1},t:'reload'},molo:{y:2,c:{fuel:1,cloth:1},t:'molo'},bomb:{y:1,c:{scrap:2,chem:2,part:1},t:'xbow'},bait:{y:1,c:{part:1,elec:1}},
  band:{y:2,c:{cloth:2},t:'band'},salve:{y:1,c:{herb:3,cloth:1},t:'salve'},anti:{y:1,c:{chem:3,herb:2},t:'anti'},serum:{y:1,c:{chem:5,herb:3,elec:1},t:'serum'},flare:{y:1,c:{chem:1,cloth:1}},
};
const PACK=[{n:'书包',cap:14},{n:'登山包',cap:22,c:{cloth:6,part:2}},{n:'大军包',cap:32,c:{cloth:10,scrap:4,part:4}}];
/* what can be learned: six lines, five steps, c: pages of notes */
const LINE={farm:'种地',build:'盖房',blade:'冷兵器',gun:'枪和火',med:'医疗',tech:'机电'};
const TE={
  compost:{b:'farm',n:'堆肥',c:3,x:'每块地多收 1 份'},rain:{b:'farm',n:'接雨水',c:6,x:'能做集雨桶，自动浇地'},coop:{b:'farm',n:'养鸡',c:9,x:'能盖鸡窝，天天有蛋'},green:{b:'farm',n:'大棚',c:15,x:'能盖大棚：多 3 块地，不怕冷，踩不坏'},hydro:{b:'farm',n:'良种',c:22,x:'所有庄稼早熟 1 天'},
  tin:{b:'build',n:'铁皮墙',c:4,x:'墙升到第 2 级'},spike:{b:'build',n:'地刺',c:7,x:'能挖地刺'},brick:{b:'build',n:'砖墙',c:11,x:'墙升到第 3 级'},tower:{b:'build',n:'瞭望塔',c:15,x:'能盖瞭望塔，看清整座城的丧尸'},conc:{b:'build',n:'钢筋水泥',c:24,x:'墙升到第 4 级'},
  nail:{b:'blade',n:'钉棒',c:2,x:'能做钉棒'},spear:{b:'blade',n:'长矛',c:5,x:'能做长矛'},mach:{b:'blade',n:'锻刀',c:9,x:'能做砍刀，能装倒刺'},volt:{b:'blade',n:'通电',c:14,x:'能做电棍，刀上也能通电'},saw:{b:'blade',n:'电锯',c:20,x:'能做电锯'},
  bow:{b:'gun',n:'弓箭',c:3,x:'能做弓和箭'},molo:{b:'gun',n:'燃烧瓶',c:5,x:'能做燃烧瓶'},reload:{b:'gun',n:'复装子弹',c:10,x:'能自己做子弹'},xbow:{b:'gun',n:'弩和土炸弹',c:13,x:'能做弩、土炸弹'},mod:{b:'gun',n:'枪械改装',c:18,x:'消音器、瞄准镜'},flame:{b:'gun',n:'重火力',c:26,x:'喷火器、自动炮塔'},
  band:{b:'med',n:'针线活',c:2,x:'能做绷带、厚外套'},salve:{b:'med',n:'草药膏',c:5,x:'能做草药膏'},anti:{b:'med',n:'抗生素',c:10,x:'能做抗生素'},serum:{b:'med',n:'血清',c:16,x:'能做血清'},vacc:{b:'med',n:'疫苗',c:30,x:'能盖实验台，做出疫苗'},
  bike:{b:'tech',n:'自行车',c:4,x:'能修自行车，1 体力走 2 条街'},gen:{b:'tech',n:'发电机',c:8,x:'能装发电机、电灯'},solar:{b:'tech',n:'太阳能',c:14,x:'能装太阳能板'},truck:{b:'tech',n:'皮卡',c:18,x:'能修皮卡，1 体力走 4 条街，多装 14 件'},radio:{b:'tech',n:'电台',c:24,x:'能架电台、拉电网'},
};
/* what can be put up at home. m: how many, d: defence, e: power needed, g: power made, cf: comfort */
const BU={
  wall:{n:'围墙',m:4,g4:['木栅栏','铁皮墙','砖墙','水泥墙'],d4:[4,9,16,25],c4:[{wood:6},{scrap:9,wood:3},{brick:12,scrap:3},{brick:16,scrap:10,part:4}],t4:['','tin','brick','conc'],x:'挡住尸潮'},
  bed:{n:'床',m:8,c:{wood:3,cloth:2},cf:1,x:'一张床能收留一个幸存者，有空床，夜里可能有人来敲门'},
  stove:{n:'灶台',m:1,c:{scrap:3,brick:1,wood:2},cf:2,x:'能做饭'},
  bench:{n:'工作台',m:1,c:{wood:4,scrap:3},x:'能做武器、改装、修东西'},
  desk:{n:'书桌',m:1,c:{wood:3,cloth:1},cf:1,x:'每天多 1 页笔记'},
  plot:{n:'田地',m:8,c:{wood:2},x:'多一块地'},
  barrel:{n:'集雨桶',m:1,c:{scrap:4,part:2},t:'rain',x:'每天自动浇地'},
  coop:{n:'鸡窝',m:2,c:{wood:5,cloth:1,scrap:2},t:'coop',cf:2,x:'每天 2 个鸡蛋'},
  green:{n:'大棚',m:1,c:{wood:4,scrap:5,cloth:5,part:2},t:'green',cf:2,x:'多 3 块地，不怕冷，踩不坏'},
  spike:{n:'地刺',m:3,c:{wood:3,scrap:4},t:'spike',d:4,x:'防御 +4'},
  tower:{n:'瞭望塔',m:1,c:{wood:8,scrap:5,part:2},t:'tower',d:5,x:'防御 +5，看见全城丧尸'},
  gen:{n:'发电机',m:1,c:{part:5,scrap:4,elec:1},t:'gen',g:3,x:'每天喝 1 份汽油，发 3 格电'},
  solar:{n:'太阳能板',m:3,c:{elec:3,part:2,scrap:2},t:'solar',g:2,x:'发 2 格电，不要油'},
  lamp:{n:'电灯',m:1,c:{elec:2,part:1},t:'gen',e:1,cf:4,x:'晚上亮着'},
  turret:{n:'自动炮塔',m:2,c:{scrap:8,part:5,elec:4},t:'flame',e:2,d:12,x:'防御 +12'},
  efence:{n:'电网',m:1,c:{scrap:8,elec:4,part:3},t:'radio',e:2,d:10,x:'防御 +10'},
  radio:{n:'电台',m:3,c:{elec:6,part:4,scrap:4},t:'radio',e:1,x:'架三次，凑成一台能传出城的'},
  labb:{n:'实验台',m:1,c:{chem:6,elec:4,part:3,brick:4},t:'vacc',e:1,x:'能做疫苗'},
  kennel:{n:'狗窝',m:1,c:{wood:3,cloth:2},cf:2,x:'小狗在家也长本事'},
  /* only for being happy */
  rug:{n:'旧地毯',m:1,c:{cloth:4},cf:2,fun:1,x:'光脚踩上去，像以前'},sofa:{n:'沙发',m:1,c:{wood:3,cloth:4},cf:3,fun:1,x:'两个人刚好，加狗就挤了'},
  photo:{n:'照片墙',m:1,c:{wood:2,cloth:1},cf:2,fun:1,x:'以前的人，现在的人'},swing:{n:'秋千',m:1,c:{wood:4,scrap:2},cf:3,fun:1,x:'末日了也要荡'},
  flower:{n:'花坛',m:1,c:{brick:3,wood:1},cf:3,fun:1,x:'不能吃，好看'},guitar:{n:'吉他',m:1,c:{wood:3,part:2},cf:3,fun:1,x:'少一根弦，照样弹'},
  bath:{n:'浴缸',m:1,c:{scrap:4,brick:4,part:2},cf:4,fun:1,x:'热水，就是奢侈'},film:{n:'投影仪',m:1,c:{elec:4,part:2,cloth:2},t:'gen',e:1,cf:5,fun:1,x:'只有一部片子，看了二十遍'},
};
const MOVE=[{n:'走路',s:1},{n:'自行车',s:2,c:{part:4,scrap:3},t:'bike'},{n:'皮卡',s:4,c:{part:10,scrap:8,elec:2,fuel:3},t:'truck',cap:14}];
/* a convoy passes every third day and takes food for things. v: what one is worth, q: how many they carry */
const CAR={wood:{v:2,q:10},scrap:{v:2,q:10},cloth:{v:2,q:8},brick:{v:2,q:10},part:{v:4,q:5},chem:{v:4,q:5},elec:{v:5,q:4},fuel:{v:4,q:4},ammo:{v:1,q:12},seed:{v:3,q:4},serum:{v:16,q:1}};
const LV=[
  {n:'落脚点',x:'有门，能锁。'},
  {n:'据点',x:'锅里有东西在响。',q:{wall:1,bed:2,stove:1,te:3}},
  {n:'营地',x:'晚上有人守夜，你能睡踏实了。',q:{wall:2,bench:1,te:8,sv:1,cf:12}},
  {n:'小镇',x:'有人开始为谁洗碗吵架了，真好。',q:{wall:3,te:15,sv:3,cf:25,pw:2}},
  {n:'家园',x:'你们不再数日子了。',q:{wall:4,te:20,sv:5,cf:40}},
];
const ROLE={
  run:{n:'快递员',x:'每天头一次赶路不花体力'},nurse:{n:'护士',x:'用药多回 1 点，被咬了多撑 2 天'},fire:{n:'消防员',x:'近战威力 +1'},
  grow:{n:'农学生',x:'亲手收的地，每块多 1 份'},fix:{n:'修车工',x:'每次搜东西，多 1 份废铁或零件'},read:{n:'图书管理员',x:'每次研究多记 1 页笔记'},
};
/* people to find. j: what they are best at */
const JOB={farm:{n:'种地',x:'每天帮你浇地'},guard:{n:'站岗',x:'防御 +3'},seek:{n:'找东西',x:'每天带回 1 份材料'},study:{n:'研究',x:'每天 1 页笔记'},rest:{n:'歇着',x:'在家陪小狗'}};
const SV=[
  {n:'老周',j:'farm',at:'farm',x:'种了四十年地。「丧尸来不来，苗都得浇。」'},
  {n:'小鹿',j:'study',at:'lib',x:'高三学生，抱着一摞卷子。「高考……还考吗？」'},
  {n:'陈姐',j:'guard',at:'police',x:'前保安队长，一个人守着一扇门守了九天。'},
  {n:'阿勇',j:'seek',at:'garage',x:'修车的，口袋里永远有螺丝。「别扔，有用。」'},
  {n:'方医生',j:'study',at:'hospital',x:'最后一个没走的医生。TA 说病人还没走完。'},
  {n:'豆包',j:'seek',at:'mall',x:'十二岁，一个人在商场的帐篷里住了两周，过得比你好。'},
  {n:'林婆婆',j:'farm',at:'church',x:'八十一岁，眼神比你好。「孩子，你后面。」'},
  {n:'大壮',j:'guard',at:'site',x:'工地上的，一只手能拎两袋水泥。怕黑。'},
  {n:'苏老师',j:'study',at:'school',x:'教地理的，全城的路都在 TA 脑子里。'},
  {n:'阿吉',j:'seek',at:'station',x:'等一趟晚点的车，等了十三天。「看来是不来了。」'},
];
const WX={
  dull:{n:'阴天',x:'跟昨天差不多。'},rain:{n:'下雨',x:'地不用浇了，枪声也传不远。'},fog:{n:'大雾',x:'只看得见脚下这条街。'},heat:{n:'闷热',x:'今晚多饿 1 点。'},cold:{n:'降温',x:'今天庄稼不长，大棚里的照长。'},
  red:{n:'红月',x:'今晚冒出来的丧尸翻倍。'},clear:{n:'大晴天',x:'天好得不像话，每人体力 +1。'},
};
/* cards. c: [choice, effects, what happened]. need: only then; hp food ap inf z(zombies) g(gain) lose, p: chance, else the second pair */
const EV=[
  {t:'冰箱里还有一盒冰淇淋，没化完。',c:[['吃！',{food:1,hp:1},'化了一半，好吃得想哭。'],['留给对方',{g:{snack:2}},'你知道带不到的。你带了两包饼干代替。']]},
  {t:'门后有人在哭。',c:[['开门',{p:.6,g:{can:2,band:1}},'是台忘了关的婴儿监视器。旁边的柜子没人动过。',{z:['run']},'哭声停了。它转过头来。'],['不开',{},'你走出去很远，还在听。']]},
  {t:'墙上贴满了寻人启事，有一张是新的，墨还没干。',c:[['在下面写上今天的日期',{g:{note:1}},'让看见的人知道，今天还有人活着。'],['撕一张空白的带走',{g:{flare:1}},'背面卷着一支信号弹，像是专门留给谁的。']]},
  {t:'一辆警车的喇叭卡住了，一直响。',c:[['冲过去拔线',{p:.65,g:{ammo:5}},'三秒钟。后备箱里还有子弹。',{hp:-1,z:['walk','walk']},'你拔掉了，它们也到了。'],['趁它响，走另一边',{g:{scrap:2}},'全城的丧尸都在听歌。']]},
  {t:'自动售货机还通着电。',c:[['投币',{g:{snack:3}},'末日了，它还找零。'],['踹它',{p:.5,g:{snack:5,can:1}},'哗啦一声，全下来了。',{hp:-1},'它赢了。']]},
  {t:'楼顶有人用床单写了三个字：别过来。',c:[['信',{hp:1},'你绕了一圈，路上在台阶上坐了一会儿。'],['上去看看',{p:.5,g:{can:3,ammo:3}},'人早走了，东西没走。',{z:['fat','walk']},'TA 是好意。']]},
  {t:'一架钢琴，琴盖开着。',c:[['弹一个音',{p:.7,hp:2},'就一个音。你站着听它散掉。',{z:['deaf']},'有别的东西也在听。'],['拆弦',{g:{part:3}},'对不起了，肖邦。']]},
  {t:'地上有一条完整的胶带脚印，写着：安全。',c:[['跟着走',{p:.7,g:{wood:2,cloth:2,can:1}},'尽头是个收拾得很干净的小屋子。',{hp:-1},'胶带是很久以前贴的了。'],['不跟',{},'你给它补了个问号。']]},
  {t:'一个书包，里面是没写完的寒假作业。',c:[['替 TA 写一题',{g:{note:2}},'答案是 x 等于 3。你检查了两遍。'],['翻翻别的',{g:{snack:2}},'最底下压着两包干脆面。懂事。']]},
  {t:'一只丧尸被卡在旋转门里，一圈一圈地转。',c:[['解决它',{hp:-1,g:{ammo:2,cloth:1}},'它转过来的时候，你俩都吓了一跳。'],['看一会儿',{hp:1},'你笑出声了，好久没笑了。']]},
  {t:'药柜锁着，密码是四位数。墙上挂着一张全家福。',c:[['试照片背面的日期',{g:{band:2,chem:2}},'对了。你把照片摆正。'],['砸',{g:{chem:2},noise:2},'砸开了，声音传出去两条街。']]},
  {t:'一个孩子留的纸条：如果你看见我妈妈，告诉她我在外婆家。',c:[['把纸条贴到更显眼的地方',{hp:1,g:{note:1}},'你用掉了最后一截胶带。'],['收起来，以后替 TA 找',{g:{cloth:1,snack:1}},'纸条下面压着 TA 留给妈妈的饼干。你只拿了一半。']]},
  {t:'消防栓漏水，积成一个小水塘，里头居然有鱼。',c:[['捞',{food:2},'手抓的，生火烤了。'],['放着',{hp:1},'它们比你自由。']]},
  {t:'广播忽然响了：「如果有人听见，请……」然后没了。',c:[['原地等下一句',{g:{elec:2,note:1}},'没等到。你把喇叭拆走了。'],['对着喇叭喊一声',{p:.5,g:{flare:2}},'没人回。你在底下找到了两支信号弹。',{z:['walk','run']},'有东西回了。']]},
  {t:'一间上了锁的地下室，里头有人敲门，三长两短。',c:[['也敲三长两短',{g:{can:2,seed:2}},'门缝里塞出来一个袋子，还有张纸条：别开门，我病了。谢谢你。'],['开门',{z:['walk'],g:{can:3}},'TA 已经不是 TA 了。']]},
  {t:'屋顶上能看见整片街区。',c:[['歇一会儿',{hp:2},'风是干净的。'],['记下来',{see:2},'你把周围两条街都看了一遍。']]},
  {t:'一家婚纱店，橱窗里的模特歪了。',c:[['扶正',{hp:1},'你也不知道为什么要扶。'],['拆布料',{g:{cloth:5}},'白的，蕾丝边，拿来做绷带最好。']]},
  {t:'一只鹅。活的。很凶。',c:[['抢它守着的蛋',{p:.6,g:{egg:4}},'你赢了，伤的是自尊。',{hp:-1},'丧尸都没咬过你这么多口。'],['给它让路',{},'它看了你一眼，算你识相。']]},
  {t:'棋盘上摆着残局，对面坐着一只丧尸，没动。',c:[['走一步',{p:.75,g:{note:2,wood:1}},'它没动。你将军了。',{z:['walk']},'它不服。'],['走开',{},'它大概还在想下一步。']]},
  {t:'一辆冷藏车，门没锁。',c:[['开',{p:.65,g:{can:4,fuel:1}},'冻得好好的。',{z:['fat']},'冻得好好的，它也是。'],['放油',{g:{fuel:3}},'滴滴答答，接了三桶。']]},
  {t:'一部电话响了。',c:[['接',{p:.5,g:{note:3}},'「您好，这里是问卷调查。」你认真答完了，还记了笔记。',{hp:1},'那头没说话，只有呼吸声。过了一会儿说：「真好，还有人。」'],['不接',{},'它响了十一声。']]},
  {t:'路边躺着一个受伤的人，手捂着胳膊。',c:[['给 TA 绷带',{lose:{band:1},g:{ammo:4,note:1}},'「城北别去。」TA 把子弹全给了你。','band'],['问 TA 是不是被咬了',{g:{serum:1}},'TA 点点头，把一支血清推给你：「太晚了，你拿着。」',null]],once:1},
  {t:'楼道里有一排鞋，最小的那双是新的。',c:[['都翻一遍',{g:{cloth:3,snack:1}},'你把那双小的放回去了。'],['轻轻走过去',{hp:1},'你也不知道在怕吵醒谁。']]},
  {t:'一台娃娃机，里头的玩偶全在看你。',c:[['抓一个',{p:.4,hp:2,g:{cloth:1}},'抓到了！抓到了！你想马上告诉 TA。',{},'末日了，它的爪子还是松的。'],['拆了',{g:{elec:2,part:2}},'玩偶自由了。']]},
];
/* what the two of you do under one roof, once a day */
const FUN=[
  '你俩抢最后一块饼干，狗赢了。','你教 TA 怎么装弹，TA 教你怎么煎蛋不糊。','你俩躺在屋顶上数星星，数到十七，睡着了。','停电了，你俩用手电在墙上比影子。TA 比的那个说是兔子。',
  '你俩把围墙刷了一遍，颜色吵了一下午。','TA 剪了你的头发。你三天没照镜子。','你俩给每只鸡都起了名字，第二天谁也分不清。','下雨，你俩把所有的锅都搬出去接水，叮叮当当，像个乐队。',
  '你俩列了一张清单：等一切结束以后要吃什么。写了四页。','半夜听见动静，你俩同时抄起平底锅。是狗。',
];
const LK=['会摇尾巴了','会坐下了','会闻丧尸了','会叼东西回来','全城最厉害的狗'];
/* rules. The state is plain JSON. Both phones replay the same list of actions in the same order, so chance is drawn from the action itself. */
let R=Math.random;
const mul=s=>{let h=1779033703;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19}h>>>=0;return()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const ri=n=>Math.floor(R()*n),pick=a=>a[ri(a.length)],mix=a=>{for(let i=a.length-1;i>0;i--){const j=ri(i+1);[a[i],a[j]]=[a[j],a[i]]}return a},hit=p=>R()<p,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const id=(x,y)=>y*N+x,X=i=>i%N,Y=i=>Math.floor(i/N),inn=(x,y)=>x>=0&&y>=0&&x<N&&y<N,far=(a,b)=>Math.abs(X(a)-X(b))+Math.abs(Y(a)-Y(b)),ring=(a,b)=>Math.max(Math.abs(X(a)-X(b)),Math.abs(Y(a)-Y(b)));
const D4={n:[0,-1],e:[1,0],s:[0,1],w:[-1,0]};
const next4=i=>Object.values(D4).map(([a,b])=>[X(i)+a,Y(i)+b]).filter(([a,b])=>inn(a,b)).map(([a,b])=>id(a,b));
const add=(o,k,n)=>{o[k]=(o[k]||0)+n;if(o[k]<=0)delete o[k]};
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
const list=o=>Object.entries(o).map(([k,n])=>`${nm(k)}${n>1?'×'+n:''}`).join('、');
const nm=k=>k==='seed'?'种子':k.startsWith('s:')?CR[k.slice(2)].n+'种子':k.startsWith('w:')?WP[k.slice(2)].n:k.startsWith('a:')?AR[k.slice(2)].n:IT[k].n;
/* where b lies, seen from a */
function way(a,b){const dx=X(b)-X(a),dy=Y(b)-Y(a);if(!dx&&!dy)return '就在这条街';const ns=Math.abs(dy)*2>=Math.abs(dx)?(dy<0?'北':'南'):'',ew=Math.abs(dx)*2>=Math.abs(dy)?(dx>0?'东':'西'):'';const d=Math.abs(dx)+Math.abs(dy);return (ew+ns)+'边'}
const about=d=>d<=2?'很近':d<=5?'四五条街':d<=8?'七八条街':'很远';
const Zs=k=>[k,ZB[k].hp];
const kind=day=>{const r=R();return day<3?(r<.85?'walk':'run'):day<8?(r<.6?'walk':r<.82?'run':r<.93?'fat':'deaf'):day<16?(r<.45?'walk':r<.68?'run':r<.82?'fat':r<.93?'deaf':'tin'):(r<.35?'walk':r<.58?'run':r<.73?'fat':r<.86?'deaf':'tin')};

function create(seed,names,roles){
  R=mul(seed);
  const S={v:1,seed,day:0,t:Array.from({length:N*N},()=>null),p:[],met:0,base:null,dogs:[],sv:{},te:[],done:[],ev:[],raid:0,rn:0,won:[],end:null,wx:'dull',log:[],bk:[]};
  /* two ends of the city, one of the two diagonals */
  const f=hit(.5),a=id(f?ri(2)+7:ri(2),ri(2)),b=id(f?ri(2):ri(2)+7,ri(2)+7),at=hit(.5)?[a,b]:[b,a];
  const put=(k,ok)=>{const c=mix([...S.t.keys()].filter(i=>!S.t[i]&&ok(i)));const i=c.length?c[0]:S.t.findIndex(x=>!x);S.t[i]={k,l:PL[k].l,z:[],g:{},s:0};return i};
  at.forEach(i=>S.t[i]={k:'home',l:3,z:[],g:{},s:0});
  const near=(i,w,lo,hi)=>{const d=far(i,at[w]);return d>=lo&&d<=hi},mid=i=>far(i,at[0])>=4&&far(i,at[1])>=4,off=i=>far(i,at[0])>2&&far(i,at[1])>2;
  put('pet',i=>near(i,0,2,4));const pk=put('park',i=>near(i,1,2,4));S.t[pk].dog='h';S.t.find(x=>x&&x.k==='pet').dog='g';
  put('garden',i=>near(i,1,2,5));put('water',i=>near(i,0,1,3));put('church',i=>near(i,1,1,3));put('wheel',i=>near(i,0,4,7));put('tv',mid);
  for(const k of['army','lab','mall','hospital','police'])put(k,off);
  const used={};S.t.forEach(x=>x&&(used[x.k]=(used[x.k]||0)+1));used.home-=2;
  for(const [k,n] of Object.entries(COUNT))for(let j=used[k]||0;j<n;j++)put(k,()=>true);
  S.t.forEach((x,i)=>{if(!x)S.t[i]={k:'road',l:1,z:[],g:{},s:0}});
  SV.forEach((s,i)=>{const t=S.t.find(x=>x.k===s.at&&x.sv===undefined);if(t)t.sv=i});
  mix([...S.t.keys()].filter(i=>far(i,at[0])>1&&far(i,at[1])>1)).slice(0,20).forEach((i,j)=>{S.t[i].z.push(Zs(j<17?'walk':'run'));if(PL[S.t[i].k].r>.42)S.t[i].z.push(Zs('walk'))});
  S.p=[0,1].map(w=>({n:names[w],r:roles[w],i:at[w],hp:HP,food:4,ap:AP,mv:0,bag:{can:2,band:1,flare:1},wp:[{k:hit(.5)?'bat':'knife',d:16,l:0}],cur:0,ar:'',pack:0,ride:0,inf:0,down:0,slept:false,up:0,k:0,log:[],ev:null,got:{},pat:[],sn:0}));
  look(S,0);look(S,1);
  dawn(S);
  S.p.forEach(p=>{p.log=[`你在${PL[S.t[p.i].k].n}里醒过来。手机有信号，可是地图加载不出来。`]});
  return S;
}
const other=(S,w)=>S.p[1-w];
const same=(S,w)=>S.p[0].i===S.p[1].i;
const note=(S,w,x)=>{const p=S.p[w];p.log.unshift(x);if(p.log.length>14)p.log.length=14};
const both=(S,x)=>{note(S,0,x);note(S,1,x)};
const dogOf=(S,w)=>S.dogs.find(d=>d.o===w);
const dl=d=>d?Math.min(5,1+Math.floor(d.xp/4)):0;
function look(S,w){
  const p=S.p[w],m=S.met?3:1<<w,wide=S.wx==='fog'?0:1;
  S.t.forEach((t,i)=>{if(ring(i,p.i)<=wide)t.s|=m});
}
/* what a player can see alive right now */
function sees(S,w,i){
  if(S.met&&S.base!=null&&S.done.includes('tower'))return true;
  const v=q=>ring(i,S.p[q].i)<=(S.wx==='fog'?0:1)||dogOf(S,q)&&far(i,S.p[q].i)<=2+(dl(dogOf(S,q))>2?1:0);
  return v(w)||S.met&&(v(1-w)||S.base!=null&&ring(i,S.base)<=1);
}
const has=(S,k)=>S.te.includes(k);
const num=(S,k)=>S.done.filter(x=>x===k).length;
const cap=p=>PACK[p.pack].cap+(MOVE[p.ride].cap||0);
const load=p=>sum(p.bag);
const home=(S,w)=>S.base!=null&&S.p[w].i===S.base;
const st=S=>S.st;
const wearBig=S=>S.lv>=2;
const maxHp=S=>HP+(comfort(S)>=20?1:0)+(comfort(S)>=35?1:0);
const maxAp=S=>AP+(comfort(S)>=6?1:0)+(comfort(S)>=16?1:0);
/* power goes to whatever was built first */
function power(S){
  if(S.base==null)return {g:0,u:0,on:[]};
  let g=num(S,'solar')*2+(S.oil?3:0);const all=g,on=[];let u=0;
  for(const k of S.done){const e=BU[k].e||0;if(!e)continue;u+=e;if(g>=e){g-=e;on.push(k)}}
  return {g:all,u,on};
}
function comfort(S){
  if(S.base==null)return 0;const on=power(S).on;
  return S.done.reduce((a,k)=>a+(BU[k].cf&&(!BU[k].e||on.includes(k))&&!(S.bad||[]).includes(k)?BU[k].cf:0),0)+S.dogs.length*2+Object.keys(S.sv).length;
}
const wall=S=>num(S,'wall')?BU.wall.d4[num(S,'wall')-1]:0;
const arm=(S,w)=>{const p=S.p[w],a=p.wp[p.cur];return a&&a.d>0?a:{k:'fist',d:0,l:0}};
function pw(S,w,a=arm(S,w)){const W=WP[a.k],m=a.m;return W.p+(a.l||0)*(W.p>5?2:1)+(m==='barb'||m==='scope'?2:0)+(!W.a&&S.p[w].r==='fire'?1:0)}
function guard(S){
  if(S.base==null)return 0;const on=power(S).on,ok=k=>!(S.bad||[]).includes(k);
  let d=wall(S)*(ok('wall')?1:.5)+num(S,'spike')*4*(ok('spike')?1:0)+(num(S,'tower')&&ok('tower')?5:0)+on.filter(k=>k==='turret'&&ok(k)).length*12+(on.includes('efence')&&ok('efence')?10:0)+(S.prep||0)+(S.t[S.base].k==='police'?5:0);
  for(const i in S.sv)if(S.sv[i]==='guard')d+=SV[i].j==='guard'?5:3;
  [0,1].forEach(w=>{if(home(S,w)&&!S.p[w].down)d+=pw(S,w)});
  S.dogs.forEach(g=>{if(g.o==='b'||home(S,g.o))d+=dl(g)});
  return Math.round(d);
}
const horde=S=>Math.round(5+S.rn*3.6+S.day*.32+(S.rn%4===3?8:0));
const steps=S=>w=>MOVE[S.p[w].ride].s;
function cost(S,c){const m=S.st;const lack=Object.entries(c).filter(([k,n])=>(m[k]||0)<n);return lack.length?'还差'+lack.map(([k,n])=>nm(k)+(n-(m[k]||0))).join('、'):''}
function pay(S,c){for(const k in c)add(S.st,k,-c[k])}
/* put things in the bag; what does not fit stays on the ground */
function gain(S,w,g){
  const p=S.p[w],t=S.t[p.i],left={},in_={};
  for(const k in g){
    if(k[0]==='w'&&k[1]===':'){const q=k.slice(2);if(p.wp.length<4)p.wp.push({k:q,d:WP[q].d,l:0});else add(t.g,k,1);add(in_,k,1);continue}
    if(k[0]==='a'&&k[1]===':'){const q=k.slice(2);if(!p.ar||AR[q].a>AR[p.ar].a){p.ar=q;add(in_,k,1)}else{add(home(S,w)?S.st:p.bag,'cloth',2);add(in_,'cloth',2)}continue}
    for(let j=0;j<g[k];j++){const it=k==='seed'?'s:'+pick(Object.keys(CR)):k;if(home(S,w)){add(S.st,it,1);add(in_,it,1)}else if(load(p)<cap(p)){add(p.bag,it,1);add(in_,it,1)}else{add(t.g,it,1);add(left,it,1)}}
  }
  return (Object.keys(in_).length?'得到'+list(in_):'')+(Object.keys(left).length?`。包满了，${list(left)}放在地上`:'');
}
/* coming home: keep a bite, a bandage and what you fight with; the rest goes on the shelf */
function unload(S,p){
  const g={};let bite=2;for(const k of ['can','snack',...Object.keys(p.bag).filter(k=>k!=='can'&&k!=='snack')]){let n=p.bag[k]||0;if(!n)continue;const I=IT[k];let keep=!I||I.m||CR[k]||I.meal||k==='egg'?0:I.f?Math.min(bite,n):I.h?2:k==='serum'||k==='anti'?1:n;if(I&&I.f)bite-=keep;n-=keep;if(n>0){g[k]=n;add(S.st,k,n);add(p.bag,k,-n)}}
  return g;
}
const worth=k=>k==='pep'?1:k==='herb'?2:CR[k]&&IT[k]?IT[k].f||0:k==='egg'?1:IT[k]&&IT[k].meal?IT[k].f:0;
const goods=S=>Object.keys(S.st).reduce((a,k)=>a+worth(k)*S.st[k],0);
function hurt(S,w,n){
  const p=S.p[w];if(p.down)return;p.hp=Math.max(0,p.hp-n);
  if(!p.hp){p.down=2;p.ev=null;note(S,w,'你倒下了。');const o=other(S,w);note(S,1-w,`对讲机里一阵杂音。${p.n}倒下了，在${way(o.i,p.i)}，${about(far(o.i,p.i))}。两晚之内要赶到。`)}
}
const heal=(S,w,n)=>{S.p[w].hp=Math.min(maxHp(S),S.p[w].hp+n)};
function bitten(S,w,z,half,quiet){
  const p=S.p[w];let n=0,bad=0;
  for(const [k] of z){const B=ZB[k];if(k==='deaf'&&quiet)continue;if(!hit(B.b*half))continue;if(p.ar&&hit(AR[p.ar].a))continue;n+=B.d;if(!p.inf&&S.day>2&&hit(.1))bad=1}
  if(n)hurt(S,w,n);
  if(bad&&!p.down){p.inf=p.r==='nurse'?6:4;note(S,w,`被咬破了皮，伤口发黑。${p.inf-1} 天之内要找到血清：医院、药店、研究所，搜一次就有。`)}
  return n;
}
/* a noise at i: whoever is within n streets takes a step towards it */
function noise(S,i,n){
  if(S.wx==='rain')n--;if(n<1)return 0;let c=0;const mv=[];
  S.t.forEach((t,j)=>{const d=far(i,j);if(!t.z.length||!d||d>n||j===S.base)return;mv.push([j,t.z.splice(0)])});
  mv.forEach(([j,z])=>{const to=next4(j).filter(q=>far(q,i)<far(j,i)&&q!==S.base);const q=to.length?pick(to):j;z.forEach(x=>{if(S.t[q].z.length<7)S.t[q].z.push(x);else S.t[j].z.push(x)});c+=q!==j?z.length:0});
  const o=S.p.findIndex(p=>p.i===i);
  if(!S.met&&o>=0&&n>1)note(S,1-o,`远处一声响，在${way(S.p[1-o].i,i)}，${about(far(S.p[1-o].i,i))}。`);
  return c;
}
function meet(S){
  if(S.met||!same(S))return;S.met=S.day;S.t.forEach(t=>{if(t.s)t.s=3});
  S.p.forEach((p,w)=>{heal(S,w,2);p.ap++;p.met=1});both(S,`第 ${S.day} 天，你们找到了对方。`);
}
/* ---- actions ---- */
const no=x=>({no:x}),yes=(x,o)=>({ok:1,x,...o});
const tired=(S,w,n=1)=>S.p[w].ap<n?'体力不够了':'';
const A={
  go(S,w,d){
    const p=S.p[w],v=D4[d];if(!v)return no('');const x=X(p.i)+v[0],y=Y(p.i)+v[1];if(!inn(x,y))return no('前面是封锁线，过不去');
    const t=S.t[p.i];if(p.ride<2&&load(p)>cap(p))return no('包太重了，先放下点东西');
    if(p.mv<1){if(p.r==='run'&&!p.up){p.up=1;p.mv=MOVE[p.ride].s}else{const e=tired(S,w);if(e)return no(e);p.ap--;p.mv=MOVE[p.ride].s}}
    p.mv--;let m='';
    if(t.z.length&&p.i!==S.base){const n=bitten(S,w,t.z,p.ride?.4:.7,true);m=n?`跑的时候被抓了一下，生命 -${n}。`:'从它们中间溜了过去。';if(p.down)return yes(m+'没跑掉。')}
    p.i=id(x,y);look(S,w);const q=S.t[p.i];
    if(q.mk&&q.mk.w!==w&&!q.mk.r){q.mk.r=1;m+=`墙上有${other(S,w).n}留的记号。`}
    if(home(S,w)){const g=unload(S,p);m+=Object.keys(g).length?`到家了。放下${list(g)}。`:'到家了。'}
    const was=S.met;meet(S);
    return yes(m,{met:!was&&S.met});
  },
  search(S,w){
    const p=S.p[w],t=S.t[p.i],P=PL[t.k];if(p.i===S.base)return no('这是家，不用搜');if(t.z.length)return no('先把它们解决了');
    const e=tired(S,w);
    /* nothing left in the drawers: take the building apart */
    if(t.l<1&&!(p.inf&&['hospital','pharm','lab'].includes(t.k))){if(t.k==='road')return no('这条街搬空了');if(e)return no(e);p.ap--;const g={wood:2};add(g,pick(['scrap','scrap','brick','cloth']),2);if(hit(.3))add(g,pick(['part','elec','chem']),1);const m=`拆了些门板和架子。${gain(S,w,g)}。`;return yes(m)}
    if(e)return no(e);p.ap--;t.l=Math.max(0,t.l-1);
    if(t.dog&&!t.dg){t.dg=1;S.dogs.push({k:t.dog,n:t.dog==='g'?'金毛':'二哈',o:w,xp:0,nw:1});const x=t.dog==='g'?'一只金毛从柜台底下钻出来，把整个脑袋塞进你手里。TA 跟定你了。':'一只二哈叼着一只不知道谁的鞋，跟了你三条街，假装是顺路。';note(S,w,x);return yes(x,{dog:S.dogs.length-1})}
    const D=dogOf(S,w),g={},n=3+(D&&D.k==='g'?1:0),pool=Object.entries(P.loot),tot=pool.reduce((a,x)=>a+x[1],0);
    for(let j=0;j<n;j++){let r=R()*tot;for(const [k,v] of pool){r-=v;if(r<0){if(k[1]===':'&&g[k])add(g,'scrap',1);else add(g,k,k==='ammo'?3:['wood','scrap','brick','cloth'].includes(k)?2:1);break}}}
    if(p.r==='fix')add(g,hit(.5)?'part':'scrap',1);
    if(p.inf&&['hospital','pharm','lab'].includes(t.k)&&!(p.bag.serum>0))add(g,'serum',1);
    let m=gain(S,w,g);
    if(hit(P.r*(D?.5:1)*.8)){const z=[Zs(kind(S.day))];if(P.r>.4&&hit(.5))z.push(Zs(kind(S.day)));t.z.push(...z);m+=`。${z.map(x=>ZB[x[0]].n).join('、')}从里屋出来了`}
    const S2=t.sv!==undefined&&!(t.sv in S.sv)&&!t.met;if(S2){t.met=1;m+=`。里头有人：${SV[t.sv].n}`}
    else if(hit(.34)&&!t.z.length){let c=EV.map((_,i)=>i).filter(i=>!S.ev.includes(i));if(!c.length){S.ev=[];c=EV.map((_,i)=>i)}const i=pick(c);S.ev.push(i);p.ev=i}
    note(S,w,`${P.n}：${m}。`);return yes(m+'。',{ev:p.ev!=null,sv:S2?t.sv:undefined});
  },
  choose(S,w,c){
    const p=S.p[w],E=EV[p.ev];if(p.ev==null||!E||!E.c[c])return no('');const [,a,x,b,y]=E.c[c],t=S.t[p.i];
    if(a.lose&&Object.entries(a.lose).some(([k,n])=>(p.bag[k]||0)<n))return no('你没有'+list(a.lose));
    p.ev=null;const won=a.p===undefined||hit(a.p),e=won?a:b||{};let m=(won||a.p===undefined?x:y)||x;
    if(e.lose)for(const k in e.lose)add(p.bag,k,-e.lose[k]);
    if(e.food)p.food=Math.min(FULL,p.food+e.food);if(e.hp>0)heal(S,w,e.hp);if(e.ap)p.ap+=e.ap;
    const g=e.g?gain(S,w,e.g):'';if(e.z)e.z.forEach(k=>t.z.push(Zs(k)));if(e.noise)noise(S,p.i,e.noise);
    if(e.see)S.t.forEach((q,i)=>{if(ring(i,p.i)<=e.see)q.s|=S.met?3:1<<w});
    const f=[e.food?`饱腹 +${e.food}`:'',e.hp?`生命 ${e.hp>0?'+':''}${e.hp}`:'',g,e.z?e.z.map(k=>ZB[k].n).join('、')+'来了':''].filter(Boolean).join('，');
    if(e.hp<0)hurt(S,w,-e.hp);note(S,w,m);return yes(m,{fx:f,t:E.t});
  },
  arm(S,w,i){const p=S.p[w];if(!p.wp[i])return no('');p.cur=i;return yes('')},
  /* swing or shoot; d: the next street over, only for what shoots */
  hit(S,w,d){
    const p=S.p[w],a=arm(S,w),W=WP[a.k],at=d&&d!=='-'?(D4[d]&&inn(X(p.i)+D4[d][0],Y(p.i)+D4[d][1])?id(X(p.i)+D4[d][0],Y(p.i)+D4[d][1]):-1):p.i;
    if(at<0)return no('');const t=S.t[at],away=at!==p.i;if(!t.z.length)return no('那儿没有丧尸');if(away&&!W.far)return no(W.n+'够不着');
    if(away&&S.wx==='fog')return no('雾太大，看不见');const e=tired(S,w);if(e)return no(e);
    const use=W.n2||1;if(W.a&&(p.bag[W.a]||0)<use)return no(`没有${nm(W.a)}了`);
    p.ap--;if(W.a)add(p.bag,W.a,-use);if(a.d){a.d--}
    const o=other(S,w),pal=same(S)&&!o.down,D=dogOf(S,w);
    let P=pw(S,w,a)+(pal&&!away?2:0)+(D&&D.k==='h'&&!away?1+(dl(D)>2?1:0):0);
    const n=strike(S,w,t,P,W.all,!W.far&&!W.all&&!away);
    let m=`${W.n}${away?'隔着一条街':''}${n?`解决了 ${n} 只`:'没打死'}。`;p.k+=n;
    if(W.a==='arrow'&&hit(.6))add(p.bag,'arrow',1);
    const ns=Math.max(0,(W.noise||0)-(a.m==='sil'?2:0));
    if(!away&&t.z.length){const h=W.stun?.15:(W.lead?.5:1)*(a.m==='volt'?.5:1)*(pal?.6:1);const b=bitten(S,w,t.z,h,ns<1);m+=b?`还剩 ${t.z.length} 只，被咬了，生命 -${b}。`:`还剩 ${t.z.length} 只，没咬着你。`}
    if(ns){const c=noise(S,p.i,ns);if(c)m+=`枪声引来了 ${c} 只。`.replace('枪声',W.a==='ammo'?'枪声':'动静')}
    if(a.d===0&&a.k!=='fist'){m+=`${W.n}坏了。`;p.wp=p.wp.filter(x=>x!==a);p.cur=0}
    note(S,w,m);return yes(m,{bam:n});
  },
  throw(S,w,k,d){
    const p=S.p[w],I=IT[k];if(!I||!p.bag[k])return no('没有这个');const at=d&&D4[d]&&inn(X(p.i)+D4[d][0],Y(p.i)+D4[d][1])?id(X(p.i)+D4[d][0],Y(p.i)+D4[d][1]):p.i;
    if(k==='bait'){if(at===p.i)return no('要扔到隔壁街');add(p.bag,k,-1);const t=S.t[p.i],z=at===S.base?[]:t.z.splice(0);z.forEach(x=>S.t[at].z.push(x));const c=at===S.base?0:noise(S,at,3);note(S,w,'闹钟在隔壁街响了。');return yes(`闹钟响了，${z.length+c} 只丧尸跑去听歌。`)}
    if(!I.p)return no('');const t=S.t[at];if(!t.z.length)return no('那儿没有丧尸');const e=tired(S,w);if(e)return no(e);p.ap--;add(p.bag,k,-1);
    const n=strike(S,w,t,I.p,1,0);p.k+=n;const c=noise(S,at,I.noise);let m=`${I.n}解决了 ${n} 只${c?`，引来 ${c} 只`:''}。`;note(S,w,m);return yes(m,{bam:n});
  },
  eat(S,w,k,f){
    const p=S.p[w],I=IT[k],from=f&&home(S,w)?S.st:p.bag;if(!I||!from[k])return no('没有这个');
    if(I.f){if(p.food>=FULL&&!I.meal)return no('吃不下了');if(I.meal&&p.ate)return no('今天吃过好的了，留到明天');add(from,k,-1);p.food=Math.min(FULL,p.food+I.f);if(I.h)heal(S,w,I.h);if(I.ap)p.ap+=I.ap;if(I.meal)p.ate=1;return yes(`吃了${I.n}。${I.ap?`体力 +${I.ap}。`:''}${I.h?`生命 +${I.h}。`:''}`)}
    if(I.h){if(p.hp>=maxHp(S))return no('生命是满的');add(from,k,-1);const n=I.h+(p.r==='nurse'?1:0)+(home(S,w)&&S.t[S.base].k==='hospital'?I.h:0);heal(S,w,n);return yes(`用了${I.n}，生命 +${n}。`)}
    if(k==='anti'){if(!p.inf)return no('你没感染');add(from,k,-1);p.inf+=3;return yes('烧退了一点，多撑 3 天。')}
    if(k==='serum'){if(!p.inf)return no('你没感染，留着');add(from,k,-1);p.inf=0;note(S,w,'血清打进去了，伤口慢慢变回肉色。');return yes('血清打进去了。没事了。')}
    return no('');
  },
  rest(S,w){const p=S.p[w];if(p.hp>=maxHp(S))return no('生命是满的');if(S.t[p.i].z.length&&!home(S,w))return no('旁边有丧尸，睡得着吗');const e=tired(S,w);if(e)return no(e);p.ap--;const n=1+(home(S,w)?1:0)+(home(S,w)&&S.t[S.base].k==='hospital'?1:0);heal(S,w,n);return yes(`歇了一会儿，生命 +${n}。`)},
  mark(S,w,m){const t=S.t[S.p[w].i];t.mk={w,m:String(m).slice(0,2),d:S.day};return yes('记号画在墙上了，TA 路过就能看见。')},
  flare(S,w){
    const p=S.p[w],o=other(S,w);if(!p.bag.flare)return no('没有信号弹');add(p.bag,'flare',-1);noise(S,p.i,2);
    note(S,1-w,`${way(o.i,p.i)}的天上升起一颗红色信号弹，${about(far(o.i,p.i))}。`);note(S,w,'信号弹升上去了，整条街都是红的。');return yes('信号弹升上去了。TA 要是抬头，就知道你在哪边。');
  },
  sniff(S,w){const p=S.p[w],d=dogOf(S,w);if(!d)return no('');if(p.sn)return no('今天闻过了');p.sn=1;d.xp++;const o=other(S,w);const x=S.met?`${d.n}冲${way(p.i,o.i)}叫了两声，TA 在那边。`:`${d.n}闻了闻你包里的照片，朝${way(p.i,o.i)}走了几步，回头看你。${about(far(o.i,p.i))}。`;note(S,w,x);return yes(x)},
  pat(S,w,i){const d=S.dogs[i],p=S.p[w];if(!d)return no('');if(p.pat.includes(i))return yes('',{pat:i});p.pat.push(i);const a=dl(d);d.xp++;const b=dl(d);if(b>a)note(S,w,`${d.n}${LK[b-1]}。`);return yes(b>a?`${d.n}${LK[b-1]}！`:pick([`${d.n}把下巴搁在你膝盖上。`,`${d.n}翻了个身，露出肚皮。`,`${d.n}舔了你一脸。`,`${d.n}摇得整个屁股都在动。`]),{pat:i})},
  dogname(S,w,i,n){const d=S.dogs[i];if(!d)return no('');d.n=String(n||'').replace(/[<>&"'`]/g,'').slice(0,6)||d.n;d.nw=0;return yes(`它叫${d.n}了。`)},
  dogto(S,w,i){const d=S.dogs[i];if(!d||!S.met)return no('');const at=d.o==='b'?S.base:S.p[d.o].i;if(S.p[w].i!==at)return no('要跟它在一个地方');if(d.o===w){if(!home(S,w))return no('回家才能放下它');d.o='b';return yes(`${d.n}留下看家。`)}S.dogs.forEach(q=>{if(q.o===w)q.o=d.o==='b'?'b':d.o});d.o=w;return yes(`${d.n}跟你走。`)},
  /* hand something over, or put it down for the other to find */
  give(S,w,k,n){const p=S.p[w],o=other(S,w);n=Math.min(+n||1,p.bag[k]||0);if(!n)return no('');if(!same(S))return no('要站在一起才能给');if(load(o)+n>cap(o))return no(`${o.n}的包满了`);add(p.bag,k,-n);add(o.bag,k,n);note(S,1-w,`${p.n}给了你${nm(k)}${n>1?'×'+n:''}。`);return yes(`给了${o.n}${nm(k)}${n>1?'×'+n:''}。`)},
  drop(S,w,k,n){const p=S.p[w];n=Math.min(+n||1,p.bag[k]||0);if(!n)return no('');add(p.bag,k,-n);add(home(S,w)?S.st:S.t[p.i].g,k,n);return yes(home(S,w)?'放进仓库了。':'放在地上了，回头还能捡。')},
  dropw(S,w,i){const p=S.p[w],a=p.wp[i];if(!a||!p.wp.length)return no('');p.wp.splice(i,1);p.cur=0;if(home(S,w))S.rack.push(a);else S.t[p.i].g['w:'+a.k]=(S.t[p.i].g['w:'+a.k]||0)+1;return yes(home(S,w)?`${WP[a.k].n}挂墙上了。`:`放下了${WP[a.k].n}。`)},
  rack(S,w,i){const p=S.p[w];if(!home(S,w)||!S.rack[i])return no('');if(p.wp.length>=4)return no('最多带 4 件武器');p.wp.push(S.rack.splice(i,1)[0]);p.cur=p.wp.length-1;return yes('拿上了。')},
  pick(S,w){const p=S.p[w],t=S.t[p.i];if(t.z.length)return no('先把它们解决了');const g=t.g;if(!Object.keys(g).length)return no('');t.g={};return yes(gain(S,w,g)+'。')},
  take(S,w,k,n){const p=S.p[w];if(!home(S,w))return no('回家才能拿');n=Math.min(+n||1,S.st[k]||0,cap(p)-load(p));if(n<1)return no(S.st[k]?'包满了':'没有了');add(S.st,k,-n);add(p.bag,k,n);return yes(`带上${nm(k)}${n>1?'×'+n:''}。`)},
  aid(S,w){const p=S.p[w],o=other(S,w);if(!o.down)return no('');if(!same(S))return no(`${o.n}在${way(p.i,o.i)}，${about(far(p.i,o.i))}`);if(S.t[p.i].z.length&&!home(S,w))return no('先把旁边的丧尸清掉');const e=tired(S,w);if(e)return no(e);const src=p.bag.serum?p.bag:home(S,w)&&S.st.serum?S.st:null;
    if(o.inf<0){if(!src)return no('TA 感染太深了，要血清');add(src,'serum',-1);o.inf=0}
    p.ap--;o.down=0;const b=p.bag.band>0;if(b)add(p.bag,'band',-1);o.hp=b?4:2;note(S,1-w,`睁开眼，是${p.n}。「我说了我会来。」`);note(S,w,`你把${o.n}拉了起来。`);return yes(`${o.n}睁开眼睛了。`,{hug:1})},
  /* ---- home ---- */
  claim(S,w){
    const p=S.p[w],t=S.t[p.i];if(!S.met)return no('先找到对方');if(S.base!=null)return no('已经有家了');if(!PL[t.k].base)return no('这儿住不了人');if(!same(S))return no('两个人都到了才能占');if(t.z.length)return no('先把它们清干净');
    const e=tired(S,w);if(e)return no(e);p.ap--;S.base=p.i;S.st={wood:4,cloth:2,scrap:2};S.rack=[];S.beds=[];S.plots=[];S.done=['bed'];S.bad=[];S.lv=0;S.prep=0;S.raid=S.day+6;t.l=0;S.bday=S.day;
    if(t.k==='market')add(S.st,'can',3),add(S.st,'snack',5);if(t.k==='school')S.done.push('bed','bed');
    const np=t.k==='farm'?4:2;for(let i=0;i<np;i++)S.plots.push(null);add(S.st,'s:potato',2);add(S.st,'s:tomato',1);
    S.p.forEach(q=>unload(S,q));S.car={};
    for(const k in t.g){if(k[1]===':'&&k[0]==='w')continue;add(S.st,k,t.g[k])}t.g={};
    both(S,`${PL[t.k].n}，从今天起是家了。`);return yes('从今天起，这儿是家。',{home:1});
  },
  build(S,w,k){
    const B=BU[k];if(!B||!home(S,w))return no('要在家里');const n=num(S,k)+(k==='plot'?0:0);
    if(k==='plot'?S.plots.filter(x=>!x||!x.g).length+0>=8:n>=B.m)return no('够了');const c=k==='wall'?B.c4[n]:B.c,t=k==='wall'?B.t4[n]:B.t;if(t&&!has(S,t))return no(`先学会「${TE[t].n}」`);
    const l=cost(S,c)||tired(S,w);if(l)return no(l);S.p[w].ap--;pay(S,c);
    if(k==='plot')S.plots.splice(S.plots.filter(x=>!x||!x.g).length,0,null);else S.done.push(k);
    if(k==='green')for(let i=0;i<3;i++)S.plots.push({g:1});if(k==='gen'&&(S.st.fuel||0)>0){add(S.st,'fuel',-1);S.oil=1}
    const N_=k==='wall'?B.g4[n]:B.n;note(S,1-w,`${S.p[w].n}造好了${N_}。`);note(S,w,`造好了${N_}。`);
    if(k==='radio'&&num(S,'radio')===3)return yes('电台架好了。通上电，今晚就能听见外面。',{bl:k});
    return yes(`${N_}好了。`,{bl:k});
  },
  mend(S,w,k){if(!home(S,w)||!S.bad.includes(k))return no('');const l=cost(S,{wood:1,scrap:1})||tired(S,w);if(l)return no(l);S.p[w].ap--;pay(S,{wood:1,scrap:1});S.bad.splice(S.bad.indexOf(k),1);return yes(`${BU[k].n}修好了。`)},
  learn(S,w,k){const T=TE[k];if(!T||has(S,k))return no('');if(!home(S,w))return no('回家才能研究');const l=Object.keys(TE).filter(x=>TE[x].b===T.b),i=l.indexOf(k);if(i&&!has(S,l[i-1]))return no(`先学会「${TE[l[i-1]].n}」`);const e=cost(S,{note:T.c});if(e)return no(e+' 页');pay(S,{note:T.c});S.te.push(k);both(S,`学会了「${T.n}」。`);return yes(`学会了「${T.n}」。${T.x}。`,{te:k})},
  study(S,w){if(!home(S,w))return no('回家才能研究');const e=tired(S,w);if(e)return no(e);S.p[w].ap--;const n=2+(S.p[w].r==='read'?1:0)+(num(S,'desk')?1:0);add(S.st,'note',n);return yes(`记了 ${n} 页笔记。`)},
  make(S,w,k){
    if(!home(S,w))return no('要在家里');const W=WP[k],G=GEAR[k],Q=AR[k];const x=W||G||Q;if(!x||!x.c)return no('');if(!num(S,'bench')&&!['band','flare','bait'].includes(k))return no('要先有工作台');if(x.t&&!has(S,x.t))return no(`先学会「${TE[x.t].n}」`);const e=cost(S,x.c);if(e)return no(e);
    const p=S.p[w];pay(S,x.c);if(W){const a={k,d:W.d,l:0};if(p.wp.length<4){p.wp.push(a);p.cur=p.wp.length-1}else S.rack.push(a)}else if(G)add(S.st,k,G.y);else p.ar=k;return yes(`做好了${x.n||IT[k].n}${G&&G.y>1?'×'+G.y:''}。`)
  },
  sharp(S,w){const p=S.p[w],a=p.wp[p.cur];if(!home(S,w)||!a)return no('');if(!num(S,'bench'))return no('要先有工作台');if(a.l>2)return no('到顶了');const c={scrap:2+a.l*2,part:1+a.l},e=cost(S,c);if(e)return no(e);pay(S,c);a.l++;a.d=WP[a.k].d+a.l*6;return yes(`${WP[a.k].n}升到 ${a.l+1} 级，跟新的一样。`)},
  oilup(S,w){const p=S.p[w],a=p.wp[p.cur];if(!home(S,w)||!a)return no('');if(!num(S,'bench'))return no('要先有工作台');const e=cost(S,{scrap:1});if(e)return no(e);if(a.d>=WP[a.k].d+a.l*6)return no('还是好的');pay(S,{scrap:1});a.d=WP[a.k].d+a.l*6;return yes(`${WP[a.k].n}修好了。`)},
  mod(S,w,m){const p=S.p[w],a=p.wp[p.cur],M=MOD[m];if(!home(S,w)||!a||!M)return no('');if(!num(S,'bench'))return no('要先有工作台');const W=WP[a.k];if(M.for==='近战'?W.a&&W.a!=='fuel'||W.far||W.all:M.for==='枪'?W.a!=='ammo':!W.far)return no(`${M.n}只能装在${M.for}武器上`);if(!has(S,M.t))return no(`先学会「${TE[M.t].n}」`);if(a.m===m)return no('装过了');const e=cost(S,M.c);if(e)return no(e);pay(S,M.c);a.m=m;return yes(`${W.n}装上了${M.n}。`)},
  pack(S,w){const p=S.p[w],P=PACK[p.pack+1];if(!home(S,w)||!P)return no('');const e=cost(S,P.c);if(e)return no(e);pay(S,P.c);p.pack++;return yes(`换上了${P.n}，能装 ${cap(p)} 件。`)},
  ride(S,w,i){const p=S.p[w],M=MOVE[i];if(!home(S,w)||!M||i<=p.ride)return no('');if(!has(S,M.t))return no(`先学会「${TE[M.t].n}」`);const e=cost(S,M.c)||tired(S,w);if(e)return no(e);pay(S,M.c);p.ap--;p.ride=+i;return yes(`${M.n}能动了！1 体力走 ${M.s} 条街。`)},
  cook(S,w,k){if(!home(S,w)||!COOK[k])return no('');if(!num(S,'stove'))return no('要先有灶台');const e=cost(S,COOK[k]);if(e)return no(e);pay(S,COOK[k]);add(S.st,k,1);if(k==='hot')add(S.st,k,1);return yes(k==='hot'?'火锅好了，两个人的份。':`${IT[k].n}出锅了。`)},
  /* ---- the field ---- */
  sow(S,w,i,k){if(!home(S,w)||!CR[k])return no('');const q=S.plots[i];if(q===undefined||q&&q.k)return no('');if(!S.st['s:'+k])return no('没有种子');add(S.st,'s:'+k,-1);S.plots[i]={k,a:0,w:0,c:0,...(q&&q.g?{g:1}:{})};return yes(`种下了${CR[k].n}。`)},
  tend(S,w){if(!home(S,w))return no('');const l=S.plots.filter(q=>q&&q.k&&q.a<days(S,q));if(!l.length)return no('没有要照顾的地');if(l.every(q=>q.h))return no('今天照顾过了');const e=tired(S,w);if(e)return no(e);S.p[w].ap--;l.forEach(q=>{q.w=1;q.h=1;q.c++});return yes('浇了水，拔了草。它们好像站直了一点。')},
  reap(S,w){
    if(!home(S,w))return no('');const g={};let big=0,n=0;S.plots.forEach((q,i)=>{if(!q||!q.k||q.a<days(S,q))return;const C=CR[q.k];n++;let y=C.y+(has(S,'compost')?1:0)+(S.t[S.base].k==='farm'?1:0)+(S.p[w].r==='grow'?1:0);if(q.c>=C.d-1){y+=2;big++}add(g,C.to||q.k,y);add(g,'s:'+q.k,hit(.35)?2:1);S.plots[i]=q.g?{g:1}:null});
    if(!n)return no('还没熟');for(const k in g)add(S.st,k,g[k]);S.crop=(S.crop||0)+n;const x=`收了${list(g)}。${big?`有 ${big} 块天天有人照顾，大丰收！`:''}`;note(S,1-w,`${S.p[w].n}收了地：${list(g)}。`);note(S,w,x);return yes(x,{reap:1});
  },
  /* ---- people ---- */
  /* k: what you want. They take the most plentiful crop first */
  trade(S,w,k,n){
    if(!home(S,w)||!S.car||S.car.d!==S.day)return no('车队今天不在');const C=CAR[k];if(!C)return no('');n=Math.min(+n||1,(S.car.q||{})[k]||0);if(n<1)return no('这个换完了');let v=C.v*n;if(goods(S)<v)return no(`还差 ${v-goods(S)} 份收成`);
    const gone={};while(v>0){const c=Object.keys(S.st).filter(worth).sort((a,b)=>S.st[b]*worth(b)-S.st[a]*worth(a)||(a<b?-1:1))[0];add(S.st,c,-1);add(gone,c,1);v-=worth(c)}
    S.car.q[k]-=n;const got=k==='ammo'?n:n;for(let j=0;j<got;j++)add(S.st,k==='seed'?'s:'+pick(Object.keys(CR)):k,1);return yes(`用${list(gone)}换了${nm(k)}${got>1?'×'+got:''}。`);
  },
  invite(S,w){const t=S.t[S.p[w].i],i=t.sv;if(i===undefined||i in S.sv)return no('');if(S.base==null)return no('你们还没有家。TA 说，等你们安顿好了再来接 TA');if(num(S,'bed')*1<=Object.keys(S.sv).length)return no('家里没有空床了，再打一张');if(t.z.length)return no('先把它们解决了');S.sv[i]=SV[i].j;both(S,`${SV[i].n}搬进来了。`);return yes(`${SV[i].n}背起包：「走。」`,{join:i})},
  job(S,w,i,j){if(!(i in S.sv)||!JOB[j])return no('');S.sv[i]=j;return yes(`${SV[i].n}去${JOB[j].n}了。`)},
  prep(S,w,k){if(!home(S,w))return no('');if(k){const n=k==='bomb'?9:k==='molo'?5:0;const src=S.st[k]?S.st:S.p[w].bag;if(!n||!src[k])return no('没有这个');add(src,k,-1);S.prep+=n;return yes(`埋好了，防御 +${n}。`)}const e=tired(S,w);if(e)return no(e);if((S.bag3||0)>=5)return no('沙袋堆满了');S.p[w].ap--;S.bag3=(S.bag3||0)+1;S.prep+=3;return yes('沙袋堆好了，这次尸潮防御 +3。')},
  fun(S,w){if(!home(S,w)||!same(S))return no('两个人都在家才行');if(S.funD===S.day)return no('今天闹过了');if(other(S,w).down)return no('');S.funD=S.day;S.fn=(S.fn||0);const x=FUN[S.fn%FUN.length];S.fn++;heal(S,0,1);heal(S,1,1);S.p[0].ap++;S.p[1].ap++;both(S,x);return yes(x,{fun:1})},
  level(S,w){if(!home(S,w))return no('');const q=whyLv(S);if(q)return no(q);S.lv++;both(S,`升级了：${LV[S.lv].n}。${LV[S.lv].x}`);if(S.lv===4&&!S.won.includes('home'))S.won.push('home');S.p.forEach((p,x)=>heal(S,x,9));return yes('',{lv:S.lv,win:S.lv===4?'home':''})},
  cure(S,w){if(!home(S,w)||!num(S,'labb'))return no('');if(S.won.includes('vacc'))return no('');if(!power(S).on.includes('labb'))return no('实验台没通电');const c={heart:3,serum:2,chem:8},e=cost(S,c)||tired(S,w,2);if(e)return no(e);S.p[w].ap-=2;pay(S,c);S.won.push('vacc');S.p.forEach(p=>p.inf=0);S.safe=1;both(S,'疫苗成了。');return yes('',{win:'vacc'})},
  sleep(S,w){const p=S.p[w];if(p.slept)return no('');if(p.ev!=null)p.ev=null;p.slept=true;if(S.p.every(q=>q.slept||q.down)){const d=S.day;night(S);return yes('',{night:d})}return yes(S.met?`你先睡了，等${other(S,w).n}。`:'你找了个角落躺下。')},
};
const days=(S,q)=>Math.max(2,CR[q.k].d-(has(S,'hydro')?1:0));
function whyLv(S){
  const L=LV[(S.lv||0)+1];if(!L)return '已经是家园了';const q=L.q,o=[];
  for(const k of['wall','bed','stove','bench'])if(q[k]&&num(S,k)<q[k])o.push(k==='wall'?BU.wall.g4[q[k]-1]:`${BU[k].n}${q[k]>1?' '+q[k]+' 张':''}`);
  if(q.te&&S.te.length<q.te)o.push(`科技 ${S.te.length} / ${q.te}`);if(q.sv&&Object.keys(S.sv).length<q.sv)o.push(`幸存者 ${Object.keys(S.sv).length} / ${q.sv}`);if(q.cf&&comfort(S)<q.cf)o.push(`舒适 ${comfort(S)} / ${q.cf}`);if(q.pw&&power(S).g<q.pw)o.push(`发电 ${power(S).g} / ${q.pw}`);
  return o.length?'还差：'+o.join('、'):'';
}
/* spread the blow over them, weakest first; or hit each one */
function strike(S,w,t,P,all,close){
  let n=0,boom=0;t.z.sort((a,b)=>a[1]-b[1]);
  for(const z of t.z){if(!all&&P<=0)break;const d=all?P:Math.min(P,z[1]);z[1]-=d;if(!all)P-=d;if(z[1]<=0){n++;if(z[0]==='fat'&&close)boom++;if(z[0]==='king'){if(S.base!=null)add(S.st,'heart',1);else add(t.g,'heart',1);both(S,'尸王倒下了，胸口掉出一块结晶。')}}}
  t.z=t.z.filter(z=>z[1]>0);if(boom)hurt(S,w,boom);return n;
}
/* ---- night ---- */
function night(S){
  R=mul(S.seed+'n'+S.day);const base=S.base,ns=[[],[]],say=(w,x)=>ns[w].push(x),all=x=>{say(0,x);say(1,x)};
  const wx=S.wx;
  /* they walk */
  const mv=[];S.t.forEach((t,i)=>{if(t.z.length)mv.push([i,t.z.splice(0)])});
  const land=(i,z)=>{if(S.t[i].z.length<6)S.t[i].z.push(z);else{const q=next4(i).filter(j=>j!==base&&S.t[j].z.length<6);(q.length?S.t[pick(q)]:S.t[i]).z.push(z)}};
  mv.forEach(([i,zs])=>zs.forEach(z=>{let at=i;for(let k=0;k<ZB[z[0]].s;k++){
    const pr=S.p.filter(p=>p.i!==base&&far(p.i,at)<=(wx==='fog'?1:2)).sort((a,b)=>far(a.i,at)-far(b.i,at))[0];
    if(pr&&pr.i===at)break;const c=next4(at).filter(q=>q!==base);if(!c.length)break;
    if(pr&&hit(.55)){const d=c.filter(q=>far(q,pr.i)<far(at,pr.i));if(d.length)at=pick(d)}else if(hit(.3))at=pick(c)}
    land(at,z)}));
  /* more arrive from the edge */
  const tot=S.t.reduce((a,t)=>a+t.z.length,0),room=Math.max(0,26+Math.floor(S.day/2)-tot);let add_=Math.min(room,(2+Math.floor(S.day/7))*(wx==='red'?2:1));if(S.safe)add_=Math.ceil(add_/3);
  for(let j=0;j<add_;j++){const e=[...S.t.keys()].filter(i=>(X(i)===0||Y(i)===0||X(i)===N-1||Y(i)===N-1)&&i!==base&&S.p.every(p=>far(p.i,i)>1));if(e.length)land(pick(e),Zs(kind(S.day)))}
  /* whoever sleeps outside */
  S.p.forEach((p,w)=>{const t=S.t[p.i];if(p.i===base||!t.z.length||p.down)return;const D=dogOf(S,w),k=t.z.slice(0,D?1:2),n=bitten(S,w,k,t.k==='road'?.9:.55,false);say(w,n?`半夜有东西摸进来，生命 -${n}。`:`半夜有东西在门外站了很久。${D?`${D.n}一声没叫，盯着门。`:''}`)});
  if(base!=null)homeNight(S,all,wx);
  /* hunger, wounds */
  S.p.forEach((p,w)=>{
    const h=1+(wx==='heat'?1:0);for(let k=0;k<h;k++)if(p.food>0)p.food--;else if(!p.down){hurt(S,w,1);say(w,'饿着肚子睡的，生命 -1。')}
    if(home(S,w)&&!p.down&&S.st){const f=()=>['potato','snack','tomato','egg','corn','berry','pumpkin','can'].find(k=>S.st[k]>0);let a=[];while(p.food<=3&&f()){const k=f();add(S.st,k,-1);p.food=Math.min(FULL,p.food+IT[k].f);a.push(IT[k].n)}if(a.length)say(w,`早饭吃了${[...new Set(a)].join('和')}。`);if(p.hp<maxHp(S)){heal(S,w,1);say(w,'在自己床上睡的，生命 +1。')}}
    if(p.inf>0&&!p.down){p.inf--;if(p.inf===0){p.inf=-1;p.hp=0;p.down=2;note(S,1-w,`${p.n}感染倒下了，在${way(S.p[1-w].i,p.i)}。带血清去。`);say(w,'烧得什么都听不见了。你倒下了。')}else say(w,`伤口在发烧，还能撑 ${p.inf} 天。`)}
  });
  S.p.forEach((p,w)=>{if(!p.down)return;p.down--;if(p.down>0)return;
    if(base!=null&&Object.keys(S.sv).length){p.down=0;p.hp=2;p.inf=0;p.i=base;const h=SV[Object.keys(S.sv)[0]].n;all(`${h}带着人，把${p.n}抬了回来。`)}
    else S.end={x:p.inf<0?`${p.n}没等到血清。`:`没有人赶到${p.n}身边。`,w}});
  if(S.p.every(p=>p.down>0)&&!S.end&&base!=null&&Object.keys(S.sv).length){S.p.forEach(p=>{p.down=0;p.hp=2;p.inf=0;p.i=base});all('你们俩都没回来。家里的人举着火把，找了一夜，把你们都背了回来。')}
  if(S.p.every(p=>p.down>0)&&!S.end)S.end={x:'两个人都倒下了，谁也没能去拉谁。'};
  S.p.forEach((p,w)=>{p.nt=ns[w]});
  dawn(S);
}
function homeNight(S,all,wx){
  /* the lights */
  S.oil=0;if(num(S,'gen')&&S.st.fuel>0){add(S.st,'fuel',-1);S.oil=1}
  const on=power(S).on;
  /* the field */
  const auto=num(S,'barrel')||Object.entries(S.sv).some(([,j])=>j==='farm');let ripe=0;
  S.plots.forEach(q=>{if(!q||!q.k)return;const was=q.a>=days(S,q);if((q.w||auto||wx==='rain')&&!(wx==='cold'&&!q.g))q.a++;q.w=0;q.h=0;if(!was&&q.a>=days(S,q))ripe++});
  if(ripe)all(`有 ${ripe} 块地熟了，可以收了。`);
  if(num(S,'coop')){add(S.st,'egg',num(S,'coop')*2);all(`鸡窝里有 ${num(S,'coop')*2} 个蛋。`)}
  if(num(S,'desk'))add(S.st,'note',1);if(S.t[S.base].k==='school')add(S.st,'note',1);
  S.dogs.forEach(d=>{if(d.o==='b'&&num(S,'kennel'))d.xp+=.5;if(dl(d)>=4&&hit(.45)){const k=pick(['scrap','cloth','part','snack','elec']);add(S.st,k,1);all(`${d.n}叼回来一份${nm(k)}，放在你鞋里。`)}});
  /* the people */
  const ids=Object.keys(S.sv);if(ids.length){let need=Math.ceil(ids.length/2);const f=()=>['snack','potato','tomato','corn','egg','berry','can','pumpkin'].find(k=>S.st[k]>0);while(need>0&&f()){const k=f();add(S.st,k,-1);need-=IT[k].f}
    if(need>0)all('大家没吃饱，今天都没力气干活。');else{const got={};ids.forEach(i=>{const j=S.sv[i],b=SV[i].j===j?2:1;if(j==='seek')for(let k=0;k<b;k++)add(got,pick(['wood','scrap','cloth','part','wood','scrap','brick','chem','elec','fuel']),1);if(j==='study')add(got,'note',b)});if(Object.keys(got).length){for(const k in got)add(S.st,k,got[k]);all(`大家带回来${list(got)}。`)}}}
  /* a lit window brings people */
  if(num(S,'bed')>ids.length&&S.day-S.bday>4&&hit(on.includes('lamp')?.16:.08)){const c=SV.map((_,i)=>i).filter(i=>!(i in S.sv));if(c.length){const i=pick(c);S.sv[i]=SV[i].j;all(`半夜有人敲门。${SV[i].n}：「看见你们的灯了。」家里还有空床，TA 住下了。`)}}
  if(num(S,'radio')===3&&on.filter(k=>k==='radio').length===3&&!S.won.includes('radio')){S.air=(S.air||0)+1;if(S.air===1)all('电台里全是沙沙声。再开两晚试试。');else if(S.air===2)all('有个声音断断续续：「……收到请……重复……」');else{S.won.push('radio');S.fresh='radio';all('「收到你们了。坐标记下了。」你俩抱着电台又哭又笑。')}}
  if((S.day+1-S.bday)%3===0){S.car={d:S.day+1,q:Object.fromEntries(Object.entries(CAR).map(([k,c])=>[k,c.q]))};all('一队卡车停在门口，车上挂着灯。他们收菜，什么都换，天黑就走。')}
  /* the horde */
  if(S.day>=S.raid){
    const a=horde(S),d=guard(S),gap=a-d,king=S.rn%4===3;S.rn++;const rep={a,d,king,n:S.day};
    if(gap<=0){const g={scrap:2+ri(3),cloth:1+ri(2),ammo:2+ri(4)};if(king)g.heart=1;for(const k in g)add(S.st,k,g[k]);rep.ok=1;all(`尸潮来了，${a} 对 ${d}，守住了。清出来${list(g)}。`)}
    else{const n=Math.min(4,1+Math.floor(gap/6)),c=mix([...new Set(S.done.filter(k=>!BU[k].fun&&!['bed','plot'].includes(k)&&!S.bad.includes(k)))]).slice(0,n);S.bad.push(...c);const tr=S.plots.filter(q=>q&&q.k&&!q.g).slice(0,Math.min(2,Math.ceil(gap/8)));tr.forEach(q=>{q.a=Math.max(0,q.a-2)});S.p.forEach((p,w)=>{if(home(S,w)&&!p.down)hurt(S,w,gap>10?2:1)});if(king)add(S.st,'heart',1);rep.bad=c;all(`尸潮来了，${a} 对 ${d}，没全挡住。${c.length?c.map(k=>BU[k].n).join('、')+'坏了，花 1 体力能修。':''}${tr.length?'地被踩了。':''}`)}
    S.prep=0;S.bag3=0;S.raid=S.day+(S.safe?9:6);S.rep=rep;
  }
}
function dawn(S){
  S.day++;R=mul(S.seed+'d'+S.day);const w0=S.wx;
  S.wx=S.day<2?'dull':S.day%9===0?'red':(r=>r<.3?'dull':r<.52?'rain':r<.64?'fog':r<.74?'heat':r<.84?'cold':'clear')(R());if(S.wx===w0&&S.wx!=='dull')S.wx='dull';
  S.p.forEach((p,w)=>{p.ap=maxAp(S)+(S.wx==='clear'?1:0);p.mv=0;p.up=0;p.slept=false;p.ate=0;p.pat=[];p.sn=0;p.ev=null;look(S,w);const t=S.t[p.i];const x=(p.nt||[]);if(S.day>1)note(S,w,`第 ${S.day} 天，${WX[S.wx].n}。${x.join('')}`)});
  /* other hands leave things behind */
  {const c=[...S.t.keys()].filter(i=>i!==S.base&&S.t[i].k!=='road'&&S.t[i].l<PL[S.t[i].k].l);for(let k=0;k<2&&c.length;k++)S.t[c.splice(ri(c.length),1)[0]].l++}
  if(S.day%3===1){const b=S.bk;S.bk=[];const j=JSON.stringify(S);S.bk=[...b,j].slice(-2)}
}
/* a: [when, what, ...with] */
function apply(S,w,a){
  if(S.end)return no('');const f=A[a[1]],p=S.p[w];if(!Object.hasOwn(A,a[1]))return no('');
  if(p.slept||p.down)return no(p.down?'你动不了':'你已经睡了');
  if(p.ev!=null&&!['choose','sleep','dogname','eat'].includes(a[1]))return no('先看看眼前这件事');
  R=mul(S.seed+'|'+S.day+'|'+w+'|'+a[0]+'|'+a[1]);
  const r=f(S,w,...a.slice(2))||no('');
  /* the one who fell cannot say good night */
  if(r.ok&&a[1]!=='sleep'&&S.p.every(q=>q.slept||q.down)&&!S.end){const d=S.day;night(S);r.night=d}
  return r;
}
return {N,HP,FULL,AP,PL,IT,CR,COOK,ZB,WP,MOD,AR,GEAR,PACK,LINE,TE,BU,MOVE,LV,ROLE,JOB,SV,WX,EV,FUN,LK,D4,X,Y,id,inn,far,ring,way,about,nm,list,sum,create,apply,sees,has,num,cap,load,home,maxHp,maxAp,power,comfort,arm,pw,guard,horde,cost,dogOf,dl,days,whyLv,same,wall,CAR,worth,goods};
})();
/* A game is a finished morning plus everything either of you has done since. Two copies that saw different things always join into the same one. */
const Tape=(()=>{
const cp=x=>JSON.parse(JSON.stringify(x)),gid=()=>Math.random().toString(36).slice(2,8);
const start=S=>({e:1,g:gid(),d0:S.day,b:S,L:[[],[]]});
/* a: [when, day, what, ...with] */
const line=T=>[...T.L[0].map(a=>[a,0]),...T.L[1].map(a=>[a,1])].sort((x,y)=>x[0][0]-y[0][0]||x[1]-y[1]);
function play(T){
  const S=cp(T.b);let snap=null;
  for(const [a,w] of line(T)){const d=S.day;Z.apply(S,w,[a[0],...a.slice(2)]);if(S.day!==d){snap={d:S.day,s:JSON.stringify(S),was:snap&&{d:snap.d,s:snap.s}}}}
  /* keep yesterday's morning: the other phone may still need today's list to get here */
  const old=snap&&(snap.d===S.day-1?snap:snap.was);
  if(old&&old.d>T.d0){T.d0=old.d;T.b=JSON.parse(old.s);T.L=T.L.map(l=>l.filter(a=>a[1]>=old.d))}
  return S;
}
const act=(T,S,w,...x)=>{const t=1+Math.max(0,...T.L.flat().map(a=>a[0]),T.t||0),a=[t,S.day,...x],r=Z.apply(S,w,[t,...x]);if(r.ok){T.L[w].push(a);T.t=t}return r};
function join(A,B){
  if(!A)return B;if(!B)return A;if(A.e!==B.e)return A.e>B.e?A:B;if(A.g!==B.g)return A.g>B.g?A:B;
  const hi=A.d0>=B.d0?A:B,keep=l=>l.filter(a=>a[1]>=hi.d0);
  return {e:hi.e,g:hi.g,d0:hi.d0,b:hi.b,t:Math.max(A.t||0,B.t||0),L:[0,1].map(w=>{const a=keep(A.L[w]),b=keep(B.L[w]);return a.length>=b.length?a:b})};
}
function back(T,S){const s=JSON.parse(S.bk[0]);s.seed+='r';s.bk=[S.bk[0]];return {e:T.e+1,g:gid(),d0:s.day,b:s,L:[[],[]],t:T.t}}
const good=T=>!!(T&&T.b&&T.b.v===1&&Array.isArray(T.L)&&T.L.length===2&&Array.isArray(T.b.t)&&T.b.t.length===81&&T.b.p.length===2);
return {start,play,act,join,back,good,cp};
})();
return T=>Tape.play(T)})();
