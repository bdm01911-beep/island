/* the rules as they were, only used to carry an old game over */
window.OLD=(()=>{const a=(()=>{const Z=(()=>{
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
return Tape})(),b=(()=>{const Z=(()=>{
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
  /* only after the first big red moon */
  zoo:{n:'动物园',l:5,r:.45,x:'大象不见了，脚印往河边去了。',late:1,loot:{herb:4,cloth:4,seed:3,core:2,can:2}},
  port:{n:'码头',l:5,r:.4,x:'集装箱堆成了山，风一吹，嗡嗡响。',late:1,loot:{fuel:5,can:5,part:4,elec:3,'w:rnd':1}},
  bunker:{n:'地下掩体',l:4,r:.55,x:'往下走六十级台阶，墙上的灯一盏一盏亮起来。',late:1,loot:{ammo:7,can:4,elec:3,serum:1,'w:rnd':2,core:1}},
  nest:{n:'变异巢',l:3,r:.85,x:'墙是热的，会动。最好别回头。',late:1,loot:{core:7,chem:4,heart:1}},
};
/* buildings you can climb floor by floor */
const FL={home:4,hospital:6,mall:5,school:4,lab:5,tv:7,station:4,police:4,army:4,site:6,lib:4,bunker:5,church:3,nest:4};
const COUNT={home:21,shop:5,pharm:2,hard:2,market:1,hospital:1,police:1,army:1,school:1,lib:1,lab:1,site:1,garage:1,gas:1,garden:1,farm:1,mall:1,station:1,pet:1,park:2,water:1,wheel:1,tv:1,church:1};
/* things. f: food value */
const IT={
  wood:{n:'木料',m:1},scrap:{n:'废铁',m:1},cloth:{n:'布',m:1},part:{n:'零件',m:1},brick:{n:'砖',m:1},chem:{n:'药剂',m:1},elec:{n:'电子件',m:1},fuel:{n:'汽油',m:1},
  note:{n:'笔记',m:1,x:'拿回家研究科技'},core:{n:'变异核',m:1,x:'给武器换词条，也能让升级更稳'},heart:{n:'尸王结晶',m:1,x:'做疫苗用'},
  ammo:{n:'子弹',x:'开枪用'},arrow:{n:'箭',x:'弓和弩用，不响'},
  can:{n:'罐头',f:3},snack:{n:'饼干',f:1},egg:{n:'鸡蛋',f:1},
  potato:{n:'土豆',f:1},tomato:{n:'番茄',f:1},corn:{n:'玉米',f:2},pumpkin:{n:'南瓜',f:3},berry:{n:'草莓',f:2},pep:{n:'辣椒',m:1},herb:{n:'草药',h:1,x:'生命 +1'},mush:{n:'蘑菇',f:1},wine:{n:'自酿酒',x:'请人喝，信任 +2'},
  stew:{n:'土豆炖罐头',f:6,meal:1},soup:{n:'玉米浓汤',f:5,h:1,meal:1},fry:{n:'番茄炒蛋',f:5,ap:1,meal:1},pie:{n:'南瓜派',f:5,h:1,ap:1,meal:1},jam:{n:'草莓酱',f:4,h:2,meal:1},hot:{n:'末日火锅',f:6,h:1,ap:2,meal:1},
  band:{n:'绷带',h:2,x:'生命 +2'},salve:{n:'草药膏',h:4,x:'生命 +4'},anti:{n:'抗生素',x:'感染多撑 3 天'},serum:{n:'血清',x:'治好感染'},
  flare:{n:'信号弹',x:'告诉对方你在哪边，丧尸也看得见'},molo:{n:'燃烧瓶',p:5,noise:1,x:'每只都烧掉 5'},bomb:{n:'土炸弹',p:10,noise:4,x:'每只都炸掉 10，很响'},stim:{n:'兴奋剂',x:'体力 +2，一天一支'},mine:{n:'地雷',p:16,noise:4,x:'每只都炸掉 16，埋在门口更好用'},gas:{n:'毒气弹',p:13,noise:0,x:'每只都毒掉 13，不响'},bait:{n:'闹钟',x:'放在隔壁街，把丧尸引过去'},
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
  spit:{n:'喷液的',hp:7,b:.5,d:1,s:1,x:'隔着护甲也能伤着你'},
  twin:{n:'连体尸',hp:16,b:.8,d:1,s:2,x:'两个脑袋，两张嘴，咬得又快又准'},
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
  kata:{n:'长刀',p:13,d:40,c:{scrap:12,part:4,core:2},t:'kata',x:'安静，一刀一个'},snipe:{n:'狙击枪',p:20,d:40,noise:3,a:'ammo',n2:3,far:1,lead:1,c:{scrap:10,part:6,elec:3},t:'snipe',x:'隔一条街，一枪一只'},
  mech:{n:'土制机甲',p:17,d:60,noise:3,a:'fuel',all:1,c:{scrap:24,part:12,elec:8,core:4},t:'mecha',x:'钻进去，全世界都怕你'},
  rif:{n:'步枪',p:10,d:40,noise:3,a:'ammo',n2:2,far:1,lead:1,x:'能隔街射，最准'},flame:{n:'喷火器',p:8,d:30,noise:1,a:'fuel',all:1,c:{scrap:6,part:4,chem:2},t:'flame',x:'每只都烧，喝油'},
};
/* one extra on each weapon */
const MOD={
  barb:{n:'倒刺',x:'威力 +2',for:'近战',c:{scrap:3},t:'mach'},volt:{n:'通电',x:'打完这一轮，它们少咬一半',for:'近战',c:{elec:3,part:1},t:'volt'},
  sil:{n:'消音器',x:'动静小 2 格',for:'枪',c:{scrap:3,part:2},t:'mod'},scope:{n:'瞄准镜',x:'威力 +2',for:'远程',c:{elec:1,part:2},t:'mod'},
};
const AR={coat:{n:'厚外套',a:.25,c:{cloth:5},t:'band'},vest:{n:'防刺服',a:.4,c:{cloth:5,scrap:4},t:'tin'},riot:{n:'防暴服',a:.6,c:{cloth:6,scrap:8,part:3},t:'conc'},plate:{n:'板甲',a:.75,c:{scrap:16,cloth:6,part:5},t:'plate'}};
const GEAR={
  arrow:{y:6,c:{wood:1,scrap:1},t:'bow'},ammo:{y:6,c:{scrap:2,chem:1},t:'reload'},molo:{y:2,c:{fuel:1,cloth:1},t:'molo'},bomb:{y:1,c:{scrap:2,chem:2,part:1},t:'xbow'},bait:{y:1,c:{part:1,elec:1}},
  band:{y:2,c:{cloth:2},t:'band'},salve:{y:1,c:{herb:3,cloth:1},t:'salve'},anti:{y:1,c:{chem:3,herb:2},t:'anti'},serum:{y:1,c:{chem:5,herb:3,elec:1},t:'serum'},stim:{y:2,c:{chem:3,pep:1},t:'stim'},mine:{y:2,c:{scrap:4,chem:2,part:1},t:'mine'},gas:{y:2,c:{chem:3,cloth:1,core:1},t:'venom'},flare:{y:1,c:{chem:1,cloth:1}},
};
const PACK=[{n:'书包',cap:14},{n:'登山包',cap:22,c:{cloth:6,part:2}},{n:'大军包',cap:32,c:{cloth:10,scrap:4,part:4}}];
/* what can be learned: a tree. at: [row, column], r: what comes first (from any line), or: only one of the pair, bp: a blueprint has to be found, duo: both of you at the table */
const LINE={farm:'种地',build:'盖房',blade:'冷兵器',gun:'枪和火',med:'医疗',tech:'机电',duo:'合体'};
const TE={
  compost:{b:'farm',at:[0,1],n:'堆肥',c:3,x:'每块地多收 1 份'},coop:{b:'farm',at:[1,0],r:['compost'],n:'养鸡',c:9,x:'能盖鸡窝，天天有蛋'},rain:{b:'farm',at:[1,1],r:['compost'],n:'接雨水',c:7,x:'能做集雨桶，自动浇地'},mush:{b:'farm',at:[1,2],r:['compost'],n:'种蘑菇',c:8,x:'能盖蘑菇房，不见光也长'},
  green:{b:'farm',at:[2,1],r:['rain','tin'],n:'大棚',c:20,x:'能盖大棚：多 3 块地，不怕冷，踩不坏'},brew:{b:'farm',at:[2,2],r:['mush'],n:'酿酒',c:11,x:'能摆酒坛，隔三天出一瓶。请人喝，什么都好说'},
  hydro:{b:'farm',at:[3,0],r:['green'],or:'crop',n:'速生种',c:28,x:'所有庄稼早熟 1 天'},giant:{b:'farm',at:[3,1],r:['green'],or:'crop',n:'巨型种',c:28,x:'每块地多收 3 份，南瓜大得要两个人抬'},auto:{b:'farm',at:[3,2],r:['green','gen'],n:'自动灌溉',c:31,x:'每块地天天有人照顾，次次大丰收'},
  tin:{b:'build',at:[0,1],n:'铁皮墙',c:4,x:'墙升到第 2 级'},spike:{b:'build',at:[1,0],r:['tin'],n:'地刺',c:8,x:'能挖地刺'},brick:{b:'build',at:[1,1],r:['tin'],n:'砖墙',c:12,x:'墙升到第 3 级'},vault:{b:'build',at:[1,2],r:['tin'],n:'地窖',c:10,x:'能挖地窖，粮食偷不走'},
  tower:{b:'build',at:[2,0],r:['spike'],n:'瞭望塔',c:20,x:'能盖瞭望塔，看清整座城的丧尸'},conc:{b:'build',at:[2,1],r:['brick'],n:'钢筋水泥',c:31,x:'墙升到第 4 级，能做防暴服'},jail:{b:'build',at:[2,2],r:['brick'],n:'里屋',c:11,x:'能隔出一间关人的屋子'},
  fort:{b:'build',at:[3,0],r:['conc'],or:'def',n:'要塞',c:36,x:'防御 +14，硬碰硬'},maze:{b:'build',at:[3,1],r:['conc'],or:'def',n:'迷宫',c:36,x:'街巷全堵成弯路，尸潮强度少两成'},lock:{b:'build',at:[3,2],r:['jail','gen'],n:'门禁',c:22,x:'能装门禁，夜里谁也别想偷偷开门'},
  nail:{b:'blade',at:[0,1],n:'钉棒',c:2,x:'能做钉棒'},spear:{b:'blade',at:[1,0],r:['nail'],n:'长矛',c:6,x:'能做长矛'},mach:{b:'blade',at:[1,2],r:['nail'],n:'锻刀',c:10,x:'能做砍刀，能装倒刺'},
  plate:{b:'blade',at:[2,0],r:['spear','tin'],n:'板甲',c:25,x:'能打板甲，挡掉七成半的咬'},duel:{b:'blade',at:[2,1],r:['mach'],or:'blade',n:'猛攻',c:20,x:'近战威力 +3'},parry:{b:'blade',at:[2,2],r:['mach'],or:'blade',n:'格挡',c:20,x:'被咬的机会少三成'},volt:{b:'blade',at:[2,3],r:['mach','gen'],n:'通电',c:20,x:'能做电棍，刀上也能通电'},
  kata:{b:'blade',at:[3,2],r:['volt'],bp:1,n:'百炼',c:28,x:'能打长刀，安静，一刀一个'},saw:{b:'blade',at:[3,3],r:['volt'],n:'电锯',c:28,x:'能做电锯'},
  bow:{b:'gun',at:[0,1],n:'弓箭',c:3,x:'能做弓和箭'},molo:{b:'gun',at:[1,0],r:['bow'],n:'燃烧瓶',c:6,x:'能做燃烧瓶'},xbow:{b:'gun',at:[1,2],r:['bow'],n:'弩和土炸弹',c:17,x:'能做弩、土炸弹'},
  reload:{b:'gun',at:[2,0],r:['molo'],n:'复装子弹',c:11,x:'能自己做子弹'},mine:{b:'gun',at:[2,2],r:['xbow'],n:'地雷',c:21,x:'能做地雷，埋门口防御 +14'},snipe:{b:'gun',at:[2,3],r:['xbow'],bp:1,n:'狙击',c:31,x:'能做狙击枪'},
  mod:{b:'gun',at:[3,0],r:['reload'],n:'枪械改装',c:24,x:'消音器、瞄准镜'},flame:{b:'gun',at:[3,1],r:['reload','gen'],n:'重火力',c:34,x:'喷火器、自动炮塔'},
  quiet:{b:'gun',at:[4,0],r:['mod'],or:'gun',n:'亚音速弹',c:28,x:'所有枪动静小 1 格'},heavy:{b:'gun',at:[4,1],r:['mod'],or:'gun',n:'穿甲弹',c:28,x:'所有枪威力 +4'},
  band:{b:'med',at:[0,1],n:'针线活',c:2,x:'能做绷带、厚外套'},salve:{b:'med',at:[1,0],r:['band'],n:'草药膏',c:6,x:'能做草药膏'},psych:{b:'med',at:[1,2],r:['band'],n:'谈心',c:9,x:'一天能陪两个人聊，聊得更深，谁心里有事也看得更准'},
  anti:{b:'med',at:[2,0],r:['salve'],n:'抗生素',c:11,x:'能做抗生素'},surg:{b:'med',at:[2,1],r:['salve'],n:'急救',c:17,x:'倒下以后能多撑一晚'},test:{b:'med',at:[2,2],r:['psych','salve'],n:'验血',c:17,x:'1 份药剂，验出谁藏着咬伤'},
  serum:{b:'med',at:[3,0],r:['anti'],n:'血清',c:22,x:'能做血清'},stim:{b:'med',at:[3,1],r:['anti'],n:'兴奋剂',c:21,x:'能做兴奋剂，体力 +2'},
  vacc:{b:'med',at:[4,0],r:['serum'],or:'cure',n:'疫苗',c:42,x:'能盖实验台，做出疫苗，这是一条出路'},venom:{b:'med',at:[4,1],r:['serum'],or:'cure',n:'尸毒',c:36,x:'拿它们的毒对付它们：能做毒气弹，尸潮强度少两成'},
  bike:{b:'tech',at:[0,1],n:'自行车',c:4,x:'能修自行车，1 体力走 2 条街'},gen:{b:'tech',at:[1,0],r:['bike'],n:'发电机',c:9,x:'能装发电机、电灯、投影仪'},truck:{b:'tech',at:[1,2],r:['bike'],n:'皮卡',c:24,x:'能修皮卡，1 体力走 4 条街，多装 14 件'},collar:{b:'tech',at:[1,3],r:['bike'],n:'狗项圈',c:10,x:'小狗自己出门探险，多带回 2 样'},
  solar:{b:'tech',at:[2,0],r:['gen'],n:'太阳能',c:20,x:'能装太阳能板'},drone:{b:'tech',at:[2,1],r:['gen'],n:'无人机',c:25,x:'能放无人机，每天带回 2 份材料'},armor:{b:'tech',at:[2,2],r:['truck','tin'],n:'装甲皮卡',c:25,x:'开皮卡硬闯，一点伤不受，还能撞死一只'},
  batt:{b:'tech',at:[3,0],r:['solar'],n:'蓄电池',c:22,x:'能装蓄电池，多 3 格电，停电也管用'},ai:{b:'tech',at:[3,1],r:['solar'],or:'elec',n:'自动瞄准',c:31,x:'每座炮塔防御再 +8'},cozy:{b:'tech',at:[3,2],r:['solar'],or:'elec',n:'家用电器',c:31,x:'舒适 +10'},
  radio:{b:'tech',at:[4,0],r:['batt'],n:'电台',c:34,x:'能架电台、拉电网'},
  comb:{b:'duo',at:[0,0],r:['spear','bow'],duo:1,n:'背靠背',c:17,x:'两个人在一起打，威力再 +4，再少挨三成咬'},night:{b:'duo',at:[0,1],r:['psych','compost'],duo:1,n:'夜校',c:17,x:'每 2 个住在这儿的人，每天多写 1 页笔记'},
  bunk:{b:'duo',at:[1,0],r:['conc','mine'],duo:1,n:'地堡',c:39,x:'尸潮没挡住也只坏 1 样，在家的人不受伤'},mecha:{b:'duo',at:[1,1],r:['saw','solar','truck'],duo:1,bp:1,n:'土制机甲',c:50,x:'能造土制机甲。对，就是机甲'},
};
/* luck in a weapon */
const QN=['','精良','稀有','传说'];
const AF={
  leech:{n:'吸血',x:'一下打死 2 只以上，生命 +1'},combo:{n:'连击',x:'三成机会不花体力'},crit:{n:'暴击',x:'四分之一机会威力翻倍'},calm:{n:'轻手',x:'动静小 1 格'},hard:{n:'结实',x:'一半机会不磨损'},
  ice:{n:'冰冻',x:'剩下的少咬一半'},greed:{n:'捡漏',x:'每次打死东西，多得 1 份材料'},pup:{n:'狗友',x:'小狗在身边，威力加上它的等级'},moon:{n:'猎月',x:'每打过一次大红月，威力 +2'},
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
  mroom:{n:'蘑菇房',m:1,c:{wood:5,cloth:2},t:'mush',cf:1,x:'每天 2 份蘑菇'},
  still:{n:'酒坛',m:1,c:{brick:4,scrap:2},t:'brew',cf:2,x:'每 3 天 1 瓶酒'},
  vault:{n:'地窖',m:1,c:{brick:8,wood:4},t:'vault',x:'粮食偷不走'},
  jail:{n:'里屋',m:1,c:{brick:6,scrap:6},t:'jail',x:'能关人，也能让人冷静'},
  lock:{n:'门禁',m:1,c:{elec:3,part:3},t:'lock',e:1,x:'夜里谁也开不了门'},
  drone:{n:'无人机',m:1,c:{elec:5,part:4},t:'drone',e:1,x:'每天带回 2 份材料'},
  batt:{n:'蓄电池',m:1,c:{elec:4,chem:3,scrap:3},t:'batt',g:3,x:'多 3 格电，停电也管用'},
  kennel:{n:'狗窝',m:1,c:{wood:3,cloth:2},cf:2,x:'小狗在家也长本事'},
  /* only for being happy */
  rug:{n:'旧地毯',m:1,c:{cloth:4},cf:2,fun:1,x:'光脚踩上去，像以前'},sofa:{n:'沙发',m:1,c:{wood:3,cloth:4},cf:3,fun:1,x:'两个人刚好，加狗就挤了'},
  photo:{n:'照片墙',m:1,c:{wood:2,cloth:1},cf:2,fun:1,x:'以前的人，现在的人'},swing:{n:'秋千',m:1,c:{wood:4,scrap:2},cf:3,fun:1,x:'末日了也要荡'},
  flower:{n:'花坛',m:1,c:{brick:3,wood:1},cf:3,fun:1,x:'不能吃，好看'},guitar:{n:'吉他',m:1,c:{wood:3,part:2},cf:3,fun:1,x:'少一根弦，照样弹'},
  bath:{n:'浴缸',m:1,c:{scrap:4,brick:4,part:2},cf:4,fun:1,x:'热水，就是奢侈'},film:{n:'投影仪',m:1,c:{elec:4,part:2,cloth:2},t:'gen',e:1,cf:5,fun:1,x:'只有一部片子，看了二十遍'},
};
const MOVE=[{n:'走路',s:1},{n:'自行车',s:2,c:{part:4,scrap:3},t:'bike'},{n:'皮卡',s:4,c:{part:10,scrap:8,elec:2,fuel:3},t:'truck',cap:14}];
/* a convoy passes every third day and takes food for things. v: what one is worth, q: how many they carry. The plain goods are always there; three of the good ones, and one or two rarities, are luck */
const CAR={wood:{v:2,q:10},scrap:{v:2,q:10},cloth:{v:2,q:8},brick:{v:2,q:10},seed:{v:3,q:4},part:{v:4,q:5,up:1},chem:{v:4,q:5,up:1},elec:{v:5,q:4,up:1},fuel:{v:4,q:4,up:1},ammo:{v:1,q:12,up:1},serum:{v:16,q:1,up:1},core:{v:10,q:2,up:1},stim:{v:9,q:2,up:1},wine:{v:6,q:2,up:1}};
const LV=[
  {n:'落脚点',x:'有门，能锁。'},
  {n:'据点',x:'锅里有东西在响。',q:{wall:1,bed:2,stove:1,te:3}},
  {n:'营地',x:'晚上有人守夜，你能睡踏实了。',q:{wall:2,bench:1,te:9,sv:1,cf:12}},
  {n:'小镇',x:'有人开始为谁洗碗吵架了，真好。',q:{wall:3,te:18,sv:3,cf:25,pw:2}},
  {n:'家园',x:'你们不再数日子了。',q:{wall:4,te:34,sv:5,cf:40}},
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
  red:{n:'红月',x:'今晚冒出来的丧尸翻倍。'},moon:{n:'大红月',x:'今晚全城的丧尸都会来。打过去，整座城都会变样。'},clear:{n:'大晴天',x:'天好得不像话，每人体力 +1。'},
};
/* what the two of you do under one roof, once a day */
const FUN=[
  '你俩抢最后一块饼干，狗赢了。','你教 TA 怎么装弹，TA 教你怎么煎蛋不糊。','你俩躺在屋顶上数星星，数到十七，睡着了。','停电了，你俩用手电在墙上比影子。TA 比的那个说是兔子。',
  '你俩把围墙刷了一遍，颜色吵了一下午。','TA 剪了你的头发。你三天没照镜子。','你俩给每只鸡都起了名字，第二天谁也分不清。','下雨，你俩把所有的锅都搬出去接水，叮叮当当，像个乐队。',
  '你俩列了一张清单：等一切结束以后要吃什么。写了四页。','半夜听见动静，你俩同时抄起平底锅。是狗。',
];
const LK=['会摇尾巴了','会坐下了','会闻丧尸了','会叼东西回来','全城最厉害的狗'];
const EV={
  e0:{t:'冰箱里还有一盒冰淇淋，没化完。',c:[['吃！',{food:1,hp:1},'化了一半，好吃得想哭。'],['留给对方',{g:{snack:2}},'你知道带不到的。你带了两包饼干代替。']]},
  e1:{t:'门后有人在哭。',c:[['开门',{p:.6,g:{can:2,band:1}},'是台忘了关的婴儿监视器。旁边的柜子没人动过。',{z:['run']},'哭声停了。它转过头来。'],['不开',{},'你走出去很远，还在听。']]},
  e2:{t:'墙上贴满了寻人启事，有一张是新的，墨还没干。',c:[['在下面写上今天的日期',{g:{note:1}},'让看见的人知道，今天还有人活着。'],['撕一张空白的带走',{g:{flare:1}},'背面卷着一支信号弹，像是专门留给谁的。']]},
  e3:{t:'一辆警车的喇叭卡住了，一直响。',c:[['冲过去拔线',{p:.65,g:{ammo:5}},'三秒钟。后备箱里还有子弹。',{hp:-1,z:['walk','walk']},'你拔掉了，它们也到了。'],['趁它响，走另一边',{g:{scrap:2}},'全城的丧尸都在听歌。']]},
  e4:{t:'自动售货机还通着电。',c:[['投币',{g:{snack:3}},'末日了，它还找零。'],['踹它',{p:.5,g:{snack:5,can:1}},'哗啦一声，全下来了。',{hp:-1},'它赢了。']]},
  e5:{t:'楼顶有人用床单写了三个字：别过来。',c:[['信',{hp:1},'你绕了一圈，路上在台阶上坐了一会儿。'],['上去看看',{p:.5,g:{can:3,ammo:3}},'人早走了，东西没走。',{z:['fat','walk']},'TA 是好意。']]},
  e6:{t:'一架钢琴，琴盖开着。',c:[['弹一个音',{p:.7,hp:2},'就一个音。你站着听它散掉。',{z:['deaf']},'有别的东西也在听。'],['拆弦',{g:{part:3}},'对不起了，肖邦。']]},
  e7:{t:'地上有一条完整的胶带脚印，写着：安全。',c:[['跟着走',{p:.7,g:{wood:2,cloth:2,can:1}},'尽头是个收拾得很干净的小屋子。',{hp:-1},'胶带是很久以前贴的了。'],['不跟',{},'你给它补了个问号。']]},
  e8:{t:'一个书包，里面是没写完的寒假作业。',c:[['替 TA 写一题',{g:{note:2}},'答案是 x 等于 3。你检查了两遍。'],['翻翻别的',{g:{snack:2}},'最底下压着两包干脆面。懂事。']]},
  e9:{t:'一只丧尸被卡在旋转门里，一圈一圈地转。',c:[['解决它',{hp:-1,g:{ammo:2,cloth:1}},'它转过来的时候，你俩都吓了一跳。'],['看一会儿',{hp:1},'你笑出声了，好久没笑了。']]},
  e10:{t:'药柜锁着，密码是四位数。墙上挂着一张全家福。',c:[['试照片背面的日期',{g:{band:2,chem:2}},'对了。你把照片摆正。'],['砸',{g:{chem:2},noise:2},'砸开了，声音传出去两条街。']]},
  e11:{t:'一个孩子留的纸条：如果你看见我妈妈，告诉她我在外婆家。',c:[['把纸条贴到更显眼的地方',{hp:1,g:{note:1}},'你用掉了最后一截胶带。'],['收起来，以后替 TA 找',{g:{cloth:1,snack:1}},'纸条下面压着 TA 留给妈妈的饼干。你只拿了一半。']]},
  e12:{t:'消防栓漏水，积成一个小水塘，里头居然有鱼。',c:[['捞',{food:2},'手抓的，生火烤了。'],['放着',{hp:1},'它们比你自由。']]},
  e13:{t:'广播忽然响了：「如果有人听见，请……」然后没了。',c:[['原地等下一句',{g:{elec:2,note:1}},'没等到。你把喇叭拆走了。'],['对着喇叭喊一声',{p:.5,g:{flare:2}},'没人回。你在底下找到了两支信号弹。',{z:['walk','run']},'有东西回了。']]},
  e14:{t:'一间上了锁的地下室，里头有人敲门，三长两短。',c:[['也敲三长两短',{g:{can:2,seed:2}},'门缝里塞出来一个袋子，还有张纸条：别开门，我病了。谢谢你。'],['开门',{z:['walk'],g:{can:3}},'TA 已经不是 TA 了。']]},
  e15:{t:'屋顶上能看见整片街区。',c:[['歇一会儿',{hp:2},'风是干净的。'],['记下来',{see:2},'你把周围两条街都看了一遍。']]},
  e16:{t:'一家婚纱店，橱窗里的模特歪了。',c:[['扶正',{hp:1},'你也不知道为什么要扶。'],['拆布料',{g:{cloth:5}},'白的，蕾丝边，拿来做绷带最好。']]},
  e17:{t:'一只鹅。活的。很凶。',c:[['抢它守着的蛋',{p:.6,g:{egg:4}},'你赢了，伤的是自尊。',{hp:-1},'丧尸都没咬过你这么多口。'],['给它让路',{},'它看了你一眼，算你识相。']]},
  e18:{t:'棋盘上摆着残局，对面坐着一只丧尸，没动。',c:[['走一步',{p:.75,g:{note:2,wood:1}},'它没动。你将军了。',{z:['walk']},'它不服。'],['走开',{},'它大概还在想下一步。']]},
  e19:{t:'一辆冷藏车，门没锁。',c:[['开',{p:.65,g:{can:4,fuel:1}},'冻得好好的。',{z:['fat']},'冻得好好的，它也是。'],['放油',{g:{fuel:3}},'滴滴答答，接了三桶。']]},
  e20:{t:'一部电话响了。',c:[['接',{p:.5,g:{note:3}},'「您好，这里是问卷调查。」你认真答完了，还记了笔记。',{hp:1},'那头没说话，只有呼吸声。过了一会儿说：「真好，还有人。」'],['不接',{},'它响了十一声。']]},
  e21:{t:'路边躺着一个受伤的人，手捂着胳膊。',c:[['给 TA 绷带',{lose:{band:1},g:{ammo:4,note:1}},'「城北别去。」TA 把子弹全给了你。','band'],['问 TA 是不是被咬了',{g:{serum:1}},'TA 点点头，把一支血清推给你：「太晚了，你拿着。」',null]],once:1},
  e22:{t:'楼道里有一排鞋，最小的那双是新的。',c:[['都翻一遍',{g:{cloth:3,snack:1}},'你把那双小的放回去了。'],['轻轻走过去',{hp:1},'你也不知道在怕吵醒谁。']]},
  e23:{t:'一台娃娃机，里头的玩偶全在看你。',c:[['抓一个',{p:.4,hp:2,g:{cloth:1}},'抓到了！抓到了！你想马上告诉 TA。',{},'末日了，它的爪子还是松的。'],['拆了',{g:{elec:2,part:2}},'玩偶自由了。']]},
  /* by place */
  hos1:{at:['hospital'],t:'叫号屏忽然跳了一下：48 号。',c:[['进诊室',{p:.65,g:{band:3,chem:2}},'桌上有一份开好的药，病人没来拿。',{z:['deaf']},'48 号自己来了。'],['坐着等',{hp:1,g:{note:1}},'你等了十分钟，没人叫 49。']]},
  hos2:{at:['hospital'],t:'育儿室，六个保温箱，只有一个还在响。',c:[['过去看看',{g:{elec:2}},'里头是个电子钟，护士放的，走得很准。'],['把灯关掉',{hp:2},'响声停了。你在门口站了一会儿才走。']]},
  hos3:{at:['hospital','pharm'],t:'一整柜的药，标签全撕了。旁边写着：别瞎吃。',c:[['瞎吃一颗',{p:.55,hp:3,ap:1},'是维生素。你强得可怕。',{hp:-1},'是泻药。你虚得可怕。'],['全装走',{g:{chem:4}},'做实验用，总有一瓶是对的。']]},
  pha1:{at:['pharm','hospital'],t:'货架后面有个人在翻药，看见你，整个人僵住了。',c:[['把手举起来，指给 TA 看退烧药在哪',{g:{band:1},nx:[6,'pha2']},'TA 说 TA 妈在发烧，拿了药就跑，跑两步又回来，塞给你一卷绷带。'],['让 TA 走开',{g:{chem:2,band:1}},'TA 走了，空着手。你把那一层都装走了。']]},
  pha2:{sub:1,t:'门口放着一个保温桶，还是热的。盖子上贴着：我妈退烧了。',c:[['喝！',{food:4,hp:2},'鸡汤，真的鸡。你没舍得问哪来的。'],['翻翻桶底',{food:2,g:{serum:1}},'底下粘着一支血清。TA 家也不宽裕。']]},
  pol1:{at:['police'],t:'审讯室的玻璃后头坐着个人，冲你敲桌子。',c:[['进去',{p:.6,g:{ammo:6}},'TA 把自己铐在这儿躲丧尸，钥匙吞了。你帮 TA 锯开，TA 告诉你子弹在哪。',{z:['tin']},'敲桌子的那只手，没有连着别的。'],['隔着玻璃问话',{g:{note:2}},'TA 在玻璃上哈气写字，给你画了张地图，还有一个笑脸。']]},
  pol2:{at:['police'],t:'证物室。一个袋子上写着：2 号嫌疑人，平底锅。',c:[['拿走',{wq:1},'证物里居然有把好家伙，比平底锅强。'],['看看卷宗',{g:{note:3}},'案子没破，但作案手法很有启发。']]},
  arm1:{at:['army'],t:'整面墙写满了名字，最后一个写到一半。',c:[['替 TA 写完',{hp:2,g:{ammo:3}},'你猜了个姓。墙根底下有半盒子弹，留给写字的人的。'],['照着名单找柜子',{p:.6,wq:1},'第十七号柜子没锁。',{z:['tin','walk']},'第十七号本人在柜子里。']]},
  arm2:{at:['army','bunker'],t:'保险箱，转盘锁。旁边一张纸：密码是她生日，别忘了，老子上次就忘了。',c:[['挨个试',{p:.5,bp:1},'0214。一卷图纸，用红绳捆着。',{},'试到天黑也没开。她到底哪天生的。'],['炸开',{lose:{bomb:1},bp:1,g:{ammo:4}},'连门带墙。图纸边上烧了一圈，还能看。']]},
  sch1:{at:['school'],t:'广播室。话筒旁边有一盘磁带，写着「眼保健操」。',c:[['放！',{p:.6,hp:3},'全校都响了。你跟着做完四节，眼睛舒服多了。',{z:['walk','walk','run']},'它们也列队来了。'],['拿走磁带机',{g:{elec:2,part:1}},'以后有心情再听。']]},
  sch2:{at:['school','lib'],t:'黑板上有一道题，底下几十种笔迹，谁也没解出来。',c:[['你来',{p:.45,g:{note:5}},'写到第三块黑板，对了！你冲着空教室鞠了一躬。',{g:{note:1}},'你在底下留了一行：我也不会。'],['擦掉，写个 1+1',{hp:1},'下一个来的人会高兴的。']]},
  lib1:{at:['lib'],t:'借书登记本，最后一行是昨天的日期。',c:[['顺着书架找 TA',{g:{note:3},nx:[8,'lib2']},'没找到人，桌上有杯水，还在冒热气。你留了张条：我们也在看书。'],['也登记一本',{g:{note:4}},'《家庭电工》，归还日期写了个问号。']]},
  lib2:{sub:1,t:'有人在你门口放了一摞书，最上面夹着借书卡，写着你的名字。',c:[['翻翻是什么书',{g:{note:6}},'全是你缺的那几类。TA 看过你的借书记录。'],['找夹层',{bp:1},'卡片背面是一张手画的图纸，画得比印的还好。']]},
  lab1:{at:['lab'],t:'冷柜里十二支试管，十一支写着「失败」，一支写着「别碰」。',c:[['碰',{p:.5,g:{serum:1,chem:2}},'是一支血清。TA 大概是舍不得。',{hp:-1,g:{core:1}},'它咬了你一口。试管咬了你一口。底下沉着颗会动的核。'],['把失败的都拿走',{g:{chem:4,note:1}},'失败的也是药剂。']]},
  lab2:{at:['lab','bunker','nest'],t:'玻璃房里关着一只丧尸，胸牌上写着：研究员，编号 7。它在白板上画圈。',c:[['看它画什么',{p:.6,g:{note:4,core:1}},'它把公式写完了，然后把笔递给你。',{z:['spit']},'它画的是逃跑路线。'],['关灯，让它歇会儿',{g:{note:2}},'它停下来了。桌上的记录你带走了。']]},
  har1:{at:['hard','garage'],t:'老板的狗窝里有一张纸：钥匙在它项圈上。它跑了，别追，它认路。',c:[['翻工具柜',{g:{part:4}},'没有钥匙也能撬，这儿最不缺撬棍。'],['在窝里放点吃的',{lose:{snack:1},nx:[4,'har2']},'你放了包饼干，把窝摆正了。']]},
  har2:{sub:1,t:'一条老黄狗坐在你门口，项圈上挂着钥匙。它把钥匙吐在你鞋上，走了，不要你送。',c:[['拿钥匙去开柜子',{wq:2},'老板的宝贝都在里头。'],['追上去摸摸它',{hp:3,g:{part:3}},'它让你摸了三下，不多不少。回头一看，柜子里的零件它也叼来了一袋。']]},
  sit1:{at:['site'],t:'塔吊的驾驶室里亮着灯，有人在上面冲你挥安全帽。',c:[['爬上去',{p:.6,g:{brick:4,scrap:3},see:3},'TA 说在上面看了二十天日出，一天比一天好看。TA 教你怎么放吊钩。',{hp:-1},'爬到一半，风来了。TA 用绳子把你放了下来。'],['在下面比个大拇指',{nx:[7,'sit2']},'TA 也比了个大拇指。你俩隔着四十米，聊得挺好。']]},
  sit2:{sub:1,t:'一根吊钩从天上慢慢降下来，停在你面前，挂着个包裹。',c:[['拆开',{g:{brick:6,can:2,flare:1}},'砖、罐头、信号弹。底下一张纸：我搬走了，上头的日出留给你。'],['先冲天上喊声谢谢',{hp:2,g:{brick:6,can:2}},'没人答。钩子晃了晃，像在点头。']]},
  gar1:{at:['garage'],t:'升降台上架着一辆摩托，修到一半，扳手还插着。',c:[['接着修',{p:.55,ap:2},'突突突！你骑着它在店里转了三圈，油没了。爽。',{hp:-1},'它踢了你一脚。'],['拆了',{g:{part:4,fuel:1}},'对不起，兄弟，你会活在别的车里。']]},
  gas1:{at:['gas'],t:'自助洗车机还在转，彩色的泡沫流了一地。',c:[['走进去',{hp:2,ap:1},'末日以后头一次洗澡。你唱了歌。'],['推一只丧尸进去',{p:.7,g:{cloth:2,fuel:1}},'出来的时候香喷喷的，软塌塌的，不动了。',{z:['walk']},'它出来了，更有精神了。']]},
  gar2:{at:['garden','farm','park'],t:'一棵苹果树，只剩树顶上一颗。',c:[['爬',{p:.6,food:3,hp:1},'又脆又甜，你连核都啃了。',{hp:-1},'够着了，也掉下来了。苹果滚进了下水道。'],['把核种下去',{g:{seed:3},nx:[10,'gar3']},'你在草里摸到一颗烂的，挖了个坑。谁知道呢。']]},
  gar3:{sub:1,t:'你上次种的那棵苹果，居然冒芽了。旁边插了一圈小棍子，不是你插的。',c:[['谁啊？',{g:{seed:4,herb:2}},'棍子上绑着一包种子，写着：种得不错，继续。'],['也给它浇点水',{hp:3},'你蹲那儿看了半天。末日里头，它是唯一不着急的。']]},
  far1:{at:['farm'],t:'一头奶牛站在路中间，嚼着一张停车罚单。',c:[['挤奶',{p:.65,food:4,hp:1},'热的。你喝完打了个嗝，它也打了一个。',{hp:-1},'它抬腿了。很准。'],['给它把罚单摘了',{nx:[5,'far2']},'它看了你很久，跟了你两条街，然后不好意思地走了。']]},
  far2:{sub:1,t:'那头奶牛自己找上门来了，后头还跟着两只羊，像在带队。',c:[['开门！',{g:{cloth:6,can:1},food:3},'羊毛剪了一堆，奶喝了个饱。它们歇了一晚，又出发了。'],['让它们踩踩地',{g:{seed:5,potato:3}},'它们吃了草，留了肥，还从坡上带下来一堆种子。']]},
  mal1:{at:['mall'],t:'试衣间里有人说：「你看这件怎么样？」',c:[['「挺好看的。」',{p:.65,g:{cloth:4},hp:1},'帘子拉开，是个智能镜子。它夸你也好看。',{z:['run','walk']},'帘子拉开。衣服挺好看，人不太行。'],['不敢说话',{g:{cloth:2}},'你屏着气，从挂架上顺了两件，倒着走出去的。']]},
  mal2:{at:['mall','market'],t:'一排按摩椅，还有一台通着电。',c:[['坐！',{p:.75,hp:3},'你睡着了，做了个不用跑的梦。',{hp:1,z:['fat']},'你睡着了。有人在排队。'],['拆电机',{g:{part:3,elec:1}},'以后家里也做一把。']]},
  sta1:{at:['station'],t:'大屏忽然翻了一页：你等的车，正点。',c:[['去站台看看',{p:.55,g:{can:3,fuel:2}},'一节餐车停在那儿，自己滑进来的。门开着，桌布铺得整整齐齐。',{z:['run','run']},'到站的不是车。'],['在候车厅坐下',{hp:2},'你给自己买了张不存在的票，去哪儿都行。']]},
  sta2:{at:['station'],t:'寄存柜，有一格在响手机铃。',c:[['撬开',{g:{elec:2,snack:2}},'来电显示：家。你接起来，那边是忙音。你说：都好，别担心。'],['记下柜号',{nx:[7,'sta3']},'0417。你也不知道记它干嘛。']]},
  sta3:{sub:1,t:'你在旧报纸上看到一条寻物启事：寄存柜 0417，里头的东西送给有心人，密码是柜号倒过来。',c:[['去开',{bp:1,g:{elec:2}},'7140。手机底下压着一卷图纸，还有一句：给还在记事的人。'],['让它留着',{hp:2,g:{note:3}},'你在报纸边上写：东西还在，有人记得。']]},
  pet1:{at:['pet'],t:'一只鹦鹉站在收银台上，张嘴就骂。',c:[['骂回去',{p:.6,hp:2},'你俩对骂了十分钟，都挺尽兴。',{},'没骂过。它词汇量太大了。'],['教它一句好的',{nx:[6,'pet2']},'你教了它「今天也要活着」。它歪着头，不服气地看你。']]},
  pet2:{sub:1,t:'窗台上落了只鹦鹉，扯着嗓子喊：「今天也要活着！傻瓜！今天也要活着！」',c:[['给它一把种子',{g:{core:1,note:1}},'它吃完，把爪子里攥的亮东西丢给你。变异核，不知道它从谁那儿抢的。'],['跟它一起喊',{hp:2,ap:1},'喊了三遍，嗓子哑了，人精神了。']]},
  par1:{at:['park'],t:'喷泉池底全是硬币，一层一层的愿望。',c:[['也扔一个',{hp:1,nx:[9,'par2']},'你想了半天，许了个很小的。'],['捞',{g:{scrap:4}},'别人的愿望，沉甸甸的。能打两把刀。']]},
  par2:{sub:1,t:'你在兜里摸到一枚硬币，正是你扔进喷泉的那枚，边上有个豁口。',c:[['愿望成真了？',{hp:4,ap:1},'你许的是：再多活几天。算算日子，还真是。'],['再扔一次',{p:.5,wq:2},'这回许得大。第二天早上，门口靠着把好家伙。',{g:{seed:4}},'这回许得太大，它给你打了个折。']]},
  wat1:{at:['water'],t:'水塔顶上晾着一排衣服，风一吹，像有人在招手。',c:[['爬上去',{p:.6,g:{cloth:4},see:3},'主人不在，留了条：晒干了自取。你把周围三条街看了个遍。',{hp:-1},'铁梯缺了一截，正好是你要踩的那截。'],['洗把脸就走',{hp:2,food:1},'水是甜的。']]},
  whe1:{at:['wheel'],t:'摩天轮忽然动了，慢慢转，一个座舱停在你面前，门开了。',c:[['上！',{p:.65,hp:2,see:4},'转到最高的时候，你看见了整座城，还有很远的地方有一点光。',{hp:-1,z:['walk','run']},'转到最高的时候停电了。你爬下来花了一个钟头，它们等着。'],['找找谁在开',{g:{elec:3,part:2}},'控制室没人，定时器设的是每天这个点。以前有人天天来坐。']]},
  tv1:{at:['tv'],t:'直播间的灯亮着，提词器还在走：各位观众晚上好，今天的坏消息是……',c:[['坐下念完',{p:.6,g:{elec:2,note:2},hp:1},'「……以上。好消息是，还有人在念。」你鞠了一躬。',{z:['deaf','walk']},'收视率不错，来了两位观众。'],['改成好消息',{nx:[8,'tv2']},'你把每一条都改了一遍，念得很大声。信号灯闪了一下。']]},
  tv2:{sub:1,t:'广播里传来一个孩子的声音：「妈妈，上回那个说好消息的人，今天还来吗？」',c:[['对着收音机说：来',{hp:3,g:{can:2}},'第二天门口多了两个罐头，和一张蜡笔画：你坐在桌子后面，头特别大。'],['记下频率',{g:{elec:3,note:3}},'城外还有人在听。这个频率以后有用。']]},
  chu1:{at:['church'],t:'忏悔室的帘子动了一下：「说吧，孩子。」',c:[['说说你干过的缺德事',{p:.6,hp:3},'里头沉默了很久：「就这？」你俩都笑了。',{hp:1},'说到一半，里头打起了呼噜。'],['掀帘子',{p:.5,g:{can:3}},'一个老神父，抱着三个罐头：「嘘，分你，别告诉上面。」',{z:['deaf']},'它学得真像。']]},
  chu2:{at:['church'],t:'烛台上只剩一根没烧完的蜡烛，旁边放着火柴。',c:[['点上',{hp:2},'你想起了几个名字。火苗站得很直。'],['都拿走',{g:{cloth:1,chem:1,wood:1}},'蜡也是材料。你回头看了一眼，还是给它留了根火柴。']]},
  zoo1:{at:['zoo'],t:'长颈鹿把头伸进二楼窗户，正在吃窗帘。',c:[['跟它分享窗帘',{g:{cloth:4}},'你扯下另一半。它嚼着，你抱着，谁也没说话。'],['摸摸它的鼻子',{hp:3},'软的，热的。它舔了你一脸，舌头是紫的。']]},
  zoo2:{at:['zoo'],t:'老虎笼子开着，里头干干净净，墙上一行抓痕，像在数日子。',c:[['进去找找',{p:.5,g:{core:2}},'干草底下有两颗变异核。看来它吃得挺挑。',{hp:-2},'它回来了。它看了你一眼，挥了一下爪子，算警告。'],['把笼门关好，走',{hp:1},'关了一半你想起来，它在外头。']]},
  por1:{at:['port'],t:'一只集装箱在响，咚，咚，咚，很有节奏。',c:[['打开',{p:.55,wq:1,g:{can:2}},'是洗衣机，没拆封，一整箱。最里头藏着走私货。',{z:['tin','walk']},'是乘客。'],['跟着敲',{g:{fuel:2,cloth:2}},'你敲了段鼓点，里头跟上了。你决定不看答案。甲板上的油桶是满的。']]},
  por2:{at:['port'],t:'一条小船，缆绳解了一半。船尾写着：等你到天黑。',c:[['等到天黑',{hp:2,nx:[9,'por3']},'没人来。你把缆绳系紧了，怕它自己走。'],['搬空船舱',{g:{can:3,fuel:3}},'够两个人漂到对岸的。你欠了谁一次。']]},
  por3:{sub:1,t:'码头那条船开走了。原来拴缆绳的地方，绑着个防水袋，写着：谢谢你系紧它。',c:[['打开',{bp:1,g:{can:3}},'图纸，罐头，还有一张合照，两个人，笑得牙龈都出来了。'],['冲着江面挥挥手',{hp:4},'江上有个小点，好像也挥了挥。']]},
  bun1:{at:['bunker'],t:'防空洞深处有一扇门，门上贴着：里头什么都没有，真的。',c:[['我信你个鬼',{p:.55,wq:2,g:{can:3}},'什么都有。',{z:['spit','tin']},'真的，除了它俩。'],['我信',{hp:1,g:{ammo:4}},'你转身要走，看见门边放着一盒子弹：给信了的人。']]},
  nes1:{at:['nest'],t:'墙是软的，会呼吸。中间长着一颗拳头大的核，一跳一跳。',c:[['割下来',{p:.5,g:{core:3}},'整面墙抖了一下，不跳了。',{hp:-1,z:['spit','run']},'墙叫了。墙有嗓子。'],['撒把盐',{g:{core:1}},'它缩成一小团，掉了一颗在地上。你也不知道为什么兜里有盐。']]},
  hom1:{at:['home'],t:'四楼的门上贴着福字，门缝里透着光。',c:[['敲门拜年',{p:.6,food:3,g:{snack:1}},'一个老头开的门，端着饺子：「等半天了，进来。」',{z:['walk']},'来开门的那位，已经过不了年了。'],['把福字贴正',{hp:2},'倒着贴，才叫福到了。']]},
  hom2:{at:['home'],t:'一屋子多肉，每盆插着小牌子：小胖，二胖，三胖。',c:[['浇一圈水',{hp:2,nx:[7,'hom3']},'一共四十七盆。浇完天都黑了，值。'],['带走四胖',{g:{herb:2,seed:1}},'四胖其实是药草。它主人不知道。']]},
  hom3:{sub:1,t:'你门口多了一盆多肉，牌子上写着：四十八胖。',c:[['养在窗台上',{hp:3,tr:1},'大家路过都要摸一下，都快盘出包浆了。'],['看看花盆底下',{g:{core:1,seed:3}},'底下压着谢礼。写着：它们都活着，多亏你。']]},
  hom4:{at:['home'],t:'空房间中间放着一把椅子，椅子上放着一封信：给第一个走进来的人。',c:[['拆',{p:.6,g:{note:2,flare:1},hp:1},'「恭喜你，今天没死。」落款是个笑脸。',{hp:-1},'「上当了。」头顶的水桶倒了下来，桶也倒了下来。'],['写封回信',{g:{note:1},nx:[5,'hom5']},'你写：谢谢，你也是。放回了椅子上。']]},
  hom5:{sub:1,t:'你路过那栋空楼，椅子上的信又换了一封，写着你的名字。',c:[['拆',{wq:1,hp:1},'「第一个肯回信的人，柜子第二层，归你。」'],['再回一封',{g:{note:3,snack:2}},'你们成了笔友。你到最后也没见过 TA。']]},
  sho1:{at:['shop','market'],t:'收银台上一张欠条：拿了三包泡面，等我找到工作就还。',c:[['替 TA 把账划了',{hp:2},'你在底下写：两清了，好好活着。'],['翻翻柜台底下',{g:{can:2,snack:2}},'老板也留了张条：都拿走吧，别写欠条了，看着难受。']]},
  sho2:{at:['shop'],t:'关东煮的锅还冒着泡，汤只剩一个底。',c:[['捞最后一串',{p:.7,food:3},'萝卜。炖了二十几天的萝卜。绝了。',{hp:-1,food:1},'炖了二十几天，是你该想到的。'],['往里加水加饼干',{lose:{snack:1},food:4,hp:1},'关东煮的精神还在。你一个人吃完了一锅。']]},
  roa1:{at:['road'],t:'路中间有个井盖，自己掀开了一条缝，一双眼睛看着你。',c:[['伸手拉 TA 上来',{p:.6,g:{part:3,elec:1}},'一个小孩，浑身是泥，塞给你一把零件：「买路钱。」一溜烟跑了。',{z:['walk']},'手很有劲，没有体温。'],['递块饼干下去',{lose:{snack:1},nx:[6,'roa2']},'饼干没了，盖子合上了，底下传来一声「谢谢叔叔阿姨」。你不知道该先纠正哪个。']]},
  roa2:{sub:1,t:'井盖上用粉笔画了个箭头，写着：饼干，这边走。',c:[['跟着箭头',{g:{can:3,ammo:4,elec:2}},'三个箭头，尽头是一窝小孩攒的宝贝，中间一块牌子：给饼干。'],['在旁边画一颗心',{lose:{snack:2},hp:3,g:{core:1}},'第二天那颗心旁边多了颗亮晶晶的核，和七八个小手印。']]},
  roa3:{at:['road'],t:'一辆婚车，花都干了，后备箱在滴水。',c:[['打开',{p:.6,g:{can:2,cloth:3}},'冰桶、香槟、一箱喜糖。你坐在引擎盖上吃了一颗。',{z:['walk','walk']},'新郎新娘都在。'],['把花摘下来戴上',{hp:2},'你冲车窗照了照，行，今天是你的大日子。']]},
  roa4:{at:['road'],t:'天上飘下来一张传单：往北走，有热汤。背面写着：别去，汤是人。',c:[['两面都收好',{g:{note:2}},'两种笔迹。这城里至少还有两个人，一个好的，一个坏的。'],['折个纸飞机',{hp:1,p:.5,g:{flare:1}},'飞机拐了个弯，插进一扇窗户。窗台上有支信号弹。',{},'飞得真远。可惜没人看见。']]},
  /* by weather */
  wx1:{wx:'rain',t:'雨越下越大，屋檐底下已经站了一个人，往边上让了让。',c:[['站过去',{g:{note:1},nx:[8,'wx2']},'你俩谁也没说话，看了半小时雨。临走 TA 把伞塞给你。'],['冒雨跑',{ap:1},'反正都湿了，你越跑越快，踩了所有的水坑。']]},
  wx2:{sub:1,t:'又是那个屋檐下的人。这回太阳很大，TA 伸手：「伞。」',c:[['还给 TA',{g:{can:3},hp:1},'TA 从伞骨里抽出一根钢条，又从背后变出三个罐头。你不敢问 TA 以前是干嘛的。'],['「住我们那儿去吧。」',{folk:1,g:{can:1}},'TA 想了想：「有屋檐吗？」有。']]},
  wx3:{wx:'fog',t:'雾里有人在吹口哨，跟你隔着大概十步。',c:[['也吹',{p:.6,hp:2,g:{ammo:3}},'你俩吹完了一整首。雾散了一点，地上放着一把子弹，人没了。',{z:['deaf','deaf']},'听口哨的，不止你一个。'],['憋着气，绕过去',{},'口哨停了。它好像有点失望。']]},
  wx4:{wx:'heat',t:'热得柏油都化了。前头有个水管，咕噜咕噜响。',c:[['拧开',{p:.7,hp:2,food:1},'凉的！你在底下站到牙齿打架。',{hp:-1},'开水。太阳晒的。'],['煎个蛋试试',{lose:{egg:1},food:3},'引擎盖上，三分钟，溏心。']]},
  wx5:{wx:'cold',met:1,t:'窗户上结了霜，有人从里头写了三个字：冷死了。',c:[['在外头写：我也是',{hp:1,nx:[5,'wx6']},'里头停了一会儿，又写：哈哈。'],['拆窗框烧火',{g:{wood:3},hp:1},'暖和了。字也没了。']]},
  wx6:{sub:1,t:'你收到一双毛线手套，一大一小，里头塞着纸条：窗户那头的人，织的。',c:[['戴上',{hp:3,ap:1},'大的那只塞得下你整个拳头。暖和是真暖和。'],['一人一只，跟{o}分',{hp:2,oh:2},'你俩一人露着一只手，谁也不嫌谁傻。']]},
  wx7:{wx:'clear',t:'大晴天。楼顶上有人晒被子，拍得砰砰响。',c:[['上去帮忙拍',{hp:3},'被子里全是太阳。TA 留你躺了一会儿。'],['喊 TA 小声点',{p:.6,g:{snack:2}},'TA 捂住嘴，从楼上给你扔了两包饼干赔罪。',{z:['walk']},'你喊得比 TA 还响。']]},
  wx8:{wx:'red',t:'红月底下，所有的影子都比人慢半拍。',c:[['盯着自己的影子看',{p:.5,g:{core:2}},'它先蹲下，从地里抠出两颗核，递给你。',{hp:-1},'它先动手了。'],['别看，低头走',{},'你走得很快。身后有个脚步声，跟你一样快。']]},
  /* with a dog, with each other */
  dog1:{dog:1,t:'{d}忽然不走了，坐在一扇门前，死活不挪屁股。',c:[['听它的，进去',{g:{can:3,cloth:2}},'地板底下有个暗格。{d}一脸「早跟你说了」。'],['抱走',{hp:2},'它在你怀里叹了口气，把下巴搁你肩上了。']]},
  dog2:{dog:1,t:'一只丧尸狗蹲在路对面，{d}冲它走了过去。',c:[['让它去',{hp:2,nx:[7,'dog3']},'它俩互相闻了闻。那只摇了一下尾巴，走了。{d}看着它走远。'],['叫回来',{hp:1},'{d}回来了，一步三回头。']]},
  dog3:{sub:1,t:'上回那只丧尸狗来了，嘴里叼着东西，放在门口，退后三步坐下。',c:[['收下',{g:{core:2}},'两颗变异核，舔得干干净净。{d}送它走了一条街。'],['给它倒碗水',{hp:2,g:{core:1},tr:1},'它喝得很慢。大家都从窗户后头看着，没人说话。']]},
  dog4:{dog:1,t:'{d}叼来一根骨头，兴高采烈。你定睛一看，是博物馆的恐龙。',c:[['让它埋了',{hp:2},'它埋了四十分钟，埋完忘了在哪儿。考古队会恨它的。'],['拿去换东西',{g:{part:4,elec:2}},'居然真有收藏家路过。{d}三天没理你。']]},
  pal1:{pal:1,t:'你俩同时伸手去拿最后一瓶汽水。',c:[['一人一口',{hp:2,oh:2,ap:1,oa:1},'轮到最后一口，推来推去，全洒了。你俩笑得直不起腰。'],['石头剪刀布',{p:.5,food:2,ap:1},'你赢了！你喝了一半，剩下的还是递过去了。',{of:2,oa:1},'你输了。TA 喝了一大半，剩个底给你舔。']]},
  pal2:{pal:1,t:'照相馆的机器还能用，只剩两张相纸。',c:[['好好拍一张',{hp:3,oh:3},'两个人都站得笔直，像在办证。背面写了日期。'],['做鬼脸',{hp:2,oh:2,g:{note:1}},'拍出来只有你在做鬼脸，TA 在看你。']]},
  pal3:{pal:1,t:'{o}忽然拉住你：「别动，你头发上有东西。」',c:[['不动',{hp:2,oh:1,g:{core:1}},'TA 摘下来一颗亮晶晶的核：「你走路是不看头顶的吗？」'],['吓得跳起来',{p:.5,hp:1,oh:1},'是一片叶子。TA 笑了一路。',{z:['walk']},'叫得太响了。']]},
  /* later in the year */
  late1:{day:16,t:'一只丧尸在扫街，扫得很认真，已经扫了三个路口。',c:[['别打扰它',{hp:2,g:{core:1}},'它从你脚边扫过去，把扫出来的核推到你面前，算垃圾分类。'],['帮它解脱',{p:.7,g:{core:1,cloth:1}},'它倒下前，把扫把靠墙放好了。',{hp:-1},'它生气了。你踩了它刚扫的地。']]},
  late2:{day:20,t:'墙上新刷了大字：它们在变。底下有人回：我们也在变。',c:[['在第三行写一句',{g:{note:3},hp:1},'你写：变得更能吃了。第二天有人在底下画了个碗。'],['刮点红漆闻闻',{g:{core:1,chem:1}},'不是漆。里头裹着一颗核。']]},
  late3:{day:20,t:'你碰见一个人，背着和你们一模一样的包，走着和你们一模一样的路。',c:[['比一比谁的家当好',{p:.5,wq:1},'TA 输了，愿赌服输，抽出一把：「早就想换了。」',{g:{scrap:3}},'你输了。TA 安慰你，还送了你一把钉子。'],['交换一个秘密',{bp:1,nx:[8,'late4']},'你说了你最怕的事。TA 给了你一张图纸，说：别怕。']]},
  late4:{sub:1,t:'远处火光冲天。那个跟你交换秘密的人，从烟里走出来，脸全是黑的。',c:[['「来我们家。」',{folk:1,hp:1},'TA 说：「我最怕的事，刚刚发生过了。」然后跟你走了。'],['给 TA 水和吃的',{lose:{can:1},g:{ammo:6,core:1}},'TA 吃完，把剩下的弹药都给了你：「我要去找他们算账。」']]},
  late5:{day:30,t:'一株藤长过了六层楼，开满白花，丧尸走到底下就慢下来，坐着，抬头看。',c:[['你也坐下',{hp:5},'那天下午，这条街上谁也没咬谁。'],['摘一枝',{g:{herb:5}},'它们一起扭头看你。你说了声对不起，它们又转回去了。']]},
  late6:{day:30,t:'一份报纸，今天的日期，油墨还没干。头版是你们家的照片。',c:[['读',{g:{note:4},tr:1},'「城里最后一盏灯，还亮着。」你把它贴在了门上。'],['翻到背面的广告',{bp:1},'「出售图纸，先到先得，地点：你脚下。」你低头挖了挖。']]},
  late7:{day:45,t:'一只戴着项链的丧尸，每天这个点都来这家蛋糕店门口站着。',c:[['给它一块饼干',{lose:{snack:1},g:{core:2},hp:1},'它把饼干举到橱窗前比了比，走了。第二天，窗台上放着谢礼。'],['进去找蛋糕券',{g:{note:2},hp:2},'柜台里有个写好的牌子：预定，生日快乐。你替它领了。']]},
  /* a stranger with a long story */
  str1:{day:4,t:'一个人坐在路边补鞋，抬头说：「你们俩，一共四只鞋，我能让它们再走一百里。」',c:[['让 TA 补',{ap:2,nx:[9,'str2']},'补完又轻又稳。TA 不收钱，说先欠着。'],['不用了',{},'TA 点点头：「那你走慢点。」']]},
  str2:{sub:1,t:'补鞋的人来收账了：「我不要钱。我要一句实话，你们想过散伙吗？」',c:[['想过',{g:{core:2,note:2}},'「那就对了，没想过的都散了。」TA 留下两颗核，走了。'],['没想过',{wq:1},'TA 看了你半天，笑了：「撒谎都撒得这么好听。」留下了 TA 补鞋的家伙。']]},
  str3:{day:6,t:'一个小孩拦住你：「我爸爸在那栋楼里，他不让我进去。」',c:[['替 TA 进去看看',{p:.55,g:{ammo:4,can:1},nx:[7,'str4']},'他还清醒着，把自己锁在里屋，从门缝底下推出来一个包：「带 TA 走，别回头。」',{hp:-1,z:['walk'],nx:[7,'str4']},'他已经不清醒了。你出来的时候，跟小孩说：爸爸说他爱你。'],['带 TA 去找大人',{hp:1,g:{snack:1}},'街角的老太太认识 TA。TA 回头看了那栋楼一路。']]},
  str4:{sub:1,t:'那个小孩找到了你们的门，背着个比自己还高的包：「我会数数，会认路，吃得不多。」',c:[['「进来吧。」',{folk:1,hp:2},'TA 说的是真的，除了最后一句。'],['给 TA 找个更安全的地方',{g:{note:2,core:1}},'你把 TA 送上了车队的车。TA 从车窗里扔下来一颗亮石头：「给你当灯。」']]},
  str5:{day:10,t:'两拨人在街口对峙，中间放着一箱药。他们一起看向你。',c:[['「一人一半。」',{p:.6,g:{chem:3,band:2},nx:[8,'str6']},'谁也不服，但谁也没说不行。他们分了你一份，算公证费。',{hp:-1},'两边一起骂你。你们倒是团结了。'],['趁乱搬走',{p:.45,g:{chem:5,band:3,serum:1}},'他们打起来了。你抱着箱子跑了五条街。',{hp:-2},'他们没打起来。']]},
  str6:{sub:1,t:'上回那两拨人合成一拨了，站在你门口，举着一面旗子，画的是你。',c:[['收下旗子',{g:{can:4,ammo:6},tr:1},'画得不太像，眉毛画成了一条。他们说：「公道。」'],['请他们喝口水',{hp:2,wq:2},'喝完，领头的把腰里的家伙解下来：「放你这儿，我们放心。」']]},
  str7:{day:8,t:'一个算命的，摊子前一只丧尸在排队。',c:[['排在它后头',{p:.6,nx:[5,'str8']},'「你啊，五天后，有一样东西自己送上门。」「它呢？」「它就来坐坐。」',{hp:-1},'它插队。你跟它理论了一下。'],['问问{o}的命',{hp:2,oh:2},'「命硬。」TA 收了你一颗扣子。']]},
  str8:{sub:1,t:'算命的说的日子到了。门口真有个箱子，自己在动。',c:[['开',{p:.65,wq:2,g:{core:1}},'一把好家伙，和一张条：算命的不准，是我放的。',{hp:1,g:{egg:4}},'是只母鸡，坐在一窝蛋上，瞪着你。它没留下，蛋留下了。'],['踢一脚再开',{g:{can:2,part:2}},'里头叫了一声，跑了只猫。罐头和零件倒是没跑。']]},
  /* those who left */
  bk1:{sub:1,t:'{a}站在门口，晒黑了，背着两个大包。「我欠你们的，还回来了。」',c:[['「进来吧，饭在锅里。」',{fb:1,g:{can:3,core:1}},'TA 把包放下，先去看了看自己以前的床。'],['收下东西，送 TA 走',{g:{can:4,ammo:6,core:2}},'「应该的。」TA 走的时候，步子轻了很多。']]},
  bk2:{sub:1,t:'{a}回来了，身后站着六个人，手都揣在兜里。',c:[['一个人出去谈',{p:.55,g:{ammo:4},hp:1},'你说了很久。{a}先低下了头，把人都带走了。',{hp:-1,raid:1},'没谈拢，他们推了你一把：「等着。」'],['「想吃饭就吃饭，想打架改天。」',{p:.4,fb:1},'那六个人面面相觑。{a}笑了，自己一个人留了下来。',{raid:1},'「那就改天。」他们真记了个日子。']]},
  fl1:{sub:1,t:'往南走的那拨人托车队带来一个箱子，写着：给那天开了半扇门的人。',c:[['打开',{wq:2,g:{can:3}},'一把好家伙，用小孩的毯子裹着。'],['先看信',{bp:1,hp:2},'「我们到了，这边有海。」信纸背面是张图纸。']]},
  gn1:{sub:1,t:'上回喝汤那伙人又来了，这次把车灯关了，抬着半扇猪。「再来一碗。」',c:[['管够',{food:6,hp:3,g:{fuel:3,ammo:8}},'他们喝到半夜，走的时候给你们把大门的合页修好了。'],['「汤可以，规矩得讲。」',{wq:2,tr:1},'领头的把家伙押在桌上：「行，这把归你，算入伙费。」']]},
};
/* ---- the people who move in ---- */
/* like: which way of talking they warm to. 0 listen, 1 joke, 2 work side by side. say: what they tell you as they come to trust you */
const TALK=['听 TA 说','逗 TA','一起干活'];
const SVX=[
  {like:2,say:['「苗不会骗人。人嘛，看地里的活儿就知道。」','「我儿子说接我进城享福。你看，这不就进城了。」','老周把一包用手帕裹了三层的种子交给你：「我爹传的。现在传你。」']},
  {like:0,say:['「我把错题本带出来了。总得有一样东西是没做完的。」','「其实我不想高考。末日那天早上，我特别高兴。这话你别跟人说。」','小鹿给你看 TA 的卷子，背面画的全是这个家，每个人都有。']},
  {like:2,say:['「守门第一条，别背对着门。」','「那扇门后面，是我妹。我守了九天，才把门打开。」','陈姐把自己的钥匙串给你了：「哪扇门都行，你开。」']},
  {like:1,say:['「这颗螺丝，M8 的，配谁都行，跟我一样。」','「我欠了一屁股债，结果债主全变丧尸了。你说我是该哭该笑。」','阿勇给你做了个打火机，刻着字：拆了三台车做的，别丢。']},
  {like:0,say:['「四十七号病人，是我自己。叫号的时候没人了。」','「我签过一张放弃抢救的单子。后来 TA 自己站起来了。」','方医生把听诊器挂你脖子上：「听听，跳得多好。」']},
  {like:1,say:['「你们大人怎么总睡不着，是不是白天跑得不够？」','「我给商场每个假人都起了名字。走的时候挨个说了再见。」','豆包郑重地把一颗玻璃珠给你：「这是我最值钱的。你先帮我花。」']},
  {like:0,say:['「我什么没见过，就是没见过人这么能活。」','「老头子走在头一天。他腿脚不好，说正好，省得跑。」','林婆婆给你缝了个平安扣：「缝了八十一针，一针一岁。」']},
  {like:1,say:['「我不是怕黑，我是怕黑里有东西。这不一样。」','「塌方那回，黑了三天。旁边的人一直讲笑话，第三天不讲了。」','大壮头一回关着灯睡了：「你在隔壁，行。」']},
  {like:0,say:['「城市是活的，它现在只是在睡觉。」','「我班上四十二个人。我知道其中九个在哪儿。」','苏老师把整面墙画成了地图，角上写着：此图献给走过每条街的你们。']},
  {like:1,say:['「晚点十三天，按规定能赔我四百三。」','「其实那趟车我不是要走，是要接人。」','阿吉把车票撕了，撕得很整齐：「到站了，就这儿。」']},
  {n:'老葛',j:'guard',at:'army',x:'退伍二十年，被子还叠成豆腐块。「站岗谁排班？我排。」',like:2,say:['「你站姿不对。算了，能站着就行。」','「我最后一个命令是守住路口。没人来通知我撤。」','老葛冲你敬了个礼，标准得不像话：「通知到了，撤下来了，归队。」']},
  {n:'唐师傅',j:'farm',at:'market',x:'饭店后厨干了三十年。「你们这盐，放了跟没放一样。」',like:2,say:['「火大了。人也一样，火大了就糊。」','「我开过一家店，一个客人没有。那是我做得最好的一年。」','唐师傅教了你他的独门：「出锅前，想一个人，再撒葱花。」']},
  {n:'小满仓',j:'seek',at:'shop',x:'便利店夜班店员，见人就说「欢迎光临」，改不过来。',like:1,say:['「欢迎……回来。你看，我在改了。」','「末日那天晚上我没锁门。万一有人要买东西呢。」','TA 给你办了张会员卡，手写的：终身，不打折，但随便拿。']},
  {n:'季兽医',j:'study',at:'pet',x:'给狗看了十五年病，不太会跟人说话。「你坐下。啊不是，你请坐。」',like:0,say:['「狗疼了会说。人疼了说没事。」','「笼子是我开的，全开了。我想，总得有谁跑掉。」','季兽医摸了摸你的头，然后僵住了：「习惯了。」']},
  {n:'老孟',j:'seek',at:'hard',x:'开锁的，十根手指缺一根。「没有锁，只有不耐烦的人。」',like:2,say:['「你家这锁，我三秒。放心，我帮你换了把七秒的。」','「我以前开的，不全是别人请我开的。」','老孟把 TA 的开锁家伙交给你保管：「我信我自己，也没这么信过。」']},
  {n:'莫莫',j:'study',at:'wheel',x:'画画的，用番茄酱和铁锈调颜料。「红色管够。」',like:1,say:['「你的颜色是橙的。TA 是蓝的。你俩站一起刚好。」','「我把每只丧尸生前的样子画下来。画了两百多张了。」','莫莫在你房间天花板上画了一片天，比外头那片干净。']},
  {n:'双喜',j:'farm',at:'park',x:'公园扫落叶的，末日了照扫。「叶子又没变丧尸。」',like:2,say:['「扫地能想事儿。想通一件，扫一堆。」','「我双胞胎弟弟叫双福。你要是看见一个跟我一样的，喊他回家。」','双喜把扫把递给你扫了一下：「别人我不让碰的。」']},
  {n:'白鸽',j:'guard',at:'tv',x:'前特技演员，从六楼跳下来是上班。「我摔过的地方比你走过的多。」',like:1,say:['「跳之前别往下看，看对面。活着也这样。」','「有一场戏我没跳，替我跳的人没起来。」','白鸽教你怎么摔倒不疼：「先承认要摔，剩下的就好办了。」']},
];
SVX.forEach((s,i)=>{if(SV[i])Object.assign(SV[i],s);else SV.push(s)});
JOB.cell={n:'关着',x:'关在里屋'};
const SECN={thief:'偷粮的',bite:'藏着咬伤',spy:'给外头通风报信',agit:'撺掇大家散伙'};
/* what gives them away. n: said about someone, u: nobody named */
const SIGN={
  thief:{n:['有人看见{a}半夜在仓库门口系鞋带，系了很久。','{a}的铺底下有饼干渣。TA 说是老鼠。','{a}说不饿，一整天都说不饿。'],u:['粮食对不上数，少了一点，不多。','仓库的门没关严。谁最后走的，没人记得。']},
  bite:{n:['{a}最近一直穿长袖，大热天也是。','{a}不让人碰 TA 的左胳膊。','{a}夜里烧得说胡话，早上说做噩梦了。'],u:['水槽边有带血的纱布，没人认。','有股药味，不知道从谁屋里来的。']},
  spy:{n:['{a}半夜在屋顶上拿手电一闪一闪，说在看星星。','有人在墙外头学猫叫，{a}出去看了，去了很久。','{a}把家里有几张床、几把枪，问得特别细。'],u:['墙根底下有个新鲜的烟头。你们这儿没人抽烟。','门闩上多了道划痕。']},
  agit:{n:['{a}一进屋，大家就不说话了。','听见{a}跟人说：「凭什么他俩睡大屋？」','{a}在本子上记账，记的是谁多吃了一口。'],u:['这两天饭桌上特别安静。','有人在背后算账，算得比会计还清。']},
  no:{n:['{a}半夜出去了一趟，回来鞋上都是泥。','{a}藏了个东西在枕头底下，看见你就塞回去了。','{a}跟谁都不说话，盯着墙看了一下午。'],u:[]},
};
/* why an innocent one was acting odd, said when you accuse them */
const ALIBI=['TA 从枕头底下掏出来，是给你俩织了一半的围巾。','TA 半夜出去，是给墙外头一窝小猫送水。','TA 说：「我就是想家了。」然后就不说话了。','TA 在偷偷练唱歌，想等你俩生日唱。'];
const WHO=['守着的那个人一把按住了{a}。','{a}回头看见你，手里的东西掉在地上，滚到你脚边。','{a}没跑，坐下来，像是松了口气。'];
/* what each one says when it is out */
const CASE={
  thief:['「我妹妹在河对岸，她吃的都是我送的。」{a}说。是真是假，你俩看着办。','{a}把口袋翻过来，全是饼干渣。「我饿怕了。不是现在饿，是怕以后饿。」','「我想存够了就走，不拖累你们。」{a}说，「结果越存越舍不得走。」'],
  bite:['{a}卷起袖子，牙印已经发黑了。「我就想多待两天，这儿有人喊我吃饭。」','「我自己把自己锁屋里睡的，每天都锁。」{a}说，「钥匙我扔窗外了，你看。」','{a}说：「别告诉狗。它这两天老来挨着我睡。」'],
  spy:['「他们扣着我的人，要我开一次门。」{a}说，「就一次。」','{a}把手电放在桌上。「我本来就是他们派来的。后来你们给了我一张床。」','「他们答应给我一把枪。」{a}笑了一下，「你们什么都没要，就给了我一碗汤。」'],
  agit:['「我说错了吗？」{a}看着你俩，「我就是怕，怕到时候没人算上我。」','「上一个家，也是说好了一起的。」{a}说，「我想先走一次，不想再当最后一个。」','{a}把账本推过来。第一页记的是谁多吃，最后一页记的是谁没吃饱。'],
};
/* things that happen in a full house. r: how many people it takes */
const HE=[
  {r:2,t:'{a}和{b}为谁洗碗吵起来了，碗在中间，很无辜。',c:[['「我洗。」',{all:.6},'你洗了一池子碗。他俩在你背后和好了，一起嫌你洗得慢。'],['抽签',{p:.5,ta:1,tb:-.5},'{b}输了，洗得水花四溅，像在打仗。',{tb:1,ta:-.5},'{a}输了，一边洗一边唱歌，故意唱得很难听。']]},
  {r:1,t:'{a}想要双份晚饭：「今天是我生日。」没人知道是不是真的。',c:[['给！还插根蜡烛',{f:4,ta:2.5},'TA 吹蜡烛的时候吹了很久，好像怕愿望太多排不上。'],['「你上个月也过生日。」',{ta:-.5,all:.2},'TA 嘿嘿一笑：「被你发现了。」']]},
  {r:2,t:'{a}跟你告状：{b}睡觉打呼噜，震下来一块墙皮。',c:[['给{b}单独搭个窝棚',{g:{wood:-3},ta:1,tb:1},'两个人都睡好了。墙皮也睡好了。'],['「你俩换着睡。」',{ta:-.6,tb:-.3},'{a}顶着黑眼圈，看了你一天。']]},
  {r:1,t:'{a}想把院子里那块空地改成球场，就半个。',c:[['画线！',{all:1,g:{wood:-2}},'第一场比赛，丧尸在墙外头当观众，也没人赶它们。'],['「种地要紧。」',{ta:-.8},'TA 用脚在地上画了个小小的框，站进去投了个空气球。']]},
  {r:2,t:'{a}和{b}最近老是一起值夜班，值到天亮也不换。',c:[['装没看见，多给一盏灯',{ta:1.5,tb:1.5},'后来他俩的饭碗也放在了一起。'],['当众问：「你俩怎么回事？」',{p:.5,all:1},'两个人脸都红了，全家起哄起了一晚上。',{ta:-1,tb:-1},'安静得能听见丧尸走路。']]},
  {r:1,t:'{a}发现了一箱旧衣服，里头有一件跟 TA 以前的一模一样。',c:[['陪 TA 坐一会儿',{ta:2},'TA 讲了那件衣服的事，讲了很久，讲完把它叠好了。'],['「快穿上看看。」',{ta:1,g:{cloth:3}},'有点小了。TA 转了一圈，剩下的裁成了绷带。']]},
  {r:3,t:'大家在墙上画身高，{a}非说自己长高了两厘米。',c:[['给 TA 垫脚的机会',{all:.8},'最后每个人都长高了两厘米。'],['拿尺子',{ta:-.4,g:{note:1}},'矮了一厘米。TA 说是末日压的。']]},
  {r:1,t:'{a}想出去找一个人，说三天就回来。',c:[['给 TA 装上干粮',{f:3,ta:2,away:1},'TA 走的时候没回头，走到拐角挥了挥手。'],['「外头太危险了。」',{ta:-1.5},'TA 没说话，把包放下了，坐在门口看了一晚上的路。']]},
  {r:2,t:'少了一把勺子。{a}说是{b}拿的，{b}说是{a}拿的。',c:[['搜！',{p:.4,ta:-.5,tb:-.5,g:{scrap:2}},'在狗窝里。还有另外七把。',{all:-.6},'没找到。气氛比丢勺子之前差多了。'],['「用手抓吧，今晚都用手。」',{all:.8},'吃得满脸都是。没人再提勺子。']]},
  {r:1,t:'{a}做噩梦，喊得全家都醒了。',c:[['煮点东西，大家陪着',{f:2,all:.8},'半夜三点，一屋子人围着锅。谁也没问 TA 梦见了什么。'],['把狗借给 TA 睡',{ta:2},'TA 一觉到天亮。狗被挤到了床底下。']]},
  {r:2,t:'{a}教{b}打枪，墙上多了六个洞，靶子上一个没有。',c:[['再给一盒子弹',{g:{ammo:-4},ta:1,tb:1.5},'第四十发，打中了！全家鼓掌。'],['收枪',{ta:-.5,tb:-.5},'他俩改练弹弓，第二天厨房少了块玻璃。']]},
  {r:1,t:'{a}病了，说没事，走路扶着墙。',c:[['给药，按住 TA 躺着',{g:{band:-1},ta:2},'TA 躺了一天，把天花板的裂缝都数清楚了。'],['「多喝热水。」',{ta:-1},'TA 喝了八杯，跑了八趟。']]},
  {r:3,t:'有人提议给这个家起个名字，吵了一下午，剩下两个：「没塌楼」和「明天见」。',c:[['「没塌楼」',{all:.7},'当天晚上掉了块砖。大家笑到半夜。'],['「明天见」',{all:.7},'从那天起，睡前每个人都要说一遍。']]},
  {r:1,t:'{a}把你的外套缝好了，针脚歪歪扭扭，缝了个口袋在后背上。',c:[['穿着到处走',{ta:1.8,hp:1},'后背那个口袋，你后来真往里头放了包饼干。'],['「口袋是给谁用的？」',{ta:.5},'「给走你后头的人。」']]},
  {r:2,t:'{a}和{b}打赌，赌今晚有几只丧尸会撞墙，赌注是明天的早饭。',c:[['我也下注',{p:.4,g:{can:2},all:.4},'九只！你赢了两个罐头。',{f:2,all:.4},'十一只。你输了，把早饭端了过去。'],['抓赌',{all:-.4},'他们换了个地方赌。赌你几点睡。']]},
  {r:1,t:'{a}想养一只瘸腿的鸽子，问你行不行。',c:[['行',{ta:1.8,g:{note:1}},'三天后鸽子飞走了，又回来，腿上绑了张别人写的纸条：谢谢。'],['「能炖汤吗？」',{p:.3,ta:.5,f:-3},'TA 居然想了想，说：能。',{ta:-1.5},'TA 抱着鸽子，一整天没跟你说话。']]},
  {r:3,t:'停水了。只剩一桶，大家看着你俩。',c:[['先紧着病的、小的',{all:.9},'最后那桶水转了一圈，回来的时候还剩半桶。谁都说自己不渴。'],['给地里',{all:-.5,g:{potato:3}},'庄稼活了。大家舔着嘴唇看着它们。']]},
  {r:1,t:'{a}在门口摆了个摊，卖 TA 自己做的木头小狗，一个换一句好话。',c:[['买！说一车好话',{ta:1.5,tr2:1},'你说到嗓子冒烟，抱回来四只。'],['「这是狗？」',{ta:-.3,hp:1},'「是你。」TA 说。你仔细看了看，还真有点像。']]},
];
/* a dog on its own for a night. only ever good news */
const DTALE={
  g:['{d}回来了，屁股后头跟着一串脚印，全是它自己绕的圈。','{d}在一户人家的地毯上睡了一觉，走的时候把门口的袋子叼上了，当房费倒着收。','{d}找到一个走丢的小孩，陪了一夜。小孩的家里人往它脖子上挂了个包。','{d}游了一趟江，回来抖了你一身水，嘴里叼着东西，眼睛亮得不行。','{d}跟一群丧尸玩了一晚上丢棍子。它们丢，它捡，谁都没累。'],
  h:['{d}当了一晚上丧尸狗群的老大，早上把位子让了，说家里有饭。','{d}拆了一家当铺。它觉得这叫探险。','{d}对着大红月的方向嚎了半宿，全城的狗都回了它，还送了东西。','{d}迷路迷到了城外，又迷路迷回来了，中间捡了一路。','{d}跟尸王打了个照面。它俩互相看了三分钟，尸王先扭的头。'],
};
/* ---- what hits the whole city, one every ten days or so ---- */
const BG={
  cold:{n:'寒潮',d:3,t:'一夜之间，江面冻住了。屋里说话都冒白气。',x:'三天。每晚在家要烧 3 木料，不烧就掉 1 生命。露天的庄稼不长。'},
  dark:{n:'大停电',d:3,t:'全城最后几盏灯，一起灭了。你家的也是。',x:'三天。发电机和太阳能板都不管用，靠电的全停。'},
  march:{n:'尸群过境',d:1,home:1,t:'地在抖。成百上千只从城北往城南走，你们家在中间。',x:'今晚过境。',c:[['熄灯，谁也别出声',{},'你们把灯都吹了，捂住狗的嘴筒子。它舔了你一手。'],['开灯，打！',{},'你们把所有的灯都点上了，墙头站满了人。']]},
  bomb:{n:'要炸了',d:3,t:'直升机扔下来传单：为清除感染，本市部分区域将于三日后夜间轰炸。',x:'地图上画圈的九条街，三天后的夜里炸平。没人要的地方，现在进去搜，一次多拿 3 份。炸的那晚别在里头。'},
  rescue:{n:'救援广播',d:4,t:'「这里是救援队，请幸存者于四天内前往集合点。请不要携带武器。」声音很好听，好听得有点过分。',x:'地图上标了集合点。可能是真的，也可能不是。'},
  drop:{n:'空投',d:3,t:'一架飞机低低地飞过去，屁股后头掉下来一顶大伞，挂着个箱子。',x:'地图上标了落点，三天之内去搜。箱子边上围着几只。'},
  blight:{n:'庄稼生病了',d:1,home:1,plots:3,t:'地里的叶子一夜之间长满了黑斑，往旁边传。',x:'要么现在烧，要么赌。',c:[['烧掉两块，保住别的',{},'火苗蹿起来的时候，全家都站在田埂上，没人说话。'],['赌它自己能好',{},'你们蹲在地头看了一整天。']]},
  flee:{n:'逃难的人',d:1,home:1,t:'门口站着几个人，领头的抱着个孩子，孩子抱着只鸡。「能不能，就一晚上。」',x:'得有人开口。',c:[['开门，都进来',{},'屋里一下子满了。那只鸡跳上了你的床。'],['给吃的，让他们往南走',{},'他们走的时候，孩子把鸡留给了你们。'],['关门',{},'门外安静了很久，脚步声才走远。']]},
  gang:{n:'抢匪上门',d:1,home:1,t:'七八个人堵在门口，车灯照得你睁不开眼。「有吃的，拿出来，大家都省事。」',x:'他们等着你们答话。',c:[['给他们 12 份吃的',{},'他们数得很仔细，走的时候还说了声谢谢，听着更气人。'],['抄家伙',{},'你们没答话，灯灭了，枪响了。'],['「坐下喝口汤，慢慢说。」',{},'领头的愣了一下，真坐下了。']]},
  still:{n:'静默日',d:2,t:'早上起来，所有的丧尸都站住了，脸朝着同一个方向，一动不动。',x:'两天。它们不咬人，也不走。想去哪儿就去哪儿。'},
  fest:{n:'过节',d:1,t:'日历早就没人撕了。不知道是谁说了一句：今天是不是过节？',x:'今天体力都 +2。晚上两个人都在家，大家一起吃顿好的，伤也养得快。'},
};
/* what the undead turn into. each big red moon adds one */
const MT={
  hide:{n:'皮厚',x:'血多三成'},swift:{n:'腿快',x:'夜里多走一条街'},venom:{n:'毒牙',x:'咬到更容易感染'},pack:{n:'抱团',x:'每晚多冒出来几只'},rage:{n:'发狂',x:'更爱咬人'},eyes:{n:'夜视',x:'下雾也看得见你'},
  soft:{n:'脆骨',x:'枪和刀的威力都 +2'},burn:{n:'怕火',x:'燃烧瓶和喷火器威力翻倍'},
};
/* how the city comes back after a big red moon. add: more of these, less of homes */
const TH={
  vine:{n:'藤城',x:'一夜之间，藤爬满了楼。到处能翻到种子和草药。',add:{garden:2,park:2,farm:1},loot:{seed:3,herb:2}},
  ash:{n:'焦城',x:'整座城像从炉子里刚拿出来。铁和零件满地都是。',add:{garage:2,hard:1,site:1},loot:{scrap:3,part:2}},
  flood:{n:'水城',x:'水退了，留下一层泥和一城的漂流物。',add:{water:1,port:1,shop:1},loot:{can:2,cloth:2,fuel:1}},
  neon:{n:'灯城',x:'坏了几十天的霓虹灯，全亮了，没人知道电从哪来。',add:{mall:1,tv:1,lab:1},loot:{elec:3,chem:1}},
  iron:{n:'兵城',x:'街口多了一夜的路障和弹壳，像打过一场没人看见的仗。',add:{army:1,police:1,bunker:1},loot:{ammo:3,scrap:1}},
};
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
const nm=k=>k==='seed'?'种子':k==='w:rnd'?'好武器':k.startsWith('s:')?CR[k.slice(2)].n+'种子':k.startsWith('w:')?WP[k.slice(2)].n:k.startsWith('a:')?AR[k.slice(2)].n:IT[k].n;
/* where b lies, seen from a */
function way(a,b){const dx=X(b)-X(a),dy=Y(b)-Y(a);if(!dx&&!dy)return '就在这条街';const ns=Math.abs(dy)*2>=Math.abs(dx)?(dy<0?'北':'南'):'',ew=Math.abs(dx)*2>=Math.abs(dy)?(dx>0?'东':'西'):'';const d=Math.abs(dx)+Math.abs(dy);return (ew+ns)+'边'}
const about=d=>d<=2?'很近':d<=5?'四五条街':d<=8?'七八条街':'很远';
const Zs=(k,S)=>[k,Math.round(ZB[k].hp*(1+(S.ml||0)*.3)*(mu(S,'hide')?1.3:1))];
const mu=(S,k)=>(S.mt||[]).includes(k),big=(S,k)=>!!S.big&&S.big.k===k&&S.day<=S.big.e,mean=x=>x.length?x.reduce((a,b)=>a+b,0)/x.length:0;
const kind=(day,ml=0)=>{const r=R();if(ml>0&&hit(Math.min(.45,.12+ml*.08)))return ml>1&&hit(.4)?'twin':'spit';return day<3?(r<.85?'walk':'run'):day<8?(r<.6?'walk':r<.82?'run':r<.93?'fat':'deaf'):day<16?(r<.45?'walk':r<.68?'run':r<.82?'fat':r<.93?'deaf':'tin'):(r<.35?'walk':r<.58?'run':r<.73?'fat':r<.86?'deaf':'tin')};
const newZ=S=>Zs(kind(S.day,S.ml||0),S);
/* ---- weapons are not all alike: q is luck, f what it does on its own */
const dmax=a=>Math.round(WP[a.k].d*(1+.3*(a.q||0)))+(a.l||0)*6,tag=a=>(QN[a.q||0]||'')+WP[a.k].n,af=(a,k)=>(a.f||[]).includes(k);
const fit=k=>Object.keys(AF).filter(f=>f==='calm'?WP[k].noise:f==='hard'?WP[k].d:1);
function mkw(k,q=0){const a={k,d:0,l:0};if(q){a.q=q;a.f=mix(fit(k)).slice(0,q>2?2:1)}a.d=dmax(a);return a}
/* b: how good the place is. The further the end of the world goes, the better the finds */
const luck=(S,b=0)=>{const r=R(),m=(S.ml||0)*.03+b;return r<.015+m*.5?3:r<.07+m*1.4?2:r<.24+m*2?1:0};
function findw(S,min=0,b=0){const top=7+(S.ml||0)*3+min*2+S.day*.08,c=Object.keys(WP).filter(k=>k!=='fist'&&k!=='mech'&&WP[k].p<=top&&WP[k].p>=Math.min(8,1+(S.ml||0)*2+min));return mkw(pick(c),Math.max(min,luck(S,b)))}
const crate=(S,w,a)=>{const p=S.p[w];if(p.wp.length<4)p.wp.push(a);else if(home(S,w))S.rack.push(a);else (S.t[p.i].w=S.t[p.i].w||[]).push(a);return tag(a)+(p.wp.includes(a)?'':home(S,w)?'（挂墙上了）':'（放在地上了）')};
/* a drawing: one of the three nobody can work out, or something you could have learned next, already worked out */
function print_(S){const l=Object.keys(TE).filter(k=>TE[k].bp&&!S.bp.includes(k)&&!has(S,k)),o=Object.keys(TE).filter(k=>!TE[k].bp&&!TE[k].or&&!TE[k].duo&&!has(S,k)&&TE[k].c<20&&(TE[k].r||[]).every(q=>has(S,q)));
  if(l.length&&(S.day>12&&hit(.5)||!o.length)){const k=pick(l);S.bp.push(k);both(S,`图纸上画的是「${TE[k].n}」。`);return `「${TE[k].n}」的图纸`}
  if(o.length){const k=pick(o);S.te.push(k);both(S,`图纸讲得清清楚楚，直接学会了「${TE[k].n}」。`);return `图纸讲得很清楚，学会了「${TE[k].n}」`}
  S.nt=(S.nt||0)+1;if(S.st)add(S.st,'note',4);return '一叠旧图纸，抄了 4 页笔记'}

function create(seed,names,roles){
  R=mul(seed);
  const S={v:2,seed,day:0,t:Array.from({length:N*N},()=>null),p:[],met:0,base:null,dogs:[],sv:{},te:[],done:[],ev:[],raid:0,rn:0,won:[],end:null,wx:'dull',log:[],bk:[],...FRESH()};
  /* two ends of the city, one of the two diagonals */
  const f=hit(.5),a=id(f?ri(2)+7:ri(2),ri(2)),b=id(f?ri(2):ri(2)+7,ri(2)+7),at=hit(.5)?[a,b]:[b,a];
  at.forEach(i=>S.t[i]={k:'home',l:3,z:[],g:{},s:0});
  const near=(i,w,lo,hi)=>{const d=far(i,at[w]);return d>=lo&&d<=hi},mid=i=>far(i,at[0])>=4&&far(i,at[1])>=4,put=place(S,at);
  put('pet',i=>near(i,0,2,4));const pk=put('park',i=>near(i,1,2,4));S.t[pk].dog='h';S.t.find(x=>x&&x.k==='pet').dog='g';
  put('garden',i=>near(i,1,2,5));put('water',i=>near(i,0,1,3));put('church',i=>near(i,1,1,3));put('wheel',i=>near(i,0,4,7));put('tv',mid);
  fill(S,at,put,2);
  mix([...S.t.keys()].filter(i=>far(i,at[0])>1&&far(i,at[1])>1)).slice(0,20).forEach((i,j)=>{S.t[i].z.push(Zs(j<17?'walk':'run',S));if(PL[S.t[i].k].r>.42)S.t[i].z.push(Zs('walk',S))});
  S.p=[0,1].map(w=>({n:names[w],r:roles[w],i:at[w],hp:HP,food:4,ap:AP,mv:0,bag:{can:2,band:1,flare:1},wp:[{k:hit(.5)?'bat':'knife',d:16,l:0}],cur:0,ar:'',pack:0,ride:0,inf:0,down:0,slept:false,up:0,k:0,log:[],ev:null,got:{},pat:[],sn:0}));
  look(S,0);look(S,1);
  dawn(S);
  S.p.forEach(p=>{p.log=[`你在${PL[S.t[p.i].k].n}里醒过来。手机有信号，可是地图加载不出来。`]});
  return S;
}
const FRESH=()=>({ml:0,mt:[],th:'',moon:15,bp:[],fk:{},fu:[],gone:[],hev:[],bgs:[],bn:0});
const place=(S,at)=>(k,ok)=>{const c=mix([...S.t.keys()].filter(i=>!S.t[i]&&ok(i)));const i=c.length?c[0]:S.t.findIndex(x=>!x);if(i>=0)S.t[i]={k,l:PL[k].l,z:[],g:{},s:0};return i};
/* the rest of the city around what already stands. homes: how many homes do not count */
function fill(S,at,put,homes,th){
  const off=i=>at.every(a=>far(i,a)>2);for(const k of['army','lab','mall','hospital','police'])if(!S.t.some(x=>x&&x.k===k))put(k,off);
  const used={};S.t.forEach(x=>x&&(used[x.k]=(used[x.k]||0)+1));used.home=(used.home||0)-homes;
  if(th)for(const k in th.add)for(let j=0;j<th.add[k];j++)put(k,()=>true);
  for(const [k,n] of Object.entries(COUNT))for(let j=used[k]||0;j<n;j++)put(k,()=>true);
  S.t.forEach((x,i)=>{if(!x)S.t[i]={k:'road',l:1,z:[],g:{},s:0}});
  SV.forEach((s,i)=>{if(i in S.sv||S.gone.includes(i))return;const t=S.t.find(x=>x.k===s.at&&x.sv===undefined);if(t&&S.t.indexOf(t)!==S.base)t.sv=i});
}
/* after a big red moon only home is where it was */
function renew(S){
  const b=S.base,H=S.t[b],lost=S.t.map(t=>t.dog&&!t.dg?t.dog:'').filter(Boolean);S.t=S.t.map((t,i)=>i===b?t:null);
  const ks=Object.keys(TH).filter(k=>k!==S.th);S.th=pick(ks);const put=place(S,[b]);
  mix(['zoo','port','bunker','nest']).slice(0,Math.min(4,1+S.ml)).forEach(k=>put(k,i=>far(i,b)>3));put(b>=0&&H.k==='home'?'shop':'home',i=>far(i,b)>1);
  fill(S,[b],put,0,TH[S.th]);lost.forEach(k=>{const c=[...S.t.keys()].filter(i=>i!==b&&!S.t[i].dog&&S.t[i].k!=='road'&&far(i,b)<6);S.t[pick(c)].dog=k});
  mix([...S.t.keys()].filter(i=>far(i,b)>1&&S.p.every(p=>p.i!==i))).slice(0,20+S.ml*2).forEach(i=>{S.t[i].z.push(newZ(S));if(PL[S.t[i].k].r>.42)S.t[i].z.push(newZ(S))});
  S.t.forEach((t,i)=>{if(ring(i,b)<=1)t.s=3});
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
const home=(S,w)=>S.base!=null&&!!S.p[w]&&S.p[w].i===S.base;
const st=S=>S.st;
const wearBig=S=>S.lv>=2;
const maxHp=S=>HP+(comfort(S)>=20?1:0)+(comfort(S)>=35?1:0);
const maxAp=S=>AP+(comfort(S)>=6?1:0)+(comfort(S)>=16?1:0);
/* power goes to whatever was built first */
function power(S){
  if(S.base==null)return {g:0,u:0,on:[]};
  let g=(big(S,'dark')?0:num(S,'solar')*2+(S.oil?3:0))+num(S,'batt')*3;const all=g,on=[];let u=0;
  for(const k of S.done){const e=BU[k].e||0;if(!e)continue;u+=e;if(g>=e){g-=e;on.push(k)}}
  return {g:all,u,on};
}
function comfort(S){
  if(S.base==null)return 0;const on=power(S).on;
  return S.done.reduce((a,k)=>a+(BU[k].cf&&(!BU[k].e||on.includes(k))&&!(S.bad||[]).includes(k)?BU[k].cf:0),0)+S.dogs.length*2+Object.keys(S.sv).length+(has(S,'cozy')?10:0);
}
const wall=S=>num(S,'wall')?BU.wall.d4[num(S,'wall')-1]:0;
const arm=(S,w)=>{const p=S.p[w],a=p.wp[p.cur];return a&&a.d>0?a:{k:'fist',d:0,l:0}};
const melee=W=>!W.far&&W.a!=='ammo'&&W.a!=='arrow';
function pw(S,w,a=arm(S,w)){const W=WP[a.k],m=a.m,D=dogOf(S,w);return Math.round((W.p+(a.l||0)*(W.p>5?2:1))*(1+.22*(a.q||0)))+(m==='barb'||m==='scope'?2:0)+(melee(W)?(S.p[w].r==='fire'?1:0)+(has(S,'duel')?3:0):0)+(W.a==='ammo'&&has(S,'heavy')?4:0)+(af(a,'pup')&&D?dl(D):0)+(af(a,'moon')?(S.ml||0):0)+(mu(S,'soft')?2:0)}
function guard(S){
  if(S.base==null)return 0;const on=power(S).on,ok=k=>!(S.bad||[]).includes(k);
  let d=wall(S)*(ok('wall')?1:.5)+num(S,'spike')*4*(ok('spike')?1:0)+(num(S,'tower')&&ok('tower')?5:0)+on.filter(k=>k==='turret'&&ok(k)).length*(12+(has(S,'ai')?8:0))+(has(S,'fort')?14:0)+(on.includes('efence')&&ok('efence')?10:0)+(S.prep||0)+(S.t[S.base].k==='police'?5:0);
  for(const i in S.sv)if(S.sv[i]==='guard')d+=SV[i].j==='guard'?5:3;
  [0,1].forEach(w=>{if(home(S,w)&&!S.p[w].down)d+=pw(S,w)});
  S.dogs.forEach(g=>{if(g.o==='b'||home(S,g.o))d+=dl(g)});
  return Math.round(d);
}
const horde=S=>Math.round((5+S.rn*4+S.day*.4+(S.ml||0)*9+(S.ml||0)**2*2.8+(S.rn%4===3?9:0))*(has(S,'maze')?.8:1)*(has(S,'venom')?.8:1)*(S.trick?.75:1));
/* the big red moon asks for half as much again */
const moonP=S=>Math.round(horde(S)*(1.35+Math.min(.2,(S.ml||0)*.05))+5);
const steps=S=>w=>MOVE[S.p[w].ride].s;
function cost(S,c){const m=S.st;const lack=Object.entries(c).filter(([k,n])=>(m[k]||0)<n);return lack.length?'还差'+lack.map(([k,n])=>nm(k)+(n-(m[k]||0))).join('、'):''}
function pay(S,c){for(const k in c)add(S.st,k,-c[k])}
/* put things in the bag; what does not fit stays on the ground */
function gain(S,w,g){
  const p=S.p[w],t=S.t[p.i],left={},in_={},ws=[];
  for(const k in g){
    if(k[0]==='w'&&k[1]===':'){const q=k.slice(2);{const a=q==='rnd'?findw(S,0,.06):mkw(q,luck(S));crate(S,w,a);ws.push(tag(a))}continue}
    if(k[0]==='a'&&k[1]===':'){const q=k.slice(2);if(!p.ar||AR[q].a>AR[p.ar].a){p.ar=q;add(in_,k,1)}else{add(home(S,w)?S.st:p.bag,'cloth',2);add(in_,'cloth',2)}continue}
    for(let j=0;j<g[k];j++){const it=k==='seed'?'s:'+pick(Object.keys(CR)):k;if(home(S,w)){add(S.st,it,1);add(in_,it,1)}else if(load(p)<cap(p)){add(p.bag,it,1);add(in_,it,1)}else{add(t.g,it,1);add(left,it,1)}}
  }
  return (Object.keys(in_).length||ws.length?'得到'+[...ws,list(in_)].filter(Boolean).join('、'):'')+(Object.keys(left).length?`${Object.keys(in_).length||ws.length?'。':''}包满了，${list(left)}放在地上`:'');
}
/* coming home: keep a bite, a bandage and what you fight with; the rest goes on the shelf */
function unload(S,p){
  const g={};let bite=2;for(const k of ['can','snack',...Object.keys(p.bag).filter(k=>k!=='can'&&k!=='snack')]){let n=p.bag[k]||0;if(!n)continue;const I=IT[k];let keep=!I||I.m||CR[k]||I.meal||['egg','mush','wine'].includes(k)?0:I.f?Math.min(bite,n):I.h?2:k==='serum'||k==='anti'||k==='stim'?1:n;if(I&&I.f)bite-=keep;n-=keep;if(n>0){g[k]=n;add(S.st,k,n);add(p.bag,k,-n)}}
  return g;
}
const worth=k=>k==='pep'||k==='mush'?1:k==='herb'?2:CR[k]&&IT[k]?IT[k].f||0:k==='egg'?1:IT[k]&&IT[k].meal?IT[k].f:0;
const goods=S=>Object.keys(S.st).reduce((a,k)=>a+worth(k)*S.st[k],0);
function hurt(S,w,n){
  const p=S.p[w];if(p.down)return;p.hp=Math.max(0,p.hp-n);
  if(!p.hp){p.down=has(S,'surg')?3:2;p.ev=null;p.cb=null;note(S,w,'你倒下了。');const o=other(S,w);note(S,1-w,`对讲机里一阵杂音。${p.n}倒下了，在${way(o.i,p.i)}，${about(far(o.i,p.i))}。${has(S,'surg')?'三':'两'}晚之内要赶到。`)}
}
const heal=(S,w,n)=>{S.p[w].hp=Math.min(maxHp(S),S.p[w].hp+n)};
function bitten(S,w,z,half,quiet){
  const p=S.p[w];let n=0,bad=0;if(big(S,'still'))return 0;half*=(mu(S,'rage')?1.15:1)*(has(S,'parry')?.7:1);
  for(const [k] of z){const B=ZB[k];if(k==='deaf'&&quiet)continue;if(!hit(B.b*half))continue;if(p.ar&&k!=='spit'&&hit(AR[p.ar].a))continue;n+=B.d;if(!p.inf&&S.day>2&&hit(mu(S,'venom')?.15:.1))bad=1}
  if(n)hurt(S,w,n);
  if(bad&&!p.down){p.inf=p.r==='nurse'?6:4;note(S,w,`被咬破了皮，伤口发黑。${p.inf-1} 天之内要找到血清：医院、药店、研究所，搜一次就有。`)}
  return n;
}
/* a noise at i: whoever is within n streets takes a step towards it */
function noise(S,i,n){
  if(big(S,'still'))return 0;if(S.wx==='rain')n--;if(n<1)return 0;let c=0;const mv=[];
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
    if(t.z.length&&p.i!==S.base&&p.ride===2&&has(S,'armor')){t.z.sort((a,b)=>a[1]-b[1]);const z=t.z.shift();p.k++;m=`油门踩到底，撞飞了一只${ZB[z[0]].n}。`}
    else if(t.z.length&&p.i!==S.base){const n=bitten(S,w,t.z,p.ride?.4:.7,true);m=n?`跑的时候被抓了一下，生命 -${n}。`:'从它们中间溜了过去。';if(p.down)return yes(m+'没跑掉。')}
    p.i=id(x,y);look(S,w);const q=S.t[p.i];
    if(q.mk&&q.mk.w!==w&&!q.mk.r){q.mk.r=1;m+=`墙上有${other(S,w).n}留的记号。`}
    if(home(S,w)){const g=unload(S,p);m+=Object.keys(g).length?`到家了。放下${list(g)}。`:'到家了。'}
    const was=S.met;meet(S);if(big(S,'rescue')&&S.big.at===p.i&&!S.big.got)m+=rescue(S,w);
    return yes(m,{met:!was&&S.met});
  },
  search(S,w){
    const p=S.p[w],t=S.t[p.i],P=PL[t.k];if(p.i===S.base)return no('这是家，不用搜');if(t.z.length)return no('先把它们解决了');
    const e=tired(S,w);
    /* nothing left in the drawers: take the building apart */
    if(t.l<1&&!(p.inf&&['hospital','pharm','lab'].includes(t.k))){if(t.k==='road')return no('这条街搬空了');if(e)return no(e);p.ap--;const g={wood:2};add(g,pick(['scrap','scrap','brick','cloth']),2);if(hit(.3))add(g,pick(['part','elec','chem']),1);const m=`拆了些门板和架子。${gain(S,w,g)}。`;return yes(m)}
    if(e)return no(e);p.ap--;if(big(S,'drop')&&S.big.at===p.i&&!S.big.got){S.big.got=1;const m=`空投箱打开了！${gain(S,w,{ammo:10,serum:1,can:4,core:1})}，还有一把${crate(S,w,findw(S,2))}`;const x=hit(.5)?'。箱底压着'+print_(S):'';both(S,`${p.n}：${m}${x}。`);return yes(m+x+'。',{prize:1})}
    t.l=Math.max(0,t.l-1);
    if(t.dog&&!t.dg){t.dg=1;S.dogs.push({k:t.dog,n:t.dog==='g'?'金毛':'二哈',o:w,xp:0,nw:1});const x=t.dog==='g'?'一只金毛从柜台底下钻出来，把整个脑袋塞进你手里。TA 跟定你了。':'一只二哈叼着一只不知道谁的鞋，跟了你三条街，假装是顺路。';note(S,w,x);return yes(x,{dog:S.dogs.length-1})}
    const D=dogOf(S,w),g={},n=3+(D&&D.k==='g'?1:0)+(big(S,'bomb')&&S.big.z.includes(p.i)?3:0),th=S.th&&t.k!=='road'?TH[S.th].loot:{},pool=Object.entries(P.loot).concat(Object.entries(th)),tot=pool.reduce((a,x)=>a+x[1],0);
    for(let j=0;j<n;j++){let r=R()*tot;for(const [k,v] of pool){r-=v;if(r<0){if(k[1]===':'&&g[k])add(g,'scrap',1);else add(g,k,k==='ammo'?3:['wood','scrap','brick','cloth'].includes(k)?2:1);break}}}
    if(p.r==='fix')add(g,hit(.5)?'part':'scrap',1);
    if(p.inf&&['hospital','pharm','lab'].includes(t.k)&&!(p.bag.serum>0))add(g,'serum',1);
    let m=gain(S,w,g);
    if(hit(P.r*(D?.5:1)*.8)){const z=[newZ(S)];if(P.r>.4&&hit(.5))z.push(newZ(S));t.z.push(...z);m+=`。${z.map(x=>ZB[x[0]].n).join('、')}从里屋出来了`}
    const S2=t.sv!==undefined&&!(t.sv in S.sv)&&!t.met;if(S2){t.met=1;m+=`。里头有人：${SV[t.sv].n}`}
    else if(hit(.46)&&!t.z.length)p.ev=draw(S,w);
    note(S,w,`${P.n}：${m}。`);return yes(m+'。',{ev:p.ev!=null,sv:S2?t.sv:undefined});
  },
  choose(S,w,c){
    const p=S.p[w],E=EV[p.ev];if(p.ev==null||!E||!E.c[c])return no('');const [,a,x,b,y]=E.c[c],t=S.t[p.i],who=p.ea;
    if(a.lose&&Object.entries(a.lose).some(([k,n])=>(p.bag[k]||0)<n))return no('你没有'+list(a.lose));
    p.ev=null;const won=a.p===undefined||hit(a.p),e=won?a:b||{};let m=fillT(S,w,(won||a.p===undefined?x:y)||x),xt=[];const o=other(S,w);p.ea=null;
    if(e.lose)for(const k in e.lose)add(p.bag,k,-e.lose[k]);
    if(e.food)p.food=Math.min(FULL,p.food+e.food);if(e.hp>0)heal(S,w,e.hp);if(e.ap)p.ap+=e.ap;
    if(e.oh&&!o.down)heal(S,1-w,e.oh);if(e.of)o.food=Math.min(FULL,o.food+e.of);if(e.oa)o.ap+=e.oa;
    if(e.nx)S.fu.push({d:S.day+e.nx[0],k:e.nx[1],w});if(e.tr)for(const i in S.sv)trust(S,i,e.tr);
    if(e.wq)xt.push('得到'+crate(S,w,findw(S,e.wq)));if(e.bp)xt.push(print_(S));
    if(e.folk)xt.push(settle(S,w));if(e.fb&&who!=null)xt.push(comeback(S,who));if(e.raid){S.fu.push({d:S.day+2,k:'raid',w});xt.push('两天之内他们会来')}
    const g=e.g?gain(S,w,e.g):'';if(e.z)e.z.forEach(k=>t.z.push(Zs(k,S)));if(e.noise)noise(S,p.i,e.noise);
    if(e.see)S.t.forEach((q,i)=>{if(ring(i,p.i)<=e.see)q.s|=S.met?3:1<<w});
    const f=[e.food?`饱腹 +${e.food}`:'',e.hp?`生命 ${e.hp>0?'+':''}${e.hp}`:'',g,...xt,e.z?e.z.map(k=>ZB[k].n).join('、')+'来了':''].filter(Boolean).join('，');
    if(e.hp<0)hurt(S,w,-e.hp);note(S,w,m);return yes(m,{fx:f,t:fillT(S,w,E.t)});
  },
  arm(S,w,i){const p=S.p[w];if(!p.wp[i])return no('');p.cur=i;return yes('')},
  /* swing or shoot; d: the next street over, only for what shoots */
  hit(S,w,d){
    const p=S.p[w],a=arm(S,w),W=WP[a.k],at=d&&d!=='-'?(D4[d]&&inn(X(p.i)+D4[d][0],Y(p.i)+D4[d][1])?id(X(p.i)+D4[d][0],Y(p.i)+D4[d][1]):-1):p.i;
    if(at<0)return no('');const t=S.t[at],away=at!==p.i;if(!t.z.length)return no('那儿没有丧尸');if(away&&!W.far)return no(W.n+'够不着');
    if(away&&S.wx==='fog')return no('雾太大，看不见');const e=tired(S,w);if(e)return no(e);
    const use=W.n2||1;if(W.a&&(p.bag[W.a]||0)<use)return no(`没有${nm(W.a)}了`);
    if(!(af(a,'combo')&&hit(.3)))p.ap--;if(W.a)add(p.bag,W.a,-use);if(a.d&&!(af(a,'hard')&&hit(.5)))a.d--;
    const o=other(S,w),pal=same(S)&&!o.down,D=dogOf(S,w);
    const cr=af(a,'crit')&&hit(.25);let P=(pw(S,w,a)+(pal&&!away?2+(has(S,'comb')?4:0):0))*(cr?2:1)*(a.k==='flame'&&mu(S,'burn')?2:1)+(D&&D.k==='h'&&!away?1+(dl(D)>2?1:0):0);
    const n=strike(S,w,t,P,W.all,!W.far&&!W.all&&!away);
    if(n>1&&af(a,'leech'))heal(S,w,1);
    let m=`${cr?'暴击！':''}${tag(a)}${away?'隔着一条街':''}${n?`解决了 ${n} 只`:'没打死'}。`;p.k+=n;m+=spoils(S,w,n,a);
    if(W.a==='arrow'&&hit(.6))add(p.bag,'arrow',1);
    const ns=Math.max(0,(W.noise||0)-(a.m==='sil'?2:0)-(af(a,'calm')?1:0)-(W.a==='ammo'&&has(S,'quiet')?1:0));
    if(!away&&t.z.length){const h=W.stun?.15:(W.lead?.5:1)*(a.m==='volt'?.5:1)*(af(a,'ice')?.5:1)*(pal?has(S,'comb')?.4:.6:1);const b=bitten(S,w,t.z,h,ns<1);m+=b?`还剩 ${t.z.length} 只，被咬了，生命 -${b}。`:`还剩 ${t.z.length} 只，没咬着你。`}
    if(ns){const c=noise(S,p.i,ns);if(c)m+=`枪声引来了 ${c} 只。`.replace('枪声',W.a==='ammo'?'枪声':'动静')}
    if(a.d===0&&a.k!=='fist'){m+=`${tag(a)}坏了。`;p.wp=p.wp.filter(x=>x!==a);p.cur=0}
    note(S,w,m);return yes(m,{bam:n});
  },
  throw(S,w,k,d){
    const p=S.p[w],I=IT[k];if(!I||!p.bag[k])return no('没有这个');const at=d&&D4[d]&&inn(X(p.i)+D4[d][0],Y(p.i)+D4[d][1])?id(X(p.i)+D4[d][0],Y(p.i)+D4[d][1]):p.i;
    if(k==='bait'){if(at===p.i)return no('要扔到隔壁街');add(p.bag,k,-1);const t=S.t[p.i],z=at===S.base?[]:t.z.splice(0);z.forEach(x=>S.t[at].z.push(x));const c=at===S.base?0:noise(S,at,3);note(S,w,'闹钟在隔壁街响了。');return yes(`闹钟响了，${z.length+c} 只丧尸跑去听歌。`)}
    if(!I.p)return no('');const t=S.t[at];if(!t.z.length)return no('那儿没有丧尸');const e=tired(S,w);if(e)return no(e);p.ap--;add(p.bag,k,-1);
    const n=strike(S,w,t,I.p*(k==='molo'&&mu(S,'burn')?2:1),1,0);p.k+=n;const c=noise(S,at,I.noise);let m=`${I.n}解决了 ${n} 只${c?`，引来 ${c} 只`:''}。`+spoils(S,w,n);note(S,w,m);return yes(m,{bam:n});
  },
  eat(S,w,k,f){
    const p=S.p[w],I=IT[k],from=f&&home(S,w)?S.st:p.bag;if(!I||!from[k])return no('没有这个');
    if(I.f){if(p.food>=FULL&&!I.meal)return no('吃不下了');if(I.meal&&p.ate)return no('今天吃过好的了，留到明天');add(from,k,-1);p.food=Math.min(FULL,p.food+I.f);if(I.h)heal(S,w,I.h);if(I.ap)p.ap+=I.ap;if(I.meal)p.ate=1;return yes(`吃了${I.n}。${I.ap?`体力 +${I.ap}。`:''}${I.h?`生命 +${I.h}。`:''}`)}
    if(I.h){if(p.hp>=maxHp(S))return no('生命是满的');add(from,k,-1);const n=I.h+(p.r==='nurse'?1:0)+(home(S,w)&&S.t[S.base].k==='hospital'?I.h:0);heal(S,w,n);return yes(`用了${I.n}，生命 +${n}。`)}
    if(k==='anti'){if(!p.inf)return no('你没感染');add(from,k,-1);p.inf+=3;return yes('烧退了一点，多撑 3 天。')}
    if(k==='serum'){if(!p.inf)return no('你没感染，留着');add(from,k,-1);p.inf=0;note(S,w,'血清打进去了，伤口慢慢变回肉色。');return yes('血清打进去了。没事了。')}
    if(k==='stim'){if(p.sm===S.day)return no('一天一支，心脏受不了');add(from,k,-1);p.sm=S.day;p.ap+=2;return yes('心跳得像打鼓。体力 +2。')}
    return no('');
  },
  rest(S,w){const p=S.p[w];if(p.hp>=maxHp(S))return no('生命是满的');if(S.t[p.i].z.length&&!home(S,w))return no('旁边有丧尸，睡得着吗');const e=tired(S,w);if(e)return no(e);p.ap--;const n=1+(home(S,w)?1:0)+(home(S,w)&&S.t[S.base].k==='hospital'?1:0);heal(S,w,n);return yes(`歇了一会儿，生命 +${n}。`)},
  mark(S,w,m){const t=S.t[S.p[w].i];t.mk={w,m:String(m).slice(0,2),d:S.day};return yes('记号画在墙上了，TA 路过就能看见。')},
  flare(S,w){
    const p=S.p[w],o=other(S,w);if(!p.bag.flare)return no('没有信号弹');add(p.bag,'flare',-1);noise(S,p.i,2);
    note(S,1-w,`${way(o.i,p.i)}的天上升起一颗红色信号弹，${about(far(o.i,p.i))}。`);note(S,w,'信号弹升上去了，整条街都是红的。');return yes('信号弹升上去了。TA 要是抬头，就知道你在哪边。');
  },
  sniff(S,w){const p=S.p[w],d=dogOf(S,w);if(!d)return no('');if(p.sn)return no('今天闻过了');p.sn=1;d.xp++;const o=other(S,w);const x=S.met?`${d.n}冲${way(p.i,o.i)}叫了两声，TA 在那边。`:`${d.n}闻了闻你包里的照片，朝${way(p.i,o.i)}走了几步，回头看你。${about(far(o.i,p.i))}。`;note(S,w,x);return yes(x)},
  pat(S,w,i){const d=S.dogs[i],p=S.p[w];if(!d)return no('');if(d.o==='x')return no(`${d.n}探险去了，明早回来`);if(p.pat.includes(i))return yes('',{pat:i});p.pat.push(i);const a=dl(d);d.xp++;const b=dl(d);if(b>a)note(S,w,`${d.n}${LK[b-1]}。`);return yes(b>a?`${d.n}${LK[b-1]}！`:pick([`${d.n}把下巴搁在你膝盖上。`,`${d.n}翻了个身，露出肚皮。`,`${d.n}舔了你一脸。`,`${d.n}摇得整个屁股都在动。`]),{pat:i})},
  dogname(S,w,i,n){const d=S.dogs[i];if(!d)return no('');d.n=String(n||'').replace(/[<>&"'`]/g,'').slice(0,6)||d.n;d.nw=0;return yes(`它叫${d.n}了。`)},
  dogto(S,w,i){const d=S.dogs[i];if(!d||!S.met)return no('');if(d.o==='x')return no(`${d.n}探险去了，明早回来`);const at=d.o==='b'?S.base:S.p[d.o].i;if(S.p[w].i!==at)return no('要跟它在一个地方');if(d.o===w){if(!home(S,w))return no('回家才能放下它');d.o='b';return yes(`${d.n}留下看家。`)}S.dogs.forEach(q=>{if(q.o===w)q.o=d.o==='b'?'b':d.o});d.o=w;return yes(`${d.n}跟你走。`)},
  /* hand something over, or put it down for the other to find */
  give(S,w,k,n){const p=S.p[w],o=other(S,w);n=Math.min(+n||1,p.bag[k]||0);if(!n)return no('');if(!same(S))return no('要站在一起才能给');if(load(o)+n>cap(o))return no(`${o.n}的包满了`);add(p.bag,k,-n);add(o.bag,k,n);note(S,1-w,`${p.n}给了你${nm(k)}${n>1?'×'+n:''}。`);return yes(`给了${o.n}${nm(k)}${n>1?'×'+n:''}。`)},
  drop(S,w,k,n){const p=S.p[w];n=Math.min(+n||1,p.bag[k]||0);if(!n)return no('');add(p.bag,k,-n);add(home(S,w)?S.st:S.t[p.i].g,k,n);return yes(home(S,w)?'放进仓库了。':'放在地上了，回头还能捡。')},
  dropw(S,w,i){const p=S.p[w],a=p.wp[i];if(!a||!p.wp.length)return no('');p.wp.splice(i,1);p.cur=0;if(home(S,w))S.rack.push(a);else (S.t[p.i].w=S.t[p.i].w||[]).push(a);return yes(home(S,w)?`${tag(a)}挂墙上了。`:`放下了${tag(a)}。`)},
  rack(S,w,i){const p=S.p[w];if(!home(S,w)||!S.rack[i])return no('');if(p.wp.length>=4)return no('最多带 4 件武器');p.wp.push(S.rack.splice(i,1)[0]);p.cur=p.wp.length-1;return yes('拿上了。')},
  pick(S,w){const p=S.p[w],t=S.t[p.i];if(t.z.length)return no('先把它们解决了');const g=t.g,W=t.w||[];if(!Object.keys(g).length&&!W.length)return no('');const got=[];while(W.length&&p.wp.length<4){const a=W.shift();p.wp.push(a);got.push(tag(a))}if(!W.length)delete t.w;t.g={};const m=gain(S,w,g);if(!m&&!got.length)return no('最多带 4 件武器，先放下一件');return yes([got.length?'捡起'+got.join('、'):'',m].filter(Boolean).join('，')+'。')},
  take(S,w,k,n){const p=S.p[w];if(!home(S,w))return no('回家才能拿');n=Math.min(+n||1,S.st[k]||0,cap(p)-load(p));if(n<1)return no(S.st[k]?'包满了':'没有了');add(S.st,k,-n);add(p.bag,k,n);return yes(`带上${nm(k)}${n>1?'×'+n:''}。`)},
  aid(S,w){const p=S.p[w],o=other(S,w);if(!o.down)return no('');if(!same(S))return no(`${o.n}在${way(p.i,o.i)}，${about(far(p.i,o.i))}`);if(S.t[p.i].z.length&&!home(S,w))return no('先把旁边的丧尸清掉');const e=tired(S,w);if(e)return no(e);const src=p.bag.serum?p.bag:home(S,w)&&S.st.serum?S.st:null;
    if(o.inf<0){if(!src)return no('TA 感染太深了，要血清');add(src,'serum',-1);o.inf=0}
    p.ap--;o.down=0;const b=p.bag.band>0;if(b)add(p.bag,'band',-1);o.hp=b?4:2;note(S,1-w,`睁开眼，是${p.n}。「我说了我会来。」`);note(S,w,`你把${o.n}拉了起来。`);return yes(`${o.n}睁开眼睛了。`,{hug:1})},
  /* ---- home ---- */
  claim(S,w){
    const p=S.p[w],t=S.t[p.i];if(!S.met)return no('先找到对方');if(S.base!=null)return no('已经有家了');if(!PL[t.k].base)return no('这儿住不了人');if(!same(S))return no('两个人都到了才能占');if(t.z.length)return no('先把它们清干净');
    const e=tired(S,w);if(e)return no(e);p.ap--;S.base=p.i;S.st={wood:4,cloth:2,scrap:2};S.rack=[];S.beds=[];S.plots=[];S.done=['bed'];S.bad=[];S.lv=0;S.prep=0;S.raid=S.day+6;t.l=0;S.bday=S.day;S.bn=S.day+3;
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
  learn(S,w,k){const T=TE[k];if(!T||has(S,k))return no('');if(!home(S,w))return no('回家才能研究');const q=whyTe(S,w,k);if(q)return no(q);pay(S,{note:tc(S,w,k)});S.te.push(k);both(S,`学会了「${T.n}」。`);return yes(`学会了「${T.n}」。${T.x}。`,{te:k})},
  study(S,w){if(!home(S,w))return no('回家才能研究');const e=tired(S,w);if(e)return no(e);S.p[w].ap--;const n=2+(S.p[w].r==='read'?1:0)+(num(S,'desk')?1:0);add(S.st,'note',n);return yes(`记了 ${n} 页笔记。`)},
  make(S,w,k){
    if(!home(S,w))return no('要在家里');const W=WP[k],G=GEAR[k],Q=AR[k];const x=W||G||Q;if(!x||!x.c)return no('');if(!num(S,'bench')&&!['band','flare','bait'].includes(k))return no('要先有工作台');if(x.t&&!has(S,x.t))return no(`先学会「${TE[x.t].n}」`);const e=cost(S,x.c);if(e)return no(e);
    const p=S.p[w];pay(S,x.c);let nq='';if(W){const a=mkw(k,luck(S,.05));if(a.q)nq=QN[a.q];if(p.wp.length<4){p.wp.push(a);p.cur=p.wp.length-1}else S.rack.push(a)}else if(G)add(S.st,k,G.y);else p.ar=k;return yes(`${nq?`手气真好！做出了一把${nq}`:'做好了'}${x.n||IT[k].n}${G&&G.y>1?'×'+G.y:''}。`)
  },
  sharp(S,w){const p=S.p[w],a=p.wp[p.cur];if(!home(S,w)||!a)return no('');if(!num(S,'bench'))return no('要先有工作台');if(a.l>2)return no('到顶了');const c={scrap:2+a.l*2,part:1+a.l},e=cost(S,c);if(e)return no(e);pay(S,c);a.l++;a.d=dmax(a);return yes(`${tag(a)}升到 ${a.l+1} 级，跟新的一样。`)},
  oilup(S,w){const p=S.p[w],a=p.wp[p.cur];if(!home(S,w)||!a)return no('');if(!num(S,'bench'))return no('要先有工作台');const e=cost(S,{scrap:1});if(e)return no(e);if(a.d>=dmax(a))return no('还是好的');pay(S,{scrap:1});a.d=dmax(a);return yes(`${tag(a)}修好了。`)},
  /* pure luck, and a little better each time it fails */
  temper(S,w){const p=S.p[w],a=p.wp[p.cur];if(!home(S,w)||!a)return no('');if(!num(S,'bench'))return no('要先有工作台');const q=a.q||0;if(q>2)return no('已经是传说了');const e=cost(S,temperC(q));if(e)return no(e);pay(S,temperC(q));if(!hit(temperP(a))){a.t=(a.t||0)+1;return yes(`炉子噗地灭了，没成。下回成的机会大一点。`,{temper:0})}a.q=q+1;a.t=0;const n=a.q>2?2:1;a.f=(a.f||[]).filter(f=>fit(a.k).includes(f));while(a.f.length<n)a.f.push(pick(fit(a.k).filter(f=>!a.f.includes(f))));a.d=dmax(a);const x=`${S.p[w].n}淬出了一把${tag(a)}！`;note(S,1-w,x);return yes(`成了！${tag(a)}，${a.f.map(f=>AF[f].n).join('、')}。`,{temper:1})},
  retag(S,w){const p=S.p[w],a=p.wp[p.cur];if(!home(S,w)||!a)return no('');if(!num(S,'bench'))return no('要先有工作台');if(!a.q)return no('普通货没有词条，先淬炼');const e=cost(S,{core:1});if(e)return no(e);pay(S,{core:1});const o=(a.f||[]).slice(),c=mix(fit(a.k).filter(f=>!o.includes(f)));a.f=c.slice(0,o.length||1);return yes(`词条换成了${a.f.map(f=>AF[f].n).join('、')}。`)},
  mod(S,w,m){const p=S.p[w],a=p.wp[p.cur],M=MOD[m];if(!home(S,w)||!a||!M)return no('');if(!num(S,'bench'))return no('要先有工作台');const W=WP[a.k];if(M.for==='近战'?W.a&&W.a!=='fuel'||W.far||W.all:M.for==='枪'?W.a!=='ammo':!W.far)return no(`${M.n}只能装在${M.for}武器上`);if(!has(S,M.t))return no(`先学会「${TE[M.t].n}」`);if(a.m===m)return no('装过了');const e=cost(S,M.c);if(e)return no(e);pay(S,M.c);a.m=m;return yes(`${W.n}装上了${M.n}。`)},
  pack(S,w){const p=S.p[w],P=PACK[p.pack+1];if(!home(S,w)||!P)return no('');const e=cost(S,P.c);if(e)return no(e);pay(S,P.c);p.pack++;return yes(`换上了${P.n}，能装 ${cap(p)} 件。`)},
  ride(S,w,i){const p=S.p[w],M=MOVE[i];if(!home(S,w)||!M||i<=p.ride)return no('');if(!has(S,M.t))return no(`先学会「${TE[M.t].n}」`);const e=cost(S,M.c)||tired(S,w);if(e)return no(e);pay(S,M.c);p.ap--;p.ride=+i;return yes(`${M.n}能动了！1 体力走 ${M.s} 条街。`)},
  cook(S,w,k){if(!home(S,w)||!COOK[k])return no('');if(!num(S,'stove'))return no('要先有灶台');const e=cost(S,COOK[k]);if(e)return no(e);pay(S,COOK[k]);add(S.st,k,1);if(k==='hot')add(S.st,k,1);return yes(k==='hot'?'火锅好了，两个人的份。':`${IT[k].n}出锅了。`)},
  /* ---- the field ---- */
  sow(S,w,i,k){if(!home(S,w)||!CR[k])return no('');const q=S.plots[i];if(q===undefined||q&&q.k)return no('');if(!S.st['s:'+k])return no('没有种子');add(S.st,'s:'+k,-1);S.plots[i]={k,a:0,w:0,c:0,...(q&&q.g?{g:1}:{})};return yes(`种下了${CR[k].n}。`)},
  tend(S,w){if(!home(S,w))return no('');const l=S.plots.filter(q=>q&&q.k&&q.a<days(S,q));if(!l.length)return no('没有要照顾的地');if(l.every(q=>q.h))return no('今天照顾过了');const e=tired(S,w);if(e)return no(e);S.p[w].ap--;l.forEach(q=>{q.w=1;q.h=1;q.c++});return yes('浇了水，拔了草。它们好像站直了一点。')},
  reap(S,w){
    if(!home(S,w))return no('');const g={};let big=0,n=0;S.plots.forEach((q,i)=>{if(!q||!q.k||q.a<days(S,q))return;const C=CR[q.k];n++;let y=C.y+(has(S,'compost')?1:0)+(has(S,'giant')?3:0)+(S.t[S.base].k==='farm'?1:0)+(S.p[w].r==='grow'?1:0);if(has(S,'auto')||q.c>=C.d-1){y+=2;big++}add(g,C.to||q.k,y);add(g,'s:'+q.k,hit(.35)?2:1);S.plots[i]=q.g?{g:1}:null});
    if(!n)return no('还没熟');for(const k in g)add(S.st,k,g[k]);S.crop=(S.crop||0)+n;const x=`收了${list(g)}。${big?`有 ${big} 块天天有人照顾，大丰收！`:''}`;note(S,1-w,`${S.p[w].n}收了地：${list(g)}。`);note(S,w,x);return yes(x,{reap:1});
  },
  /* ---- people ---- */
  /* k: what you want. They take the most plentiful crop first */
  trade(S,w,k,n){
    if(!home(S,w)||!S.car||S.car.d!==S.day)return no('车队今天不在');if(k==='w'||k==='bp'){const v=S.car[k+'v'];if(!v||k==='w'&&!S.car.w)return no('这个换完了');if(goods(S)<v)return no(`还差 ${v-goods(S)} 份收成`);const gone=spend(S,v);S.car[k+'v']=0;let x;if(k==='w'){x=crate(S,w,S.car.w);S.car.w=null}else x=print_(S);return yes(`用${list(gone)}换了${x}。`)}
    const C=CAR[k];if(!C)return no('');n=Math.min(+n||1,(S.car.q||{})[k]||0);if(n<1)return no('这个换完了');let v=C.v*n;if(goods(S)<v)return no(`还差 ${v-goods(S)} 份收成`);
    const gone=spend(S,v);
    S.car.q[k]-=n;const got=k==='ammo'?n:n;for(let j=0;j<got;j++)add(S.st,k==='seed'?'s:'+pick(Object.keys(CR)):k,1);return yes(`用${list(gone)}换了${nm(k)}${got>1?'×'+got:''}。`);
  },
  invite(S,w){const t=S.t[S.p[w].i],i=t.sv;if(i===undefined||i in S.sv)return no('');if(S.base==null)return no('你们还没有家。TA 说，等你们安顿好了再来接 TA');if(num(S,'bed')*1<=Object.keys(S.sv).length)return no('家里没有空床了，再打一张');if(t.z.length)return no('先把它们解决了');movein(S,i,5,.45);both(S,`${SV[i].n}搬进来了。`);return yes(`${SV[i].n}背起包：「走。」`,{join:i})},
  job(S,w,i,j){if(!(i in S.sv)||!JOB[j]||j==='cell'||S.sv[i]==='cell')return no('');S.sv[i]=j;return yes(`${SV[i].n}去${JOB[j].n}了。`)},
  prep(S,w,k){if(!home(S,w))return no('');if(k){const n={bomb:9,molo:5,mine:14,gas:7}[k]||0;const src=S.st[k]?S.st:S.p[w].bag;if(!n||!src[k])return no('没有这个');add(src,k,-1);S.prep+=n;return yes(`埋好了，防御 +${n}。`)}const e=tired(S,w);if(e)return no(e);if((S.bag3||0)>=5)return no('沙袋堆满了');S.p[w].ap--;S.bag3=(S.bag3||0)+1;S.prep+=3;return yes('沙袋堆好了，这次尸潮防御 +3。')},
  fun(S,w){if(!home(S,w)||!same(S))return no('两个人都在家才行');if(S.funD===S.day)return no('今天闹过了');if(other(S,w).down)return no('');S.funD=S.day;S.fn=(S.fn||0);const x=FUN[S.fn%FUN.length];S.fn++;heal(S,0,1);heal(S,1,1);S.p[0].ap++;S.p[1].ap++;both(S,x);for(const i in S.sv)trust(S,i,.1);return yes(x,{fun:1})},
  level(S,w){if(!home(S,w))return no('');const q=whyLv(S);if(q)return no(q);S.lv++;both(S,`升级了：${LV[S.lv].n}。${LV[S.lv].x}`);if(S.lv===4&&!S.won.includes('home'))S.won.push('home');S.p.forEach((p,x)=>heal(S,x,9));return yes('',{lv:S.lv,win:S.lv===4?'home':''})},
  cure(S,w){if(!home(S,w)||!num(S,'labb'))return no('');if(S.won.includes('vacc'))return no('');if(!power(S).on.includes('labb'))return no('实验台没通电');const c={heart:3,serum:2,chem:8},e=cost(S,c)||tired(S,w,2);if(e)return no(e);S.p[w].ap-=2;pay(S,c);S.won.push('vacc');S.p.forEach(p=>p.inf=0);S.safe=1;both(S,'疫苗成了。');return yes('',{win:'vacc'})},
  /* ---- up the stairs, floor by floor. Everything you have picked up is in your arms until you walk out ---- */
  climb(S,w,x){
    const p=S.p[w],t=S.t[p.i],top=FL[t.k];
    if(!p.cb){if(x)return no('');if(!top)return no('这儿没有楼可爬');if(p.i===S.base)return no('这是家');if(t.z.length)return no('先把它们解决了');if(t.cb)return no('这栋楼爬过了');const e=tired(S,w);if(e)return no(e);p.ap--;t.cb=1;p.cb={f:1,g:{},w:[]};haul(S,w);return yes('你推开楼梯间的门。一楼很安静，挑了点东西。',{cb:1})}
    const c=p.cb;
    if(x==='leave'){p.cb=null;const ws=c.w.map(a=>crate(S,w,a)),g=gain(S,w,c.g),m=`从${c.f}楼下来了，${[ws.length?'抱着'+ws.join('、'):'',g].filter(Boolean).join('，')||'两手空空'}。`;note(S,w,`${PL[t.k].n}：${m}`);return yes(m,{cb:2})}
    if(x!=='up')return no('');if(c.f>=top)return no('到顶了');
    c.f++;if(hit(bust(S,w))){const n=c.f>4?2:1,z=[newZ(S)];if(c.f>3)z.push(newZ(S));t.z.push(...z);p.cb=null;const m=`${c.f}楼的门后面站满了。你扔下东西就跑，生命 -${n}，${z.map(q=>ZB[q[0]].n).join('、')}追下来了。`;note(S,w,`${PL[t.k].n}：${m}`);hurt(S,w,n);return yes(m,{cb:3})}
    haul(S,w);let m=`${c.f}楼，${pick(['灯还亮着一盏。','地上有别人的脚印，朝下的。','窗帘在动，是风。','有股饭香，不知道哪来的。','门都没锁，像在等人。'])}`;
    if(c.f===top){m+='到顶了。天台上风很大，整座城都在脚底下。';S.t.forEach((q,i)=>{if(ring(i,p.i)<=2)q.s|=S.met?3:1<<w});c.top=1;if(top>3)c.w.push(findw(S,top>5?2:1));if(top>4)add(c.g,'core',1+(top>5?1:0))}
    return yes(m,{cb:1});
  },
  junk(S,w,i){const a=S.rack&&S.rack[i];if(!home(S,w)||!a)return no('');S.rack.splice(i,1);const g={scrap:2+(a.l||0)};if(a.q)g.core=a.q;for(const k in g)add(S.st,k,g[k]);return yes(`拆了${tag(a)}，得到${list(g)}。`)},
  /* ---- the people, up close ---- */
  talk(S,w,i,k){
    const p=S.p[w],f=S.fk[i];if(!home(S,w)||!f||!(i in S.sv))return no('');if((p.tk||0)>=(has(S,'psych')?2:1))return no('今天聊够了，明天再说');if(f.td===S.day)return no('今天跟 TA 聊过了');p.tk=(p.tk||0)+1;f.td=S.day;
    const V=SV[i],good=V.like===+k,up=(good?.8:.25)+(has(S,'psych')?.4:0);trust(S,i,up);
    const m=[good?`${V.n}话多了起来。`:pick([`${V.n}嗯了几声。`,`${V.n}笑了笑，没接话。`,`${V.n}看着别处，听完了。`])];
    if(f.t>=[4.5,6.5,8.5][f.y||0]){const j=f.y||0;f.y=j+1;m.push(V.say[j]);if(j===2){const g=[{core:2},{note:6},{serum:1},{part:4,elec:2}][i%4];for(const q in g)add(S.st,q,g[q]);m.push(`（仓库里多了${list(g)}，是 TA 攒的。）`);led(S,i,'交心了')}}
    else if(f.s&&!f.kn&&hit(has(S,'psych')?.6:.28)){f.c++;m.push(`聊到一半，TA 的眼睛往${{thief:'仓库',bite:'自己的袖子',spy:'大门',agit:'门外头'}[f.s]}那边瞟了一下。`)}
    if(f.t>=8.3&&f.s&&hit(.5)&&!f.kn&&f.s!=='bite'){f.s='';f.p=0;f.c=0;m.push(`TA 忽然说：「有件事我得告诉你们。本来想干的，不干了。」`);led(S,i,'自己坦白了')}
    return yes(m.join(''),{talk:i});
  },
  treat(S,w,i){const f=S.fk[i];if(!home(S,w)||!f||!(i in S.sv))return no('');if(!S.st.wine)return no('没有酒了');add(S.st,'wine',-1);trust(S,i,2);led(S,i,'一起喝过酒');return yes(`你跟${SV[i].n}一人一碗，喝到月亮都歪了。`,{talk:i})},
  /* sit up and see for yourself: quiet, and nobody is hurt if you were wrong */
  watch(S,w,i){const f=S.fk[i];if(!home(S,w)||!f||!(i in S.sv)||S.sv[i]==='cell')return no('');if(S.wt)return no('今晚已经有人盯着了');const e=tired(S,w);if(e)return no(e);S.p[w].ap--;S.wt={w,i:+i};return yes(`今晚你不睡踏实，盯着${SV[i].n}。`)},
  ask(S,w,i){
    const f=S.fk[i],V=SV[i];if(!home(S,w)||!f||!(i in S.sv)||S.case)return no('');if(f.kn)return no('TA 已经说过了');if(f.ad&&S.day-f.ad<4)return no('刚问过，过几天再说');const e=tired(S,w);if(e)return no(e);S.p[w].ap--;f.ad=S.day;
    if(f.s){if(hit(.25+f.c*.2+f.t*.03)){open_(S,i);return yes(`${V.n}沉默了很久，说了。`,{cs:1})}trust(S,i,-.5);return yes(`${V.n}：「你怀疑我？」TA 说得很稳，手一直在抠桌子边。`)}
    trust(S,i,-2.2);for(const j in S.sv)if(j!==String(i))trust(S,j,-.3);led(S,i,'被冤枉过');f.ok=S.day;return yes(`${ALIBI[i%ALIBI.length]}冤枉人了。`)
  },
  test(S,w,i){const f=S.fk[i];if(!home(S,w)||!f||!(i in S.sv))return no('');if(!has(S,'test'))return no('先学会「验血」');const e=cost(S,{chem:1});if(e)return no(e);pay(S,{chem:1});if(f.s==='bite'&&!f.kn){if(S.case)return no('先把眼前这件事商量完');open_(S,i);return yes(`试纸变黑了。${SV[i].n}低着头，把袖子卷了起来。`,{cs:1})}f.nb=1;return yes(`试纸没变色，${SV[i].n}没被咬。`)},
  /* what to do about it is for both of you to say */
  vote(S,w,o){
    const C=S.case;if(!C||!(C.i in S.sv)||!CASEO[o])return no('');const q=whyCase(S,o);if(q)return no(q);C.v[w]=o;const u=S.p[1-w];
    if(C.v[1-w]===o||u.down||u.slept){const m=verdict(S,o);return yes(m,{cs:2})}
    note(S,1-w,`${S.p[w].n}想：${CASEO[o].n}。等你点头。`);return yes(C.v[1-w]?`你俩想的不一样。${u.n}想${CASEO[C.v[1-w]].n}。`:`等${u.n}也点头。`);
  },
  dose(S,w,i){const f=S.fk[i];if(!home(S,w)||!f||f.s!=='bite'||!f.kn)return no('');const e=cost(S,{serum:1});if(e)return no(e);pay(S,{serum:1});cured(S,i);return yes(`${SV[i].n}睁开眼，问的第一句是：「饭还有吗？」`,{talk:i})},
  /* something is up in the house */
  fuss(S,w,c){
    const h=S.he;if(!h||!home(S,w))return no('');const E=HE[h.k],C=E&&E.c[c];if(!C)return no('');const [,a,x,b,y]=C,e0=a.g||{};
    const lack=Object.entries(e0).filter(([k,n])=>n<0&&(S.st[k]||0)<-n);if(lack.length)return no('还差'+lack.map(([k,n])=>nm(k)+(-n-(S.st[k]||0))).join('、'));if(a.f>0&&goods(S)<a.f)return no('家里没那么多吃的');
    S.he=null;const won=a.p===undefined||hit(a.p),e=won?a:b||{},m=who2(h,won?x:y||x);
    if(e.f>0)spend(S,e.f);if(e.f<0)add(S.st,'potato',-e.f);if(e.g)for(const k in e.g)add(S.st,k,e.g[k]);if(e.hp)heal(S,w,e.hp);
    if(e.all)for(const i in S.sv)trust(S,i,e.all);if(e.ta)trust(S,h.a,e.ta);if(e.tb&&h.b!=null)trust(S,h.b,e.tb);if(e.tr2)for(const i in S.sv)trust(S,i,.3);
    if(e.away){S.fk[h.a].bk=S.sv[h.a];delete S.sv[h.a];S.fu.push({d:S.day+3,k:'back',a:h.a,w:-1})}
    both(S,who2(h,E.t)+'　'+m);return yes(m,{fs:1});
  },
  /* the big thing at the door wants an answer */
  answer(S,w,c){
    const B=S.big;if(!B||!BG[B.k].c||!BG[B.k].c[c]||S.day>B.e||B.v!==undefined)return no('');if(!home(S,w))return no('回家才能说了算');
    if(B.k==='gang'&&+c===0&&goods(S)<1)return no('家里没有吃的能给');B.v=+c;const x=reply(S,w);both(S,x);return yes(x,{bg:1});
  },
  /* a dog that knows enough goes out on its own */
  dogout(S,w,i){const d=S.dogs[i];if(!d)return no('');if(d.o==='x')return no('它已经在外头了');if(dl(d)<5)return no('5 级的狗才认得全城的路');const at=d.o==='b'?S.base:S.p[d.o]?.i;if(S.p[w].i!==at)return no('要跟它在一个地方');d.f=d.o==='b'||home(S,w)?'b':d.o;d.o='x';d.bk=S.day+1;note(S,1-w,`${d.n}自己出门探险去了。`);return yes(`${d.n}叼起它的小包，回头看了你一眼，走了。明天早上回来。`,{dout:i})},
  sleep(S,w){const p=S.p[w];if(p.slept)return no('');if(p.ev!=null){if(EV[p.ev]&&EV[p.ev].sub)S.fu.push({d:S.day+1,k:p.ev,w,a:p.ea});p.ev=null;p.ea=null}if(p.cb)A.climb(S,w,'leave');p.slept=true;if(S.p.every(q=>q.slept||q.down)){const d=S.day;night(S);return yes('',{night:d})}return yes(S.met?`你先睡了，等${other(S,w).n}。`:'你找了个角落躺下。')},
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
  for(const z of t.z){if(!all&&P<=0)break;const d=all?P:Math.min(P,z[1]);z[1]-=d;if(!all)P-=d;if(z[1]<=0){n++;S.kl=(S.kl||0)+1;if(z[0]==='fat'&&close)boom++;if(z[0]==='king'){if(S.base!=null)add(S.st,'heart',1);else add(t.g,'heart',1);both(S,'尸王倒下了，胸口掉出一块结晶。')}}}
  t.z=t.z.filter(z=>z[1]>0);if(boom)hurt(S,w,boom);return n;
}
/* ---- night ---- */
function night(S){
  R=mul(S.seed+'n'+S.day);const base=S.base,ns=[[],[]],say=(w,x)=>ns[w].push(x),all=x=>{say(0,x);say(1,x)};
  const wx=S.wx;
  /* they walk */
  const mv=[];S.t.forEach((t,i)=>{if(t.z.length)mv.push([i,t.z.splice(0)])});
  const land=(i,z)=>{if(S.t[i].z.length<6)S.t[i].z.push(z);else{const q=next4(i).filter(j=>j!==base&&S.t[j].z.length<6);(q.length?S.t[pick(q)]:S.t[i]).z.push(z)}};
  mv.forEach(([i,zs])=>zs.forEach(z=>{let at=i;for(let k=0;k<(big(S,'still')?0:ZB[z[0]].s+(mu(S,'swift')?1:0));k++){
    const pr=S.p.filter(p=>p.i!==base&&far(p.i,at)<=(wx==='fog'&&!mu(S,'eyes')?1:2)).sort((a,b)=>far(a.i,at)-far(b.i,at))[0];
    if(pr&&pr.i===at)break;const c=next4(at).filter(q=>q!==base);if(!c.length)break;
    if(pr&&hit(.55)){const d=c.filter(q=>far(q,pr.i)<far(at,pr.i));if(d.length)at=pick(d)}else if(hit(.3))at=pick(c)}
    land(at,z)}));
  /* more arrive from the edge */
  const tot=S.t.reduce((a,t)=>a+t.z.length,0),room=Math.max(0,26+Math.floor(S.day/2)-tot);let add_=Math.min(room,(2+Math.floor(S.day/7)+(mu(S,'pack')?3:0))*(wx==='red'||wx==='moon'?2:1));if(big(S,'still'))add_=0;if(S.safe)add_=Math.ceil(add_/3);
  for(let j=0;j<add_;j++){const e=[...S.t.keys()].filter(i=>(X(i)===0||Y(i)===0||X(i)===N-1||Y(i)===N-1)&&i!==base&&S.p.every(p=>far(p.i,i)>1));if(e.length)land(pick(e),newZ(S))}
  /* whoever sleeps outside */
  S.p.forEach((p,w)=>{const t=S.t[p.i];if(p.i===base||!t.z.length||p.down)return;const D=dogOf(S,w),k=t.z.slice(0,D?1:2),n=bitten(S,w,k,t.k==='road'?.9:.55,false);say(w,n?`半夜有东西摸进来，生命 -${n}。`:`半夜有东西在门外站了很久。${D?`${D.n}一声没叫，盯着门。`:''}`)});
  if(S.big&&S.day<=S.big.e)bigNight(S,all);
  if(base!=null)homeNight(S,all,wx);
  /* hunger, wounds */
  S.p.forEach((p,w)=>{
    const h=1+(wx==='heat'?1:0);for(let k=0;k<h;k++)if(p.food>0)p.food--;else if(!p.down){hurt(S,w,1);say(w,'饿着肚子睡的，生命 -1。')}
    if(home(S,w)&&!p.down&&S.st){const f=()=>['potato','snack','mush','tomato','egg','corn','berry','pumpkin','can'].find(k=>S.st[k]>0);let a=[];while(p.food<=3&&f()){const k=f();add(S.st,k,-1);p.food=Math.min(FULL,p.food+IT[k].f);a.push(IT[k].n)}if(a.length)say(w,`早饭吃了${[...new Set(a)].join('和')}。`);if(p.hp<maxHp(S)){heal(S,w,1);say(w,'在自己床上睡的，生命 +1。')}}
    if(p.inf>0&&!p.down){p.inf--;if(p.inf===0){p.inf=-1;p.hp=0;p.down=has(S,'surg')?3:2;p.cb=null;note(S,1-w,`${p.n}感染倒下了，在${way(S.p[1-w].i,p.i)}。带血清去。`);say(w,'烧得什么都听不见了。你倒下了。')}else say(w,`伤口在发烧，还能撑 ${p.inf} 天。`)}
  });
  S.p.forEach((p,w)=>{if(!p.down)return;p.down--;if(p.down>0)return;
    if(base!=null&&folk(S).length){p.down=0;p.hp=2;p.inf=0;p.i=base;const h=SV[folk(S)[0]].n;all(`${h}带着人，把${p.n}抬了回来。`)}
    else S.end={x:p.inf<0?`${p.n}没等到血清。`:`没有人赶到${p.n}身边。`,w}});
  if(S.p.every(p=>p.down>0)&&!S.end&&base!=null&&folk(S).length){S.p.forEach(p=>{p.down=0;p.hp=2;p.inf=0;p.i=base});all('你们俩都没回来。家里的人举着火把，找了一夜，把你们都背了回来。')}
  if(S.p.every(p=>p.down>0)&&!S.end)S.end={x:'两个人都倒下了，谁也没能去拉谁。'};
  if(S.turn&&!S.end){delete S.turn;renew(S)}
  S.p.forEach((p,w)=>{p.nt=ns[w]});
  dawn(S);
}
function homeNight(S,all,wx){
  /* the lights */
  S.oil=0;if(num(S,'gen')&&S.st.fuel>0){add(S.st,'fuel',-1);S.oil=1}
  const on=power(S).on;
  /* the field */
  const auto=num(S,'barrel')||has(S,'auto')||Object.entries(S.sv).some(([,j])=>j==='farm');let ripe=0;
  S.plots.forEach(q=>{if(!q||!q.k)return;const was=q.a>=days(S,q);if((q.w||auto||wx==='rain')&&!((wx==='cold'||big(S,'cold'))&&!q.g))q.a++;q.w=0;q.h=0;if(!was&&q.a>=days(S,q))ripe++});
  if(ripe)all(`有 ${ripe} 块地熟了，可以收了。`);
  if(num(S,'coop')){add(S.st,'egg',num(S,'coop')*2);all(`鸡窝里有 ${num(S,'coop')*2} 个蛋。`)}
  if(num(S,'desk'))add(S.st,'note',1);if(S.t[S.base].k==='school')add(S.st,'note',1);
  S.dogs.forEach(d=>{if(d.o==='b'&&num(S,'kennel'))d.xp+=.5;if(dl(d)>=4&&hit(.45)){const k=pick(['scrap','cloth','part','snack','elec']);add(S.st,k,1);all(`${d.n}叼回来一份${nm(k)}，放在你鞋里。`)}});
  /* the people */
  const ids=Object.keys(S.sv),work=ids.filter(i=>S.sv[i]!=='cell');if(ids.length){let need=Math.ceil(ids.length/2);const f=()=>['snack','potato','mush','tomato','corn','egg','berry','can','pumpkin'].find(k=>S.st[k]>0);while(need>0&&f()){const k=f();add(S.st,k,-1);need-=IT[k].f}
    if(need>0){all('大家没吃饱，今天都没力气干活。');ids.forEach(i=>{trust(S,i,-.8);led(S,i,'饿过肚子')})}else{const got={},cf=comfort(S);ids.forEach(i=>{const f=S.fk[i];if(f.t<5)trust(S,i,.08);if(cf>19&&f.t<6)trust(S,i,.05);if(f.t>6)trust(S,i,-.12)});work.forEach(i=>{const j=S.sv[i],b=(SV[i].j===j?2:1)+(S.fk[i].t>=8?1:0)+(S.fk[i].z?1:0);if(j==='seek')for(let k=0;k<b;k++)add(got,pick(['wood','scrap','cloth','part','wood','scrap','brick','chem','elec','fuel']),1);if(j==='study')add(got,'note',b)});
      if(has(S,'night'))add(got,'note',Math.floor(work.length/2));if(Object.keys(got).length){for(const k in got)add(S.st,k,got[k]);all(`大家带回来${list(got)}。`)}}}
  if(on.includes('drone')){const g={};for(let k=0;k<2;k++)add(g,pick(['wood','scrap','brick','part','elec','chem','cloth']),1);for(const k in g)add(S.st,k,g[k]);all(`无人机吊回来${list(g)}。`)}
  if(num(S,'mroom'))add(S.st,'mush',2);if(num(S,'still')&&S.day%3===0){add(S.st,'wine',1);all('酒坛子咕嘟了一声，好了一瓶。')}
  if(big(S,'cold')){const n=Math.min(3,S.st.wood||0);add(S.st,'wood',-n);if(n<3){S.p.forEach((p,w)=>{if(home(S,w)&&!p.down&&p.hp>1)hurt(S,w,1)});all('木料不够烧，冻了一夜，生命 -1。')}else all('炉子烧了 3 木料，大家挤在一起睡的。')}
  secrets(S,all,on);
  /* a lit window brings people */
  if(num(S,'bed')>ids.length&&S.day-S.bday>4&&hit(on.includes('lamp')?.16:.08)){const c=free_(S);if(c.length){const i=pick(c);movein(S,i,4,.6);all(`半夜有人敲门。${SV[i].n}：「看见你们的灯了。」家里还有空床，TA 住下了。`)}}
  if(num(S,'radio')===3&&on.filter(k=>k==='radio').length===3&&!S.won.includes('radio')){S.air=(S.air||0)+1;if(S.air===1)all('电台里全是沙沙声。再开两晚试试。');else if(S.air===2)all('有个声音断断续续：「……收到请……重复……」');else{S.won.push('radio');S.fresh='radio';all('「收到你们了。坐标记下了。」你俩抱着电台又哭又笑。')}}
  if((S.day+1-S.bday)%3===0){S.car=convoy(S);all('一队卡车停在门口，车上挂着灯。他们收菜，这回带了点新鲜货，天黑就走。')}
  /* the horde */
  if(big(S,'still')&&S.day>=S.raid)S.raid=S.day+1;
  if(S.wx==='moon')moonNight(S,all);
  else if(S.day>=S.raid){
    const a=horde(S),d=guard(S),gap=a-d,king=S.rn%4===3;S.rn++;const rep={a,d,king,n:S.day};
    if(gap<=0){const g={scrap:2+ri(3),cloth:1+ri(2),ammo:2+ri(4),...(S.ml||king?{core:1}:{})};if(king)g.heart=1;for(const k in g)add(S.st,k,g[k]);rep.ok=1;all(`尸潮来了，${a} 对 ${d}，守住了。清出来${list(g)}。`)}
    else{const bk=has(S,'bunk'),n=bk?1:Math.min(4,1+Math.floor(gap/6)),c=mix([...new Set(S.done.filter(k=>!BU[k].fun&&!['bed','plot'].includes(k)&&!S.bad.includes(k)))]).slice(0,n);S.bad.push(...c);const tr=S.plots.filter(q=>q&&q.k&&!q.g).slice(0,Math.min(2,Math.ceil(gap/8)));tr.forEach(q=>{q.a=Math.max(0,q.a-2)});S.p.forEach((p,w)=>{if(home(S,w)&&!p.down&&!bk)hurt(S,w,gap>10?2:1)});for(const i in S.sv)trust(S,i,-.2);if(king)add(S.st,'heart',1);rep.bad=c;all(`尸潮来了，${a} 对 ${d}，没全挡住。${c.length?c.map(k=>BU[k].n).join('、')+'坏了，花 1 体力能修。':''}${tr.length?'地被踩了。':''}`)}
    S.prep=0;S.bag3=0;S.trick=0;S.raid=S.day+(S.safe?9:6);S.rep=rep;
  }
}
function dawn(S){
  S.day++;R=mul(S.seed+'d'+S.day);const w0=S.wx;
  if(S.day===S.moon&&(S.base==null||S.day-S.bday<5))S.moon=S.day+15;S.wx=S.day<2?'dull':S.day===S.moon?'moon':big(S,'cold')?'cold':S.day%9===0?'red':(r=>r<.3?'dull':r<.52?'rain':r<.64?'fog':r<.74?'heat':r<.84?'cold':'clear')(R());if(S.wx===w0&&S.wx!=='dull')S.wx='dull';
  S.p.forEach((p,w)=>{p.ap=maxAp(S)+(S.wx==='clear'?1:0);p.tk=0;p.mv=0;p.up=0;p.slept=false;p.ate=0;p.pat=[];p.sn=0;p.ev=null;look(S,w);const t=S.t[p.i];const x=(p.nt||[]);if(S.day>1)note(S,w,`第 ${S.day} 天，${WX[S.wx].n}。${x.join('')}`)});
  if(S.base!=null)morning(S);
  /* other hands leave things behind */
  {const c=[...S.t.keys()].filter(i=>i!==S.base&&S.t[i].k!=='road'&&S.t[i].l<PL[S.t[i].k].l);for(let k=0;k<2&&c.length;k++)S.t[c.splice(ri(c.length),1)[0]].l++}
  if(S.day%3===1){const b=S.bk;S.bk=[];const j=JSON.stringify(S);S.bk=[...b,j].slice(-2)}
}
/* ---- cards ---- */
const fillT=(S,w,x)=>{const D=dogOf(S,w)||S.dogs[0],a=S.p[w].ea;return String(x||'').replace(/\{d\}/g,D?D.n:'小狗').replace(/\{o\}/g,S.p[1-w].n).replace(/\{a\}/g,a!=null&&SV[a]?SV[a].n:'那个人')};
const who2=(h,x)=>String(x).replace(/\{a\}/g,SV[h.a].n).replace(/\{b\}/g,h.b!=null?SV[h.b].n:'');
/* which card: the ones that belong here, in this weather, with who is beside you, come up first */
function draw(S,w){
  const p=S.p[w],k0=S.t[p.i].k,D=dogOf(S,w),pal=same(S)&&!S.p[1-w].down;
  const ok=k=>{const E=EV[k];return !E.sub&&!(E.at&&!E.at.includes(k0))&&!(E.wx&&E.wx!==S.wx&&!(E.wx==='red'&&S.wx==='moon'))&&!(E.day&&S.day<E.day)&&!(E.dog&&!D)&&!(E.pal&&!pal)&&!(E.met&&!S.met)};
  let c=Object.keys(EV).filter(k=>ok(k)&&!S.ev.includes(k));if(!c.length){S.ev=S.ev.filter(k=>!ok(k));c=Object.keys(EV).filter(ok)}
  const W=k=>{const E=EV[k];return E.at||E.wx?4:E.dog||E.pal||E.day?2:1};let r=R()*c.reduce((a,k)=>a+W(k),0),q=c[0];for(const k of c){r-=W(k);if(r<0){q=k;break}}
  S.ev.push(q);return q;
}
/* what lies on each floor. Better, and more of it, the higher up */
function haul(S,w){const p=S.p[w],c=p.cb,P=PL[S.t[p.i].k],pool=Object.entries(P.loot).filter(([k])=>k[1]!==':'),tot=pool.reduce((a,x)=>a+x[1],0);
  for(let j=0;j<1+c.f;j++){let r=R()*tot;for(const [k,v] of pool){r-=v;if(r<0){add(c.g,k,k==='ammo'?3:['wood','scrap','brick','cloth'].includes(k)?2:1);break}}}
  if(c.f>2&&hit(.1+c.f*.07))c.w.push(findw(S,c.f>4?1:0,.08*c.f));if(c.f>3&&hit(.3))add(c.g,'core',1)}
function bust(S,w){const p=S.p[w],D=dogOf(S,w);return cl(.08+p.cb.f*.055+PL[S.t[p.i].k].r*.1-(D?.06:0)-(same(S)&&!S.p[1-w].down?.05:0),.03,.6)}
/* the dead leave things too, once they have begun to change */
function spoils(S,w,n,a){if(!n)return '';const g={};let m='';if(a&&af(a,'greed'))add(g,pick(['scrap','cloth','part','wood']),1);for(let i=0;i<n;i++)if(S.day>9&&hit(.04+(S.ml||0)*.02))add(g,'core',1);if(Object.keys(g).length)m+=gain(S,w,g)+'。';if(hit(.012*n*(1+(S.ml||0))))m+=`尸堆里翻出一把${crate(S,w,findw(S,S.ml?1:0,.05))}。`;return m}
function spend(S,v){const gone={};while(v>0){const c=Object.keys(S.st).filter(worth).sort((a,b)=>S.st[b]*worth(b)-S.st[a]*worth(a)||(a<b?-1:1))[0];if(!c)break;add(S.st,c,-1);add(gone,c,1);v-=worth(c)}return gone}
function convoy(S){
  const q={},c={};for(const k in CAR)if(!CAR[k].up)q[k]=CAR[k].q;mix(Object.keys(CAR).filter(k=>CAR[k].up)).slice(0,4).forEach(k=>q[k]=CAR[k].q);c.d=S.day+1;c.q=q;
  if(hit(.6)){c.w=findw(S,hit(.45)?1:0,.1);c.wv=Math.max(6,Math.round(WP[c.w.k].p*1.3+(c.w.q||0)*7))}if(hit(.28))c.bpv=18;return c}
/* ---- the tree ---- */
const FAV={farm:'grow',build:'fix',tech:'fix',blade:'fire',gun:'fire',med:'nurse'};
const tc=(S,w,k)=>{const T=TE[k],r=S.p[w].r;return Math.ceil(T.c*(FAV[T.b]===r||T.b==='farm'&&r==='run'?.75:r==='read'?.88:1))};
function whyTe(S,w,k){
  if(S.base==null)return '先安家';
  const T=TE[k];if(T.or){const x=Object.keys(TE).find(q=>q!==k&&TE[q].or===T.or&&has(S,q));if(x)return `选了「${TE[x].n}」，这条路走不了了`}
  const l=(T.r||[]).filter(q=>!has(S,q));if(l.length)return `先学会${l.map(q=>`「${TE[q].n}」`).join('')}`;if(T.bp&&!S.bp.includes(k))return '得先弄到图纸：爬楼、空投、车队、有些人手里';
  if(T.duo&&!same(S))return `要${S.p[1-w].n}也在家，两个人一起研究`;const e=cost(S,{note:tc(S,w,k)});return e?e+' 页':'';
}
const temperC=q=>({core:1+q*2,scrap:3+q*3}),temperP=a=>Math.min(1,[.6,.42,.28][a.q||0]+(a.t||0)*.15);
/* ---- people ---- */
const folk=S=>Object.keys(S.sv).filter(i=>S.sv[i]!=='cell');
const free_=S=>SV.map((_,i)=>i).filter(i=>!(i in S.sv)&&!S.gone.includes(i)&&!S.fu.some(f=>f.a===i));
const trust=(S,i,n)=>{const f=S.fk[i];if(f)f.t=Math.round(cl(f.t+(n>0&&f.t>6?n*(f.t>8?.12:.35):n),0,10)*100)/100};
const led=(S,i,x)=>{const f=S.fk[i];if(!f)return;if(f.h[0]&&f.h[0][1]===x)return;f.h.unshift([S.day,x]);if(f.h.length>5)f.h.length=5};
function movein(S,i,t,sec){S.sv[i]=SV[i].j;S.t.forEach(q=>{if(q.sv===i)delete q.sv});const f=S.fk[i]={t,s:'',p:0,c:0,h:[],in:S.day};if(i!=5&&hit(sec))f.s=pick(['thief','bite','spy','agit']);if(f.s==='bite')f.p=1}
function settle(S,w){const c=free_(S);if(S.base==null||num(S,'bed')<=Object.keys(S.sv).length||!c.length){return S.base==null?'「等你们有了家，我来找你们。」'+gain(S,w,{can:2}):'家里没空床了，留了点东西就走了，'+gain(S,w,{can:2,core:1})}const i=pick(c);movein(S,i,6,.12);led(S,i,'你们收留的');both(S,`${SV[i].n}搬进来了。`);return `${SV[i].n}跟你们回家了`}
function comeback(S,i){S.gone=S.gone.filter(x=>x!==i);if(S.base==null||num(S,'bed')<=Object.keys(S.sv).length)return `没有空床，${SV[i].n}在隔壁街住下了`;movein(S,i,7,0);led(S,i,'走了又回来');return `${SV[i].n}又住下了`}
function leave(S,i,why){delete S.sv[i];delete S.fk[i];if(!S.gone.includes(+i))S.gone.push(+i);if(S.case&&S.case.i===+i)S.case=null;if(S.he&&(+S.he.a===+i||S.he.b!=null&&+S.he.b===+i))S.he=null}
function cured(S,i){const f=S.fk[i];f.s='';f.kn=0;f.p=0;f.c=0;f.t=9;led(S,i,'救过 TA 的命');if(S.sv[i]==='cell')S.sv[i]=SV[i].j;if(S.case&&S.case.i===+i)S.case=null}
function open_(S,i){const f=S.fk[i];f.kn=1;S.case={i:+i,s:f.s,v:[null,null],d:S.day};both(S,`${SV[i].n}：${SECN[f.s]}。`)}
const CASEO={out:{n:'请 TA 走'},jail:{n:'关几天'},pity:{n:'算了，翻篇'},use:{n:'将计就计'}};
/* what each choice means for this one, for the card */
const caseX=(S,o)=>{const s=S.case.s;return {out:'给点干粮，送出门。以后也许会再见',jail:s==='bite'?'关进里屋，等一支血清':'关 4 天，八成能想通',pity:s==='bite'?'用掉 1 支血清，把 TA 救回来':'信任 +3。多半会改，也可能再犯',use:{thief:'让 TA 去偷别人的，天天多带 1 份回来',spy:'让 TA 传假消息，下次尸潮少四分之一',agit:'让 TA 去劝大家留下，全家信任 +1.5',bite:'TA 答应让你们研究伤口：笔记 +8，药剂 +4，天亮前自己走'}[s]}[o]};
function whyCase(S,o){const s=S.case.s;if(o==='jail'&&!num(S,'jail'))return '家里没有里屋';if(o==='pity'&&s==='bite'&&!S.st.serum)return '要 1 支血清才救得回来';return ''}
function verdict(S,o){
  const i=S.case.i,s=S.case.s,f=S.fk[i],n=SV[i].n;let m='';S.case=null;
  if(o==='out'){const kind_=f.t>=4;m=`${n}背着包走了，走到路口，回头站了一会儿。`;if(s!=='bite')S.fu.push({d:S.day+8+ri(4),k:s==='spy'&&!kind_?'bk2':kind_||hit(.5)?'bk1':'bk2',a:i,w:-1});for(const j in S.sv)if(j!==String(i))trust(S,j,-.3);leave(S,i)}
  else if(o==='jail'){S.sv[i]='cell';f.jd=S.day;led(S,i,'关过');m=`里屋的门关上了。${n}没闹，要了本书。`}
  else if(o==='pity'){if(s==='bite'){add(S.st,'serum',-1);cured(S,i);m=`血清打进去了。${n}哭得比谁都响。`}else{trust(S,i,3);f.kn=0;f.p=0;f.c=0;led(S,i,'原谅过');if(hit(.55+f.t*.05))f.s='';m=`「就这样？」${n}不敢相信，把碗洗了，把地也扫了。`}}
  else{if(s==='thief'){f.z=1;S.sv[i]='seek';f.s='';f.t=Math.max(4,f.t);m=`${n}：「偷别人的？那我熟。」`}else if(s==='spy'){S.trick=1;f.s='';f.t=Math.max(4,f.t);m=`${n}爬上屋顶，拿手电闪了一串，回头冲你们眨眼。`}else if(s==='agit'){f.s='';for(const j in S.sv)trust(S,j,1.5);m=`${n}站到凳子上，讲了一刻钟。讲完自己先哭了。`}else{add(S.st,'note',8);add(S.st,'chem',4);m=`${n}把袖子卷到肩膀：「记仔细点。」天亮前，TA 自己开门走了。`;leave(S,i)}f.kn=0;f.p=0;f.c=0;led(S,i,'将功补过')}
  both(S,m);return m;
}
/* what goes on when the lights are out. Nothing ever comes without two warnings */
function secrets(S,all,on){
  const wt=S.wt;S.wt=null;const say=x=>{S.sgs=[[S.day+1,x],...(S.sgs||[])].slice(0,6);all(x)};
  if(wt&&wt.i in S.sv){const f=S.fk[wt.i];if(f.s&&!f.kn&&hit(.85)){if(!S.case){open_(S,wt.i);all(pick(WHO).replace('{a}',SV[wt.i].n))}}else if(!f.s){f.ok=S.day;all(`${S.p[wt.w].n}盯了一夜。${SV[wt.i].n}睡得很香，还说梦话。`)}else all(`${S.p[wt.w].n}盯到后半夜，睡着了。`)}
  /* two who were asked the same thing and could not agree: a coin */
  if(S.case&&S.case.d<S.day){const v=S.case.v.filter(x=>x&&!whyCase(S,x));all(verdict(S,v.length?pick(v):'out'))}
  for(const i of Object.keys(S.sv)){const f=S.fk[i],n=SV[i].n;if(!f)continue;
    if(S.sv[i]==='cell'){if(f.s==='bite'){if(S.day-f.jd>4){all(`${n}没等到血清。天亮以前，里屋安静了。`);leave(S,i);for(const j in S.sv)trust(S,j,-.4)}}else if(S.day-f.jd>3){S.sv[i]=SV[i].j;f.kn=0;f.p=0;f.c=0;if(hit(.8)){f.s='';f.t=Math.max(5,f.t);all(`${n}从里屋出来，把看完的书还给你：「我想通了。」`)}else all(`${n}从里屋出来，谁也没看。`)}continue}
    if(f.kn)continue;
    if(!f.s){if(i!=='5'&&S.day-f.in>3&&hit(f.t<4?.12:f.t<6?.045:f.t<8.5?.022:.004)){f.s=pick(['thief','agit']);f.p=0;f.c=0}else if(hit(.02)&&S.day-(f.ok||-9)>6)say(pick(SIGN.no.n).replace('{a}',n));continue}
    f.p+=f.t<4?1.4:f.t>7?.7:1;
    if(f.s==='thief'&&f.p>1&&hit(.6)&&!num(S,'vault'))spend(S,1);
    if(f.p>1&&hit(f.c<2?.6:.35)){const dog=S.dogs.find(d=>d.o==='b'||home(S,d.o));f.c++;if(dog&&hit(.35))say(`${dog.n}冲着${n}低低地吼了一声，尾巴没动。它从来不这样。`);else if(hit(f.c>1?.75:.35)||!SIGN[f.s].u.length)say(pick(SIGN[f.s].n).replace('{a}',n));else say(pick(SIGN[f.s].u))}
    if(f.p<5+(f.t>5?2:0)||f.c<2||!hit(.45)||S.stab&&S.day-S.stab.n<5)continue;
    if(f.s!=='bite'&&hit((f.t-5)*.09)){f.p=2;if(f.t>5){f.s='';say(`${n}半夜把你摇醒，把攒的东西全倒在桌上：「我差点就走了。」`)}continue}
    const x=stab(S,i,on);S.stab={n:S.day,t:x,i:+i};all(x);
  }
}
/* the worst any of them can do. It hurts, it never ends you */
function stab(S,i,on){
  const f=S.fk[i],n=SV[i].n,s=f.s,take=(k,c)=>{const v=Math.min(S.st[k]||0,c);if(v)add(S.st,k,-v);return v};let m='';
  if(on.includes('lock')&&s!=='bite'){f.kn=1;S.case=S.case||{i:+i,s,v:[null,null],d:S.day};return `门禁响了。${n}站在大门里头，手还搭在把手上。`}
  if(s==='thief'){const g=num(S,'vault')?{}:spend(S,Math.min(14,Math.ceil(goods(S)*.4)));for(const k of['ammo','band','part']){const v=take(k,Math.min(4,Math.ceil((S.st[k]||0)*.3)));if(v)g[k]=(g[k]||0)+v}m=`${n}走了，天没亮走的。${Object.keys(g).length?`少了${list(g)}。`:'地窖锁着，什么也没拿走。'}桌上压着张条：对不起。`;S.fu.push({d:S.day+9+ri(4),k:f.t>3||hit(.5)?'bk1':'bk2',a:+i,w:-1});leave(S,i)}
  else if(s==='bite'){const dog=S.dogs.find(d=>d.o==='b'||home(S,d.o));if(dog)m=`${n}半夜变了。${dog.n}第一个冲上去，把 TA 堵在墙角，一直堵到你们来。没人受伤。`;else{S.p.forEach((p,w)=>{if(home(S,w)&&!p.down&&p.hp>1)hurt(S,w,Math.min(2,p.hp-1))});m=`${n}半夜变了。屋里乱成一团，在家的人都挂了彩。`}add(S.st,'core',1);leave(S,i);for(const j in S.sv)trust(S,j,-.3)}
  else if(s==='spy'){const ks=mix(Object.keys(S.st).filter(k=>S.st[k]>3&&k!=='heart'&&!k.startsWith('s:'))).slice(0,3),g={};ks.forEach(k=>{const v=take(k,Math.min(12,Math.ceil(S.st[k]*.3)));if(v)g[k]=v});const b=S.done.filter(k=>!BU[k].fun&&!['bed','plot'].includes(k)&&!S.bad.includes(k)),q=b.length?pick(b):null;if(q)S.bad.push(q);m=`${n}半夜把门开了。外头进来几个人，搬走${Object.keys(g).length?list(g):'的东西不多'}${q?`，${BU[q].n}也砸坏了`:''}。${n}跟着走了，没回头。`;S.fu.push({d:S.day+9+ri(4),k:hit(.4)?'bk1':'bk2',a:+i,w:-1});leave(S,i)}
  else{const c=folk(S).filter(j=>j!==String(i)&&S.fk[j].t<4.5).slice(0,1),g=num(S,'vault')?{}:spend(S,Math.min(8,Math.ceil(goods(S)*.25)));m=`${n}带着${c.length?SV[c[0]].n+'一起':''}走了${c.length?'':'，本来想多带几个，没人跟 TA 走'}。${Object.keys(g).length?`拿了${list(g)}，算是散伙费。`:''}`;S.fu.push({d:S.day+9+ri(4),k:'bk1',a:+i,w:-1});c.forEach(j=>leave(S,j));leave(S,i)}
  return m;
}
/* ---- the big ones ---- */
function rescue(S,w){
  const B=S.big,p=S.p[w];B.got=1;let m;if(B.real){m=`是真的救援队，三个人，一口大锅。${gain(S,w,{serum:1,can:4,ammo:6,core:1})}。他们说城外还有人，叫你们撑住。`;for(const i in S.sv)trust(S,i,.6);if(hit(.6))m+='临走塞给你'+print_(S)+'。'}
  else{const D=dogOf(S,w);if(D){m=`喇叭挂在树上，树后面蹲着四个人。${D.n}一嗓子把他们全喊了出来，他们扔下家伙就跑。你捡了${crate(S,w,findw(S,1))}。`}else{const g={};let c=5;for(const k of mix(Object.keys(p.bag)))while(c>0&&p.bag[k]>0){add(p.bag,k,-1);add(g,k,1);c--}m=`喇叭挂在树上，录音循环播放。有人从背后把你按住了，拿走了${Object.keys(g).length?list(g):'你的空包，还说了声抱歉'}。`;if(p.hp>1)hurt(S,w,1)}}
  both(S,`${p.n}到了广播里说的地方。${m}`);return m;
}
function reply(S,w){
  const B=S.big,c=B.v,k=B.k;
  if(k==='march')return BG.march.c[c][2];
  if(k==='blight'){const l=S.plots.map((q,i)=>q&&q.k?i:-1).filter(i=>i>=0),kill=(i)=>{const q=S.plots[i];S.plots[i]=q.g?{g:1}:null};if(c===0){mix(l).slice(0,2).forEach(kill);return BG.blight.c[0][2]+'烧了两块，别的保住了。'}if(hit(.5))return BG.blight.c[1][2]+'傍晚下了场小雨，黑斑自己掉了。';mix(l).slice(0,Math.max(2,Math.ceil(l.length*.6))).forEach(kill);return BG.blight.c[1][2]+'天黑的时候，一大半都蔫了。'}
  if(k==='flee'){if(c===0){let n=0;const nn=[];while(n<2){const f=free_(S);if(!f.length||num(S,'bed')<=Object.keys(S.sv).length)break;const i=pick(f);movein(S,i,6,.3);led(S,i,'逃难来的');nn.push(SV[i].n);n++}const g=spend(S,4);return BG.flee.c[0][2]+(nn.length?`${nn.join('和')}留了下来，别的人天亮走了。`:'没有空床，他们打了一夜地铺，天亮走了。留下一窝鸡蛋。')+(nn.length?'':(add(S.st,'egg',4),''))}
    if(c===1){spend(S,5);add(S.st,'egg',3);S.fu.push({d:S.day+9,k:'fl1',w:-1});for(const i in S.sv)trust(S,i,.5);return BG.flee.c[1][2]}for(const i in S.sv)trust(S,i,-.6);return BG.flee.c[2][2]}
  if(k==='gang'){const lose=n=>list(spend(S,n))||'一点零碎';if(c===0)return BG.gang.c[0][2]+`给出去${lose(12)}。`;
    if(c===2){if(hit(.4+(has(S,'psych')?.2:0)+(S.st.wine?.25:0))){if(S.st.wine)add(S.st,'wine',-1);S.fu.push({d:S.day+8,k:'gn1',w:-1});return BG.gang.c[2][2]+'喝完，领头的把碗放下：「走，换一家。」走到门口又回头：「汤不错。」'}return BG.gang.c[2][2]+`喝完，擦擦嘴，照样搬走了${lose(9)}。`}
    const a=Math.round(12+S.day*.45+(S.ml||0)*4),d=guard(S);if(d>=a){const g={ammo:6,can:3,fuel:1};for(const q in g)add(S.st,q,g[q]);S.rack.push(findw(S,1,.1));return BG.gang.c[1][2]+`${a} 对 ${d}，他们跑了，丢下${list(g)}和${tag(S.rack[S.rack.length-1])}。`}
    const b=S.done.filter(q=>!BU[q].fun&&!['bed','plot'].includes(q)&&!S.bad.includes(q));if(b.length)S.bad.push(pick(b));return BG.gang.c[1][2]+`${a} 对 ${d}，没打过。他们搬走${lose(12)}，还踹坏了东西。`}
  return '';
}
function bigNight(S,all){
  const B=S.big;
  if(BG[B.k].c&&B.v===undefined){B.v={march:0,blight:1,flee:1,gang:0}[B.k];const x=reply(S,0);all('没人做主。'+x)}
  if(B.k==='march'){const a=Math.round(horde(S)*(B.v?1.1:1)),d=guard(S);
    if(B.v){if(d>=a){const g={core:3,ammo:8,scrap:4};for(const k in g)add(S.st,k,g[k]);const x=findw(S,1,.12);S.rack.push(x);all(`尸群从门口过，${a} 对 ${d}，打赢了！清出来${list(g)}，还有一把${tag(x)}。`)}else{const b=mix([...new Set(S.done.filter(k=>!BU[k].fun&&!['bed','plot'].includes(k)&&!S.bad.includes(k)))]).slice(0,2);S.bad.push(...b);S.p.forEach((p,w)=>{if(home(S,w)&&!p.down&&p.hp>1)hurt(S,w,1)});all(`尸群从门口过，${a} 对 ${d}，太多了。${b.map(k=>BU[k].n).join('、')}坏了。`)}}
    else if(hit(.75))all('它们从门口过了整整一夜，脚步声像下雨。没有一只停下来。');else{const l=S.plots.filter(q=>q&&q.k&&!q.g).slice(0,2);l.forEach(q=>q.a=Math.max(0,q.a-2));all(`它们从院子里过了整整一夜。${l.length?'地被踩了。':'院子里全是脚印。'}`)}
    S.raid=Math.max(S.raid,S.day+3)}
  if(B.k==='bomb'&&S.day===B.e){B.z.forEach(i=>{const t=S.t[i];if(i===S.base)return;const v=t.sv,dg=t.dog&&!t.dg?t.dog:0;S.t[i]={k:'road',l:2,z:[],g:{scrap:2},s:t.s};if(v!==undefined||dg){const q=S.t.map((x,j)=>j).filter(j=>!B.z.includes(j)&&j!==S.base&&S.t[j].sv===undefined&&!S.t[j].dog&&S.t[j].k!=='road');const j=pick(q);if(v!==undefined)S.t[j].sv=v;if(dg)S.t[j].dog=dg}});S.p.forEach((p,w)=>{if(!p.down&&B.z.includes(p.i)){note(S,w,'天亮得太早，是炸弹。');hurt(S,w,4)}});all('半夜，天忽然亮了。九条街，没了。那边的丧尸也没了。')}
  if(B.k==='fest'&&S.base!=null&&home(S,0)&&home(S,1)){S.p.forEach((p,w)=>{heal(S,w,3);p.food=FULL});for(const i in S.sv)trust(S,i,1);all('桌子拼了三张，菜端了八回。有人唱歌，有人跑调，丧尸在墙外头站着听。')}
}
function moonNight(S,all){
  const a=moonP(S),d=guard(S),gap=a-d,rep={a,d,n:S.day};
  if(gap<=0){S.ml++;const l=Object.keys(MT).filter(k=>!S.mt.includes(k));if(l.length)S.mt.push(rep.mt=pick(l));const x=[findw(S,2,.12),findw(S,1,.2)];S.rack.push(...x);add(S.st,'core',3+S.ml);S.moon=S.day+15;S.turn=1;S.big=null;S.trick=0;rep.ok=1;rep.w=x;all(`大红月压下来，${a} 对 ${d}，天亮的时候，你们还站着。墙外头剩下${x.map(tag).join('、')}。`);for(const i in S.sv)trust(S,i,.8)}
  else{const bk=has(S,'bunk'),b=mix([...new Set(S.done.filter(k=>!BU[k].fun&&!['bed','plot'].includes(k)&&!S.bad.includes(k)))]).slice(0,bk?1:Math.min(4,1+Math.floor(gap/7)));S.bad.push(...b);S.p.forEach((p,w)=>{if(home(S,w)&&!p.down&&!bk)hurt(S,w,gap>12?2:1)});rep.bad=b;S.moon=S.day+5;all(`大红月压下来，${a} 对 ${d}，没顶住。${b.map(k=>BU[k].n).join('、')}${b.length?'坏了。':''}月亮没走，五天以后再来。`)}
  S.prep=0;S.bag3=0;S.raid=S.day+(S.safe?9:6);S.mrep=rep;
}
/* ---- each morning at home ---- */
function morning(S){
  /* dogs back from their own adventures */
  S.dback=null;S.dogs.forEach((d,i)=>{if(d.o!=='x'||S.day<d.bk)return;d.o=d.f==='b'||S.p[d.f]===undefined||S.dogs.some(q=>q.o===d.f)?'b':d.f;delete d.bk;delete d.f;d.xp+=1;const g={},n=3+(has(S,'collar')?2:0);for(let k=0;k<n;k++)add(g,pick(['part','elec','chem','core','can','fuel','band','seed','ammo','herb','cloth']),1);if(g.ammo)g.ammo*=4;const o={};for(const k in g)for(let j=0;j<g[k];j++)add(o,k==='seed'?'s:'+pick(Object.keys(CR)):k,1);for(const k in o)add(S.st,k,o[k]);let x=pick(DTALE[d.k]).replace('{d}',d.n),m=`带回来${list(o)}`;if(hit(.22)){const a=findw(S,1,.08);S.rack.push(a);m+=`，还拖着一把${tag(a)}`}else if(hit(.12))m+='，还叼着一张纸：'+print_(S);S.dback=(S.dback||[]).concat({i,x,m});both(S,`${x}${m}。`)});
  /* something that was set going days ago */
  const keep=[];S.fu.forEach(f=>{if(f.d>S.day){keep.push(f);return}
    if(f.k==='raid'){const a=Math.round(10+S.day*.4),d=guard(S);if(d>=a){add(S.st,'ammo',6);const x=findw(S,1);S.rack.push(x);both(S,`他们真来了，${a} 对 ${d}，在墙底下站了一会儿，走了。丢下一把${tag(x)}。`)}else{const g=spend(S,8);both(S,`他们真来了，${a} 对 ${d}，抢走${list(g)||'一点零碎'}。`)}return}
    if(f.k==='back'){const i=f.a,k=S.fk[i];if(!k)return;S.sv[i]=k.bk||SV[i].j;delete k.bk;trust(S,i,1.5);const g=pick([{core:2},{can:5},{ammo:10},{elec:3,part:2}]);for(const q in g)add(S.st,q,g[q]);led(S,i,'出门找过人');both(S,`${SV[i].n}回来了，没找到要找的人，带回来${list(g)}。`);return}
    const c=[f.w,0,1].filter(w=>w>=0).find(w=>S.p[w].ev==null&&!S.p[w].down&&(home(S,w)||S.day-f.d>4));if(c===undefined){keep.push(f);return}S.p[c].ev=f.k;S.p[c].ea=f.a??null});S.fu=keep;
  /* squabbles */
  S.he=null;const l=folk(S);if(S.day-S.bday>2&&l.length&&hit(.45)){let c=HE.map((_,i)=>i).filter(i=>HE[i].r<=l.length&&!S.hev.includes(i));if(!c.length){S.hev=[];c=HE.map((_,i)=>i).filter(i=>HE[i].r<=l.length)}const k=pick(c),m=mix(l.slice());S.hev.push(k);S.he={k,a:+m[0],b:m[1]!==undefined?+m[1]:null}}
  /* and what the whole city wakes up to */
  if(S.big&&S.day>S.big.e)S.big=null;
  if(!S.big&&S.day>=S.bn&&S.wx!=='moon'){
    let c=Object.keys(BG).filter(k=>S.day+BG[k].d-1<S.moon&&!S.bgs.includes(k)&&!(BG[k].plots&&S.plots.filter(q=>q&&q.k).length<BG[k].plots)&&!(k==='bomb'&&S.day<15)&&!(k==='gang'&&goods(S)<6));
    if(c.length){const k=pick(c),B={k,s:S.day,e:S.day+BG[k].d-1},b=S.base;S.bgs.push(k);if(S.bgs.length>8)S.bgs.shift();
      const spot=(lo,hi)=>pick([...S.t.keys()].filter(i=>i!==b&&far(i,b)>=lo&&far(i,b)<=hi&&S.p.every(p=>p.i!==i)));
      if(k==='bomb'){const o=[...S.t.keys()].filter(i=>X(i)>0&&Y(i)>0&&X(i)<N-1&&Y(i)<N-1&&ring(i,b)>2);const m=pick(o);B.z=[...S.t.keys()].filter(i=>ring(i,m)<=1);B.z.forEach(i=>S.t[i].s=3)}
      if(k==='rescue'){B.at=spot(3,7);B.real=hit(.5)?1:0;S.t[B.at].s=3}
      if(k==='drop'){B.at=spot(2,6);S.t[B.at].s=3;S.t[B.at].z.push(newZ(S),newZ(S))}
      if(k==='fest')S.p.forEach(p=>p.ap+=2);
      S.big=B;S.bn=S.day+8+ri(4);both(S,`${BG[k].n}。${BG[k].t}`)}
  }
}
/* a home that was begun under the old rules */
function lift(S){
  if(S.v===2)return S;Object.assign(S,{...FRESH(),...S,v:2});S.moon=Math.ceil((S.day+4)/15)*15;S.bn=S.day+2;S.ev=(S.ev||[]).map(i=>'e'+i).filter(k=>EV[k]);S.te=S.te.filter(k=>TE[k]);
  for(const i in S.sv)S.fk[i]={t:6,s:'',p:0,c:0,h:[[S.day,'老住户']],in:S.day};S.p.forEach(p=>{p.ev=null;p.ea=null;p.cb=null;p.tk=0});
  if(S.car&&S.car.q)for(const k in S.car.q)if(!CAR[k])delete S.car.q[k];S.bk=(S.bk||[]).map(j=>JSON.stringify(lift(JSON.parse(j))));return S;
}
/* a: [when, what, ...with] */
function apply(S,w,a){
  if(S.end)return no('');const f=A[a[1]],p=S.p[w];if(!Object.hasOwn(A,a[1]))return no('');
  if(p.slept||p.down)return no(p.down?'你动不了':'你已经睡了');
  if(p.ev!=null&&!['choose','sleep','dogname','eat','vote'].includes(a[1]))return no('先看看眼前这件事');
  if(p.cb&&!['climb','sleep','dogname','eat','vote'].includes(a[1]))return no('你还在楼里，先决定上不上');
  R=mul(S.seed+'|'+S.day+'|'+w+'|'+a[0]+'|'+a[1]);
  const r=f(S,w,...a.slice(2))||no('');
  /* the one who fell cannot say good night */
  if(r.ok&&a[1]!=='sleep'&&S.p.every(q=>q.slept||q.down)&&!S.end){const d=S.day;night(S);r.night=d}
  return r;
}
return {lift,draw,tc,whyTe,temperC,temperP,dmax,tag,af,melee,bust,moonP,mu,big,folk,CASEO,caseX,whyCase,fillT,who2,FL,AF,QN,BG,MT,TH,HE,SECN,CASE,TALK,SIGN,N,HP,FULL,AP,PL,IT,CR,COOK,ZB,WP,MOD,AR,GEAR,PACK,LINE,TE,BU,MOVE,LV,ROLE,JOB,SV,WX,EV,FUN,LK,D4,X,Y,id,inn,far,ring,way,about,nm,list,sum,create,apply,sees,has,num,cap,load,home,maxHp,maxAp,power,comfort,arm,pw,guard,horde,cost,dogOf,dl,days,whyLv,same,wall,CAR,worth,goods};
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
const good=T=>!!(T&&T.b&&T.b.v===2&&Array.isArray(T.L)&&T.L.length===2&&Array.isArray(T.b.t)&&T.b.t.length===81&&T.b.p.length===2);
/* a game from before the rules changed: T was played out under the old rules to S. The later copy wins on both phones */
const raise=(T,S)=>{const b=Z.lift(cp(S)),t=Math.max(0,...T.L.flat().map(a=>a[0]),T.t||0),j=JSON.stringify(b);let h=0;for(let i=0;i<j.length;i++)h=Math.imul(h^j.charCodeAt(i),16777619)>>>0;return {e:T.e+1,g:'~'+String(b.day).padStart(4,'0')+String(t).padStart(7,'0')+h.toString(36),d0:b.day,b,L:[[],[]],t}};
const old=T=>!!(T&&T.b&&T.b.v===1&&Array.isArray(T.L)&&T.L.length===2&&Array.isArray(T.b.t)&&T.b.t.length===81);
return {raise,old,start,play,act,join,back,good,cp};
})();
return Tape})();return T=>(T.b.v===1?a:b).play(T)})();
