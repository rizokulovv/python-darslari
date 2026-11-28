/* 4-boʻlim: Maʼlumotlar tuzilmalari · 5-boʻlim: Funksiyalar va modullar */
(() => {
const R = String.raw;
const L = window.LESSONS = window.LESSONS || [];

// ============ 14. Roʻyxatlar ============
L.push({
  id: 'royxat', module: 4, minutes: 25,
  title: 'Roʻyxatlar (list)',
  desc: 'Bir nechta qiymatni bitta oʻzgaruvchida saqlash: yaratish, qoʻshish, oʻchirish, aylanib chiqish.',
  tags: 'list array massiv append remove pop enumerate',
  body: R`
Sinfdagi 30 ta oʻquvchining ismini saqlash kerak. 30 ta oʻzgaruvchi ochasizmi? Yoʻq — buning uchun **roʻyxat** ({{list}}) bor. Roʻyxat — tartiblangan qiymatlar toʻplami.

## Roʻyxat yaratish

Roʻyxat kvadrat qavslar {{[ ]}} ichida, vergul bilan yoziladi:

~~~python
mevalar = ["olma", "banan", "uzum"]
sonlar = [10, 20, 30, 40]
aralash = ["Ali", 25, True, 3.5]
bosh = []

print(mevalar)
print(len(sonlar))
print(bosh)
~~~

## Elementlarga murojaat

Indekslar satrlardagidek ishlaydi — 0 dan boshlanadi:

~~~python
mevalar = ["olma", "banan", "uzum", "anor"]
print(mevalar[0])
print(mevalar[-1])
print(mevalar[1:3])
~~~

## Roʻyxat oʻzgaruvchan!

Satrlardan farqli oʻlaroq, roʻyxat elementlarini **oʻzgartirish mumkin**:

~~~python
mevalar = ["olma", "banan", "uzum"]
mevalar[1] = "anor"
print(mevalar)
~~~

## Element qoʻshish

~~~python
xaridlar = ["non", "sut"]

xaridlar.append("tuxum")        # oxiriga qoʻshish
print(xaridlar)

xaridlar.insert(0, "choy")      # 0-oʻringa qoʻshish
print(xaridlar)

xaridlar.extend(["guruch", "yogʻ"])   # boshqa roʻyxatni qoʻshish
print(xaridlar)
~~~

> 💡 {{append()}} — eng koʻp ishlatiladigan metod. Boʻsh roʻyxat yaratib, sikl ichida {{append()}} bilan toʻldirish — juda keng tarqalgan usul.

## Element oʻchirish

~~~python
royxat = ["a", "b", "c", "d", "e"]

royxat.remove("b")      # qiymati boʻyicha oʻchirish
print(royxat)

oxirgi = royxat.pop()   # oxirgisini olib tashlash va qaytarish
print("Olindi:", oxirgi, "| Qoldi:", royxat)

del royxat[0]           # indeks boʻyicha oʻchirish
print(royxat)

royxat.clear()          # hammasini oʻchirish
print(royxat)
~~~

## Roʻyxat boʻylab yurish

{{for}} sikli roʻyxatlar bilan ajoyib ishlaydi:

~~~python
ismlar = ["Ali", "Vali", "Laylo", "Sardor"]
for ism in ismlar:
    print("Salom,", ism)
~~~

Tartib raqami ham kerak boʻlsa — {{enumerate()}}:

~~~python
ismlar = ["Ali", "Vali", "Laylo", "Sardor"]
for i, ism in enumerate(ismlar, start=1):
    print(f"{i}. {ism}")
~~~

## Elementni tekshirish: in

~~~python
mehmonlar = ["Ali", "Vali", "Laylo"]
ism = "Laylo"
if ism in mehmonlar:
    print(ism, "roʻyxatda bor ✅")
else:
    print(ism, "roʻyxatda yoʻq ❌")
~~~

## Roʻyxatni sikl bilan toʻldirish

~~~python
kvadratlar = []
for i in range(1, 8):
    kvadratlar.append(i * i)
print(kvadratlar)
~~~

## Xulosa

- {{[a, b, c]}} — roʻyxat, elementlar 0 dan indekslanadi
- {{append()}}, {{insert()}}, {{extend()}} — qoʻshish
- {{remove()}}, {{pop()}}, {{del}}, {{clear()}} — oʻchirish
- {{for x in royxat:}} — har bir element boʻylab, {{enumerate()}} — raqami bilan
- {{x in royxat}} — element bormi?
`,
  quiz: [
    { q: R`{{["a", "b", "c"][1]}} nimaga teng?`, o: [R`{{"a"}}`, R`{{"b"}}`, R`{{"c"}}`, 'Xato beradi'], a: 1, e: 'Indekslar 0 dan: {{[0]}} — "a", {{[1]}} — "b".' },
    { q: 'Roʻyxat oxiriga element qoʻshadigan metod qaysi?', o: ['{{add()}}', '{{push()}}', '{{append()}}', '{{insert()}}'], a: 2, e: '{{append()}} — oxiriga qoʻshadi. {{insert()}} esa koʻrsatilgan oʻringa.' },
    { q: 'Bu kod nima chiqaradi?', code: R`a = [1, 2, 3]
a.append(4)
a.pop(0)
print(a)`, o: ['{{[1, 2, 3]}}', '{{[2, 3, 4]}}', '{{[1, 2, 3, 4]}}', '{{[1, 2, 4]}}'], a: 1, e: '{{append(4)}} → {{[1, 2, 3, 4]}}, {{pop(0)}} birinchi elementni olib tashlaydi → {{[2, 3, 4]}}.' },
    { q: '{{len([10, 20, [30, 40]])}} nimaga teng?', o: ['{{4}}', '{{3}}', '{{2}}', '{{100}}'], a: 1, e: 'Ichki roʻyxat {{[30, 40]}} — bitta element hisoblanadi.' }
  ],
  tasks: [{
    title: 'Xaridlar roʻyxati',
    text: R`Boʻsh {{xaridlar}} roʻyxatini yarating. {{append()}} bilan unga {{"non"}}, {{"sut"}} va {{"tuxum"}} ni qoʻshing. Keyin {{"sut"}} ni oʻchiring va roʻyxatni chiqaring:
~~~output
['non', 'tuxum']
~~~`,
    code: R`xaridlar = []
`,
    solution: R`xaridlar = []
xaridlar.append("non")
xaridlar.append("sut")
xaridlar.append("tuxum")
xaridlar.remove("sut")
print(xaridlar)`,
    hint: 'Har bir mahsulot uchun {{xaridlar.append(...)}}, oʻchirish uchun {{xaridlar.remove("sut")}}.',
    checks: [{ expect: "['non', 'tuxum']", test: R`
assert xaridlar == ["non", "tuxum"], "Oxirida roʻyxat {{['non', 'tuxum']}} boʻlishi kerak"
assert "append" in _kod, "{{append()}} metodidan foydalaning"
assert "remove" in _kod or "pop" in _kod or "del " in _kod, "{{\"sut\"}} ni roʻyxatdan oʻchiring"` }]
  }, {
    title: 'Ismlarni raqamlab chiqarish',
    text: R`Berilgan roʻyxatdagi ismlarni tartib raqami bilan chiqaring:
~~~output
1. Aziz
2. Malika
3. Javohir
4. Nilufar
~~~`,
    code: R`ismlar = ["Aziz", "Malika", "Javohir", "Nilufar"]
`,
    solution: R`ismlar = ["Aziz", "Malika", "Javohir", "Nilufar"]
for i, ism in enumerate(ismlar, start=1):
    print(f"{i}. {ism}")`,
    hint: '{{enumerate(ismlar, start=1)}} har bir elementni raqami bilan beradi.',
    checks: [{ expect: R`1. Aziz
2. Malika
3. Javohir
4. Nilufar`, test: R`assert "for" in _kod, "{{for}} siklidan foydalaning"` }]
  }]
});

// ============ 15. Roʻyxatlar bilan amallar ============
L.push({
  id: 'royxat-2', module: 4, minutes: 20,
  title: 'Roʻyxatlar bilan amallar',
  desc: 'sum, min, max, saralash, nusxa olish va ichma-ich roʻyxatlar.',
  tags: 'list sort sorted sum min max copy matritsa',
  body: R`
Roʻyxatlar bilan ishlashning kuchli vositalarini koʻrib chiqamiz — bular amaliyotda har kuni kerak boʻladi.

## sum, min, max, len

~~~python
baholar = [85, 92, 78, 95, 60, 88]
print("Eng yuqori:", max(baholar))
print("Eng past:", min(baholar))
print("Yigʻindi:", sum(baholar))
print("Soni:", len(baholar))
print("Oʻrtacha:", round(sum(baholar) / len(baholar), 1))
~~~

## Saralash: sort() va sorted()

~~~python
sonlar = [5, 2, 9, 1, 7]

yangi = sorted(sonlar)     # yangi saralangan roʻyxat qaytaradi
print("sorted:", yangi)
print("asl roʻyxat:", sonlar)   # oʻzgarmadi

sonlar.sort()              # roʻyxatning oʻzini saralaydi
print("sort:", sonlar)

sonlar.sort(reverse=True)  # kamayish tartibida
print("teskari:", sonlar)
~~~

> 📌 {{sorted(x)}} — **yangi** roʻyxat qaytaradi, asl roʻyxat oʻzgarmaydi. {{x.sort()}} esa asl roʻyxatni oʻzgartiradi va hech narsa qaytarmaydi ({{None}}).

Satrlar alifbo boʻyicha saralanadi:

~~~python
ismlar = ["Laylo", "Ali", "Sardor", "Bekzod"]
print(sorted(ismlar))
~~~

## Boshqa foydali metodlar

~~~python
r = [3, 1, 4, 1, 5, 9, 2, 6, 1]
print(r.count(1))      # 1 necha marta uchraydi
print(r.index(5))      # 5 qaysi indeksda
r.reverse()            # teskari tartibga
print(r)
~~~

## Roʻyxatlarni birlashtirish va takrorlash

~~~python
a = [1, 2, 3]
b = [4, 5]
print(a + b)
print([0] * 5)
~~~

## ⚠️ Nusxa olish tuzogʻi

Bu — yangi boshlovchilarning eng mashhur xatosi. Diqqat bilan qarang:

~~~python
a = [1, 2, 3]
b = a          # nusxa EMAS — bitta roʻyxatga ikkinchi nom!
b.append(4)
print("a:", a)  # a ham oʻzgardi!
~~~

{{b = a}} yangi roʻyxat yaratmaydi — ikkala nom **bitta** roʻyxatni koʻrsatadi. Haqiqiy nusxa uchun {{copy()}} yoki {{[:]}}:

~~~python
a = [1, 2, 3]
b = a.copy()
b.append(4)
print("a:", a)
print("b:", b)
~~~

## Ichma-ich roʻyxatlar (jadval)

Roʻyxat ichida roʻyxat — jadval yoki matritsa:

~~~python
jadval = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]
print(jadval[1])        # 2-qator
print(jadval[1][2])     # 2-qator, 3-ustun: 6

for qator in jadval:
    for son in qator:
        print(son, end=" ")
    print()
~~~

## Satr ↔ roʻyxat

~~~python
print(list("salom"))                 # satrni harflarga
soz_royxati = "bu juda oson".split()
print(soz_royxati)
print("-".join(soz_royxati))
~~~

## Xulosa

- {{sum()}}, {{min()}}, {{max()}}, {{len()}} — tez statistika
- {{sorted(x)}} — yangi roʻyxat, {{x.sort()}} — joyida saralash
- {{b = a}} nusxa emas! Nusxa: {{b = a.copy()}}
- {{jadval[i][j]}} — ichma-ich roʻyxatdan element olish
`,
  quiz: [
    { q: '{{sum([1, 2, 3, 4])}} nimaga teng?', o: ['{{4}}', '{{10}}', '{{24}}', '{{1234}}'], a: 1, e: '{{1 + 2 + 3 + 4 = 10}}.' },
    { q: 'Bu kod nima chiqaradi?', code: R`a = [3, 1, 2]
b = sorted(a)
print(a)`, o: ['{{[1, 2, 3]}}', '{{[3, 1, 2]}}', '{{None}}', '{{[3, 2, 1]}}'], a: 1, e: '{{sorted()}} asl roʻyxatni oʻzgartirmaydi, yangi roʻyxat qaytaradi.' },
    { q: 'Bu kod nima chiqaradi?', code: R`a = [1, 2]
b = a
b.append(3)
print(len(a))`, o: ['{{2}}', '{{3}}', 'Xato beradi', '{{1}}'], a: 1, e: '{{b = a}} — bitta roʻyxatga ikki nom. {{b}} ga qoʻshilgan narsa {{a}} da ham koʻrinadi.' },
    { q: '{{m = [[1, 2], [3, 4]]}} boʻlsa, {{m[1][0]}} nimaga teng?', o: ['{{1}}', '{{2}}', '{{3}}', '{{4}}'], a: 2, e: '{{m[1]}} — {{[3, 4]}}, uning {{[0]}} elementi — {{3}}.' }
  ],
  tasks: [{
    title: 'Musbat sonlarni ajratish',
    text: R`{{sonlar}} roʻyxatidagi faqat **musbat** (0 dan katta) sonlarni yangi {{musbat}} roʻyxatiga yigʻing, uni oʻsish tartibida saralang va chiqaring:
~~~output
[5, 7, 8, 12]
~~~`,
    code: R`sonlar = [5, -3, 8, 0, -1, 12, 7]
musbat = []
`,
    solution: R`sonlar = [5, -3, 8, 0, -1, 12, 7]
musbat = []
for son in sonlar:
    if son > 0:
        musbat.append(son)
musbat.sort()
print(musbat)`,
    hint: 'Sikl ichida {{if son > 0:}} boʻlsa {{musbat.append(son)}}. Oxirida {{musbat.sort()}}.',
    checks: [{ expect: '[5, 7, 8, 12]', test: R`assert musbat == [5, 7, 8, 12], "{{musbat}} roʻyxati {{[5, 7, 8, 12]}} boʻlishi kerak"
assert sonlar == [5, -3, 8, 0, -1, 12, 7], "Asl {{sonlar}} roʻyxatini oʻzgartirmang"` }]
  }, {
    title: 'Baholar statistikasi',
    text: R`Berilgan baholar roʻyxati uchun eng yuqori, eng past va oʻrtacha bahoni (1 xona kasrgacha yaxlitlab) chiqaring:
~~~output
Eng yuqori: 98
Eng past: 64
Oʻrtacha: 82.2
~~~`,
    code: R`baholar = [78, 98, 64, 85, 90, 78]
`,
    solution: R`baholar = [78, 98, 64, 85, 90, 78]
print("Eng yuqori:", max(baholar))
print("Eng past:", min(baholar))
print("Oʻrtacha:", round(sum(baholar) / len(baholar), 1))`,
    hint: 'Oʻrtacha = {{sum(baholar) / len(baholar)}}. Yaxlitlash: {{round(son, 1)}}.',
    checks: [{ expect: R`Eng yuqori: 98
Eng past: 64
Oʻrtacha: 82.2` }]
  }]
});

// ============ 16. Tuple ============
L.push({
  id: 'tuple', module: 4, minutes: 15,
  title: 'Kortejlar (tuple)',
  desc: 'Oʻzgarmas roʻyxatlar, ochish (unpacking) va bir nechta qiymatni qaytarish.',
  tags: 'tuple kortej unpacking ochish',
  body: R`
**Kortej** ({{tuple}}) — roʻyxatga juda oʻxshaydi, lekin bitta katta farqi bor: uni yaratgandan keyin **oʻzgartirib boʻlmaydi**.

## Tuple yaratish

Tuple oddiy qavslar {{( )}} bilan yoziladi:

~~~python
nuqta = (3, 5)
ranglar = ("qizil", "yashil", "koʻk")
sana = (2026, 11, 28)

print(nuqta[0])
print(ranglar[-1])
print(len(sana))
print(type(sana))
~~~

Indeks, kesish, {{len()}}, {{in}}, {{for}} — hammasi roʻyxatdagidek ishlaydi.

## Oʻzgartirib boʻlmaydi

~~~python
ranglar = ("qizil", "yashil", "koʻk")
ranglar[0] = "sariq"
~~~

## Nima uchun kerak?

- **Xavfsizlik** — oʻzgarmasligi kerak boʻlgan maʼlumotlar (koordinatalar, sana, sozlamalar) tasodifan buzilmaydi
- **Tezlik** — roʻyxatdan biroz tezroq va kam xotira oladi
- **Lugʻat kaliti** boʻla oladi (roʻyxat — yoʻq). Buni keyingi darsda koʻramiz

> ⚠️ Bitta elementli tuple yozishda vergul shart: {{(5,)}}. Vergulsiz {{(5)}} — bu shunchaki qavsdagi {{5}} soni.

~~~python
a = (5)
b = (5,)
print(type(a), type(b))
~~~

## Ochish (unpacking)

Tuple elementlarini bir vaqtning oʻzida alohida oʻzgaruvchilarga ajratish mumkin — bu juda qulay:

~~~python
talaba = ("Aziz", 20, "Toshkent")
ism, yosh, shahar = talaba
print(ism)
print(yosh)
print(shahar)
~~~

> 📌 Oʻzgaruvchilar soni elementlar soniga teng boʻlishi shart, aks holda {{ValueError}}.

{{*}} bilan "qolgan hammasi"ni bitta roʻyxatga yigʻish mumkin:

~~~python
birinchi, *qolganlar = [1, 2, 3, 4, 5]
print(birinchi)
print(qolganlar)
~~~

Eslaysizmi, qiymatlarni almashtirish {{a, b = b, a}}? Bu ham aslida tuple ochish!

## Funksiyadan bir nechta qiymat

{{divmod()}} funksiyasi boʻlinma va qoldiqni tuple sifatida qaytaradi:

~~~python
natija = divmod(17, 5)
print(natija)

butun, qoldiq = divmod(17, 5)
print("Butun qism:", butun, "| Qoldiq:", qoldiq)
~~~

## Tuple'lar roʻyxati

Amaliyotda koʻp uchraydi — masalan, talabalar va ularning ballari:

~~~python
talabalar = [("Ali", 85), ("Laylo", 97), ("Vali", 72)]
for ism, ball in talabalar:
    print(f"{ism}: {ball} ball")
~~~

## Xulosa

- {{(a, b, c)}} — tuple, oʻzgartirib boʻlmaydi
- Bitta elementli: {{(5,)}}
- {{x, y = (3, 5)}} — ochish (unpacking)
- {{for a, b in royxat:}} — tuple'lar roʻyxati boʻylab yurish
`,
  quiz: [
    { q: 'Tuple va roʻyxatning asosiy farqi nima?', o: ['Tuple faqat son saqlaydi', 'Tuple oʻzgartirib boʻlmaydi', 'Tuple tartibsiz', 'Farqi yoʻq'], a: 1, e: 'Tuple — oʻzgarmas (immutable). Yaratilgandan keyin elementlarini oʻzgartirib, qoʻshib yoki oʻchirib boʻlmaydi.' },
    { q: '{{type((5,))}} natijasi qanday?', o: ['{{int}}', '{{tuple}}', '{{list}}', 'Xato beradi'], a: 1, e: 'Vergul tufayli bu bitta elementli tuple.' },
    { q: 'Bu kod nima chiqaradi?', code: R`a, b, c = (10, 20, 30)
print(b)`, o: ['{{10}}', '{{20}}', '{{30}}', '{{(10, 20, 30)}}'], a: 1, e: 'Ochishda elementlar tartib bilan oʻzgaruvchilarga beriladi.' }
  ],
  tasks: [{
    title: 'Sanani ochish',
    text: R`{{sana}} kortejini {{yil}}, {{oy}}, {{kun}} oʻzgaruvchilariga **oching** va sanani quyidagi formatda chiqaring:
~~~output
28.11.2026
~~~`,
    code: R`sana = (2026, 11, 28)
`,
    solution: R`sana = (2026, 11, 28)
yil, oy, kun = sana
print(f"{kun}.{oy}.{yil}")`,
    hint: '{{yil, oy, kun = sana}}, keyin {{print(kun, oy, yil, sep=".")}} yoki f-satr.',
    checks: [{ expect: '28.11.2026', test: R`
assert "yil" in globals() and "oy" in globals() and "kun" in globals(), "{{yil}}, {{oy}}, {{kun}} oʻzgaruvchilarini yarating"
assert (yil, oy, kun) == (2026, 11, 28), "Kortejni toʻgʻri oching: {{yil, oy, kun = sana}}"` }]
  }]
});

// ============ 17. Lugʻatlar ============
L.push({
  id: 'lugat', module: 4, minutes: 25,
  title: 'Lugʻatlar (dict)',
  desc: 'Kalit–qiymat juftliklari: maʼlumotlarni nom bilan saqlash, get(), items() va soʻz sanash.',
  tags: 'dict dictionary lugat kalit qiymat key value items get',
  body: R`
Roʻyxatda elementlarga raqam (indeks) orqali murojaat qilamiz. Lekin baʼzan **nom** bilan murojaat qilish qulayroq: "talabaning ismi", "mahsulot narxi". Buning uchun **lugʻat** ({{dict}}) bor.

## Lugʻat yaratish

Lugʻat — **kalit: qiymat** juftliklari toʻplami. Jingalak qavslar {{{ }}} ichida yoziladi:

~~~python
talaba = {
    "ism": "Laylo",
    "yosh": 19,
    "kurs": 2,
    "shahar": "Buxoro"
}
print(talaba)
print(talaba["ism"])
print(talaba["yosh"])
~~~

Xuddi haqiqiy lugʻatdagidek: **soʻz** (kalit) orqali uning **maʼnosini** (qiymat) topamiz.

## Qoʻshish, oʻzgartirish, oʻchirish

~~~python
telefon = {"model": "Galaxy", "xotira": 128}

telefon["rang"] = "qora"        # yangi kalit — qoʻshiladi
telefon["xotira"] = 256         # mavjud kalit — yangilanadi
print(telefon)

del telefon["rang"]             # oʻchirish
print(telefon)

narx = telefon.pop("xotira")    # olib tashlash va qiymatni qaytarish
print(narx, telefon)
~~~

## Xavfsiz olish: get()

Mavjud boʻlmagan kalitga {{[ ]}} bilan murojaat qilsak — {{KeyError}}:

~~~python
talaba = {"ism": "Aziz", "yosh": 20}
print(talaba["telefon"])
~~~

{{get()}} esa xato bermaydi — kalit boʻlmasa {{None}} yoki siz bergan qiymatni qaytaradi:

~~~python
talaba = {"ism": "Aziz", "yosh": 20}
print(talaba.get("ism"))
print(talaba.get("telefon"))
print(talaba.get("telefon", "koʻrsatilmagan"))
~~~

## Lugʻat boʻylab yurish

~~~python
narxlar = {"non": 4000, "sut": 12000, "tuxum": 1500, "choy": 25000}

for mahsulot in narxlar:                # faqat kalitlar
    print(mahsulot)

print(list(narxlar.keys()))
print(list(narxlar.values()))

for mahsulot, narx in narxlar.items():  # kalit va qiymat birga
    print(f"{mahsulot:<8} {narx:>7,} soʻm")
~~~

> 💡 {{.items()}} — eng koʻp ishlatiladigan usul. U har safar {{(kalit, qiymat)}} juftligini beradi.

## Kalit bormi?

{{in}} lugʻatda **kalitlar** orasidan qidiradi:

~~~python
narxlar = {"non": 4000, "sut": 12000}
print("non" in narxlar)
print("go'sht" in narxlar)
~~~

## Amaliy misol: soʻzlarni sanash

Lugʻatlarning klassik vazifasi — nimanidir sanash:

~~~python
matn = "olma nok olma uzum nok olma anor"
sanoq = {}
for soz in matn.split():
    sanoq[soz] = sanoq.get(soz, 0) + 1
print(sanoq)

for soz, n in sanoq.items():
    print(soz, "—", n, "marta")
~~~

{{sanoq.get(soz, 0) + 1}} — "agar soʻz hali yoʻq boʻlsa 0 dan boshla, boʻlsa — bittaga oshir".

## Murakkab tuzilmalar

Lugʻat ichida roʻyxat, roʻyxat ichida lugʻat — haqiqiy dasturlarda maʼlumotlar shunday saqlanadi:

~~~python
talabalar = [
    {"ism": "Ali", "baholar": [5, 4, 5]},
    {"ism": "Laylo", "baholar": [5, 5, 5]},
    {"ism": "Vali", "baholar": [3, 4, 4]}
]
for t in talabalar:
    ortacha = sum(t["baholar"]) / len(t["baholar"])
    print(f"{t['ism']}: oʻrtacha {ortacha:.2f}")
~~~

## Xulosa

- {{{"kalit": qiymat}}} — lugʻat; kalitlar takrorlanmaydi
- {{d[kalit]}} — olish/oʻzgartirish/qoʻshish, {{del d[kalit]}} — oʻchirish
- {{d.get(kalit, standart)}} — xatosiz olish
- {{d.keys()}}, {{d.values()}}, {{d.items()}} — aylanib chiqish uchun
- {{kalit in d}} — kalit bormi?
`,
  quiz: [
    { q: R`{{d = {"a": 1, "b": 2} }} boʻlsa, {{d["b"]}} nimaga teng?`, o: ['{{1}}', '{{2}}', R`{{"b"}}`, 'Xato beradi'], a: 1, e: 'Kalit {{"b"}} ning qiymati — {{2}}.' },
    { q: 'Mavjud boʻlmagan kalitni xatosiz olish usuli qaysi?', o: ['{{d[kalit]}}', '{{d.get(kalit)}}', '{{d.find(kalit)}}', '{{d.key(kalit)}}'], a: 1, e: '{{get()}} kalit topilmasa {{None}} qaytaradi, xato bermaydi.' },
    { q: 'Bu kod nima chiqaradi?', code: R`d = {"x": 1}
d["x"] = 5
d["y"] = 2
print(len(d))`, o: ['{{1}}', '{{2}}', '{{3}}', '{{7}}'], a: 1, e: '{{"x"}} yangilandi (yangi kalit emas), {{"y"}} qoʻshildi — jami 2 ta kalit.' },
    { q: R`{{"sut" in {"non": 1, "sut": 2} }} natijasi qanday?`, o: ['{{True}}', '{{False}}', '{{2}}', 'Xato beradi'], a: 0, e: '{{in}} lugʻatning kalitlari orasidan qidiradi.' }
  ],
  tasks: [{
    title: 'Telefon kitobi',
    text: R`{{kontaktlar}} lugʻati ustida quyidagi amallarni bajaring:
1. {{"Laylo"}} ni {{"+998977778899"}} raqami bilan qoʻshing
2. {{"Ali"}} ning raqamini {{"+998900000000"}} ga oʻzgartiring
3. {{"Vali"}} ni oʻchiring

Oxirida lugʻatni chiqaring.`,
    code: R`kontaktlar = {
    "Ali": "+998901112233",
    "Vali": "+998935556677"
}
`,
    solution: R`kontaktlar = {
    "Ali": "+998901112233",
    "Vali": "+998935556677"
}
kontaktlar["Laylo"] = "+998977778899"
kontaktlar["Ali"] = "+998900000000"
del kontaktlar["Vali"]
print(kontaktlar)`,
    hint: 'Qoʻshish va oʻzgartirish bir xil yoziladi: {{kontaktlar["Laylo"] = "..."}}. Oʻchirish: {{del kontaktlar["Vali"]}}.',
    checks: [{ test: R`
assert "Vali" not in kontaktlar, "{{\"Vali\"}} lugʻatdan oʻchirilishi kerak"
assert kontaktlar.get("Laylo") == "+998977778899", "{{\"Laylo\"}} toʻgʻri raqam bilan qoʻshilmagan"
assert kontaktlar.get("Ali") == "+998900000000", "{{\"Ali\"}} ning raqami yangilanmagan"
assert len(kontaktlar) == 2, "Lugʻatda aynan 2 ta kontakt qolishi kerak"
assert "Laylo" in _chiqish, "Oxirida lugʻatni {{print()}} bilan chiqaring"` }]
  }, {
    title: 'Harflarni sanash',
    text: R`Foydalanuvchi soʻz kiritadi. Har bir harf necha marta uchrashini lugʻatda sanang va lugʻatni chiqaring. Masalan, {{alma}} uchun:
~~~output
{'a': 2, 'l': 1, 'm': 1}
~~~`,
    code: R`soz = input("Soʻz: ")
sanoq = {}
`,
    solution: R`soz = input("Soʻz: ")
sanoq = {}
for harf in soz:
    sanoq[harf] = sanoq.get(harf, 0) + 1
print(sanoq)`,
    hint: 'Har bir harf uchun: {{sanoq[harf] = sanoq.get(harf, 0) + 1}}.',
    checks: [
      { inputs: ['alma'], last: "{'a': 2, 'l': 1, 'm': 1}" },
      { inputs: ['kitob'], last: "{'k': 1, 'i': 1, 't': 1, 'o': 1, 'b': 1}" },
      { inputs: ['aaa'], last: "{'a': 3}" }
    ]
  }]
});

// ============ 18. Toʻplamlar ============
L.push({
  id: 'set', module: 4, minutes: 15,
  title: 'Toʻplamlar (set)',
  desc: 'Takrorlanmas elementlar: dublikatlarni olib tashlash va toʻplamlar ustida amallar.',
  tags: 'set toʻplam birlashma kesishma unique',
  body: R`
**Toʻplam** ({{set}}) — faqat **takrorlanmas** elementlardan iborat tartibsiz toʻplam. Matematikadagi toʻplamlar bilan bir xil.

## Toʻplam yaratish

~~~python
sonlar = {1, 2, 2, 3, 3, 3, 4}
print(sonlar)          # takrorlar avtomatik oʻchadi

ranglar = {"qizil", "yashil", "koʻk"}
print(len(ranglar))
print("qizil" in ranglar)
~~~

> ⚠️ Boʻsh toʻplam {{set()}} bilan yaratiladi. {{{}}} — bu boʻsh **lugʻat**, toʻplam emas!

> 📌 Toʻplam **tartibsiz** — elementlar siz yozgan tartibda chiqmasligi mumkin. Shuning uchun indeks ({{s[0]}}) ishlamaydi.

## Dublikatlarni olib tashlash

Toʻplamning eng mashhur ishlatilishi — roʻyxatdagi takroriy qiymatlarni oʻchirish:

~~~python
tashriflar = ["Ali", "Vali", "Ali", "Laylo", "Vali", "Ali"]
noyob = set(tashriflar)
print(noyob)
print("Nechta turli odam:", len(noyob))
print("Saralangan:", sorted(noyob))
~~~

## Qoʻshish va oʻchirish

~~~python
s = {1, 2, 3}
s.add(4)          # qoʻshish
s.add(2)          # allaqachon bor — hech narsa boʻlmaydi
print(s)
s.remove(1)       # oʻchirish (boʻlmasa — xato)
s.discard(100)    # oʻchirish (boʻlmasa ham xato bermaydi)
print(s)
~~~

## Toʻplamlar ustida amallar

| Amal | Belgi | Maʼnosi |
|---|---|---|
| Birlashma | {{a \| b}} | ikkalasidagi barcha elementlar |
| Kesishma | {{a & b}} | ikkalasida ham bor elementlar |
| Ayirma | {{a - b}} | {{a}} da bor, {{b}} da yoʻq |
| Simmetrik ayirma | {{a ^ b}} | faqat bittasida bor |

~~~python
futbol = {"Ali", "Vali", "Laylo", "Sardor"}
shaxmat = {"Vali", "Laylo", "Bekzod"}

print("Ikkalasiga ham:", futbol & shaxmat)
print("Hech boʻlmasa bittasiga:", futbol | shaxmat)
print("Faqat futbolga:", futbol - shaxmat)
print("Faqat bittasiga:", futbol ^ shaxmat)
~~~

## Qaysi tuzilmani tanlash kerak?

| Tuzilma | Yozilishi | Tartib | Oʻzgaradimi | Takror |
|---|---|---|---|---|
| Roʻyxat | {{[1, 2]}} | ✅ bor | ✅ ha | ✅ mumkin |
| Kortej | {{(1, 2)}} | ✅ bor | ❌ yoʻq | ✅ mumkin |
| Lugʻat | {{{"a": 1}}} | ✅ bor | ✅ ha | kalitlar ❌ |
| Toʻplam | {{{1, 2}}} | ❌ yoʻq | ✅ ha | ❌ mumkin emas |

## Xulosa

- {{{1, 2, 3}}} — toʻplam; takrorlar avtomatik oʻchadi, tartib yoʻq
- {{set(royxat)}} — dublikatlarni olib tashlash
- {{|}} birlashma, {{&}} kesishma, {{-}} ayirma, {{^}} simmetrik ayirma
- Boʻsh toʻplam: {{set()}}, {{{}}} emas!
`,
  quiz: [
    { q: '{{len({1, 1, 2, 2, 3})}} nimaga teng?', o: ['{{5}}', '{{3}}', '{{2}}', '{{1}}'], a: 1, e: 'Toʻplamda takrorlar qolmaydi: {{{1, 2, 3}}}.' },
    { q: '{{{1, 2, 3} & {2, 3, 4} }} natijasi qanday?', o: ['{{{1, 2, 3, 4}}}', '{{{2, 3}}}', '{{{1, 4}}}', '{{{1}}}'], a: 1, e: '{{&}} — kesishma: ikkala toʻplamda ham bor elementlar.' },
    { q: 'Boʻsh toʻplam qanday yaratiladi?', o: ['{{{}}}', '{{[]}}', '{{set()}}', '{{()}}'], a: 2, e: '{{{}}} — boʻsh lugʻat yaratadi. Boʻsh toʻplam faqat {{set()}} bilan.' }
  ],
  tasks: [{
    title: 'Ikkala toʻgaradakda ham',
    text: R`Ikki toʻgaradak aʼzolari roʻyxati berilgan. **Ikkalasiga ham** qatnashadigan oʻquvchilarni alifbo tartibida saralangan roʻyxat koʻrinishida {{ikkalasi}} oʻzgaruvchisiga saqlang va chiqaring:
~~~output
['Laylo', 'Malika', 'Vali']
~~~`,
    code: R`futbol = ["Ali", "Vali", "Laylo", "Sardor", "Malika", "Ali"]
shaxmat = ["Vali", "Bekzod", "Laylo", "Malika", "Vali"]
`,
    solution: R`futbol = ["Ali", "Vali", "Laylo", "Sardor", "Malika", "Ali"]
shaxmat = ["Vali", "Bekzod", "Laylo", "Malika", "Vali"]
ikkalasi = sorted(set(futbol) & set(shaxmat))
print(ikkalasi)`,
    hint: 'Roʻyxatlarni {{set()}} ga aylantiring, {{&}} bilan kesishmasini oling, {{sorted()}} bilan saralang.',
    checks: [{ expect: "['Laylo', 'Malika', 'Vali']", test: R`assert ikkalasi == ["Laylo", "Malika", "Vali"], "{{ikkalasi}} — saralangan roʻyxat boʻlishi kerak"` }]
  }]
});

// ============ 19. Funksiyalar ============
L.push({
  id: 'funksiya', module: 5, minutes: 25,
  title: 'Funksiyalar: def va return',
  desc: 'Oʻz funksiyalaringizni yaratish, parametrlar va natija qaytarish. print va return farqi.',
  tags: 'function def return parametr argument',
  body: R`
Siz allaqachon koʻp funksiyalardan foydalandingiz: {{print()}}, {{len()}}, {{input()}}. Endi **oʻz funksiyalaringizni** yaratamiz!

## Funksiya nima?

Funksiya — **nomlangan kod bloki**. Uni bir marta yozib, istalgancha chaqirish mumkin. Bu kodni qisqartiradi, tartibga soladi va takrorlanishdan qutqaradi.

~~~python
def salomlash():
    print("Assalomu alaykum!")
    print("Xush kelibsiz! 👋")

salomlash()
salomlash()
~~~

- {{def}} — "define" (aniqlash) soʻzidan; funksiya yaratadi
- {{salomlash}} — funksiya nomi (oʻzgaruvchilar kabi qoidalar)
- {{()}} va {{:}} — majburiy
- Ichidagi kod 4 ta boʻsh joy bilan suriladi

> 📌 {{def}} faqat funksiyani **yaratadi**, ishga tushirmaydi. Funksiya nomini qavs bilan yozganingizda — {{salomlash()}} — u bajariladi.

## Parametrlar

Funksiyaga maʼlumot berish uchun **parametrlar** ishlatiladi:

~~~python
def salomlash(ism):
    print(f"Salom, {ism}! 👋")

salomlash("Ali")
salomlash("Laylo")
salomlash("Sardor")
~~~

Bir nechta parametr:

~~~python
def tanishtir(ism, yosh, shahar):
    print(f"{ism}, {yosh} yosh, {shahar}dan")

tanishtir("Aziz", 20, "Toshkent")
tanishtir("Malika", 18, "Samarqand")
~~~

> 💡 Atamalar: funksiya **yaratilganda** qavs ichidagi nomlar — **parametr** ({{ism}}), funksiya **chaqirilganda** beriladigan qiymatlar — **argument** ({{"Ali"}}).

## return — natija qaytarish

Koʻpincha funksiya natijani ekranga chiqarmasdan, **qaytarishi** kerak — shunda natijadan keyin foydalanish mumkin:

~~~python
def kvadrat(x):
    return x * x

natija = kvadrat(5)
print(natija)
print(kvadrat(3) + kvadrat(4))
print(kvadrat(kvadrat(2)))
~~~

## print va return — eng muhim farq!

~~~python
def qoshish_print(a, b):
    print(a + b)

def qoshish_return(a, b):
    return a + b

x = qoshish_print(2, 3)
y = qoshish_return(2, 3)
print("x =", x)
print("y =", y)
~~~

{{print}} natijani faqat **ekranga** chiqaradi — funksiya hech narsa qaytarmaydi ({{None}}). {{return}} esa natijani **qaytaradi** — uni oʻzgaruvchiga saqlash, hisoblashda ishlatish mumkin.

> 🎯 Qoida: funksiya hisoblash qilsa — {{return}} ishlating. Natijani chiqarish — funksiyani chaqirgan joyning ishi.

## return funksiyani toʻxtatadi

{{return}} bajarilishi bilan funksiya darhol tugaydi. Buni shartlar bilan ishlatish qulay:

~~~python
def baho(ball):
    if ball >= 90:
        return "Aʼlo"
    if ball >= 70:
        return "Yaxshi"
    if ball >= 50:
        return "Qoniqarli"
    return "Qoniqarsiz"

for b in [95, 75, 55, 30]:
    print(b, "→", baho(b))
~~~

## Funksiya funksiyani chaqiradi

~~~python
def kvadrat(x):
    return x * x

def gipotenuza(a, b):
    return (kvadrat(a) + kvadrat(b)) ** 0.5

print(gipotenuza(3, 4))
print(gipotenuza(5, 12))
~~~

## Hujjatlash (docstring)

Funksiya boshida uch qoʻshtirnoq ichida uning nima qilishini yozish yaxshi odat:

~~~python
def tub_mi(n):
    """n tub son boʻlsa True, aks holda False qaytaradi."""
    if n < 2:
        return False
    for i in range(2, n):
        if n % i == 0:
            return False
    return True

print([x for x in range(1, 30) if tub_mi(x)])
print(tub_mi.__doc__)
~~~

## Xulosa

- {{def nom(parametrlar):}} — funksiya yaratish
- {{nom(argumentlar)}} — funksiyani chaqirish
- {{return}} — natijani qaytaradi va funksiyani toʻxtatadi
- {{return}} boʻlmasa, funksiya {{None}} qaytaradi
- {{print}} — ekranga, {{return}} — chaqirgan joyga
`,
  quiz: [
    { q: 'Funksiya qaysi kalit soʻz bilan yaratiladi?', o: ['{{function}}', '{{def}}', '{{func}}', '{{fn}}'], a: 1, e: '{{def}} — "define" (aniqlash) soʻzidan.' },
    { q: 'Bu kod nima chiqaradi?', code: R`def f(x):
    return x * 2

print(f(3) + 1)`, o: ['{{7}}', '{{8}}', '{{6}}', '{{x * 2 + 1}}'], a: 0, e: '{{f(3)}} → {{6}}, keyin {{6 + 1 = 7}}.' },
    { q: 'Bu kod nima chiqaradi?', code: R`def f(x):
    print(x * 2)

y = f(3)
print(y)`, o: ['{{6}} va {{6}}', '{{6}} va {{None}}', 'Faqat {{6}}', 'Xato beradi'], a: 1, e: '{{f(3)}} ekranga {{6}} chiqaradi, lekin hech narsa qaytarmaydi — {{y}} ga {{None}} yoziladi.' },
    { q: '{{return}} dan keyingi qatorlar...', o: ['Bajariladi', 'Bajarilmaydi — funksiya tugaydi', 'Xato beradi', 'Ikki marta bajariladi'], a: 1, e: '{{return}} funksiyani darhol tugatadi.' }
  ],
  tasks: [{
    title: 'Juft yoki toq funksiyasi',
    text: R`{{juft_toq(n)}} funksiyasini yozing. U {{n}} juft boʻlsa {{"juft"}}, toq boʻlsa {{"toq"}} matnini **qaytarsin** ({{print}} emas, {{return}}!).

~~~pycode
juft_toq(4)   # → "juft"
juft_toq(7)   # → "toq"
~~~`,
    code: R`def juft_toq(n):
    # kodingizni yozing
    pass


print(juft_toq(4))
print(juft_toq(7))
`,
    solution: R`def juft_toq(n):
    if n % 2 == 0:
        return "juft"
    return "toq"


print(juft_toq(4))
print(juft_toq(7))`,
    hint: '{{pass}} ni oʻchirib, oʻrniga {{if n % 2 == 0: return "juft"}} va {{return "toq"}} yozing.',
    checks: [{ test: R`
assert "juft_toq" in globals(), "{{juft_toq}} funksiyasi topilmadi"
for _n, _j in [(4, "juft"), (7, "toq"), (0, "juft"), (13, "toq"), (100, "juft")]:
    _r = juft_toq(_n)
    assert _r is not None, "Funksiya hech narsa qaytarmayapti — {{return}} yozing ({{print}} emas)"
    assert _r == _j, "{{juft_toq(%r)}} natijasi {{%r}} boʻlishi kerak, siznikida {{%r}}" % (_n, _j, _r)` }]
  }, {
    title: 'Eng kattasini qaytaruvchi funksiya',
    text: R`{{eng_katta(a, b, c)}} funksiyasini yozing — u uchta sonning eng kattasini **qaytarsin**. {{max()}} ishlatmang.`,
    code: R`def eng_katta(a, b, c):
    pass


print(eng_katta(3, 9, 5))
`,
    solution: R`def eng_katta(a, b, c):
    natija = a
    if b > natija:
        natija = b
    if c > natija:
        natija = c
    return natija


print(eng_katta(3, 9, 5))`,
    hint: 'Avval {{natija = a}} deb oling. Keyin {{b}} va {{c}} ni u bilan solishtirib, kattaroq boʻlsa — {{natija}} ni yangilang.',
    checks: [{ test: R`
assert "max(" not in _kod, "{{max()}} ishlatmang"
for _a in [(3, 9, 5), (10, 2, 7), (1, 4, 8), (5, 5, 5), (-1, -7, -3)]:
    _r = eng_katta(*_a)
    assert _r == max(_a), "{{eng_katta%s}} natijasi {{%s}} boʻlishi kerak, siznikida {{%s}}" % (_a, max(_a), _r)` }]
  }]
});

// ============ 20. Parametrlar chuqurroq ============
L.push({
  id: 'funksiya-2', module: 5, minutes: 20,
  title: 'Parametrlar: standart qiymat, *args, **kwargs',
  desc: 'Standart qiymatlar, nomli argumentlar, ixtiyoriy sondagi argumentlar va oʻzgaruvchilar sohasi.',
  tags: 'function default args kwargs scope global lokal rekursiya',
  body: R`
Funksiyalarni yanada moslashuvchan qilish usullarini oʻrganamiz.

## Standart (default) qiymatlar

Parametrga oldindan qiymat berib qoʻyish mumkin. Argument berilmasa — shu qiymat ishlatiladi:

~~~python
def salomlash(ism, salom="Salom"):
    print(f"{salom}, {ism}!")

salomlash("Ali")
salomlash("Vali", "Assalomu alaykum")
salomlash("Laylo", "Xayrli tong")
~~~

> 📌 Standart qiymatli parametrlar har doim oddiy parametrlardan **keyin** yoziladi.

## Nomli argumentlar

Argumentlarni nomi bilan bersangiz, tartibi muhim emas — kod ham tushunarliroq boʻladi:

~~~python
def buyurtma(taom, soni=1, ichimlik="choy"):
    print(f"{soni} ta {taom} va {ichimlik}")

buyurtma("osh")
buyurtma("manti", 5)
buyurtma("somsa", ichimlik="kola", soni=3)
~~~

Siz buni allaqachon ishlatgansiz: {{print("a", "b", sep="-")}} — bu yerda {{sep}} nomli argument!

## *args — istalgancha argument

Parametr oldidagi {{*}} cheksiz sondagi argumentlarni **tuple** sifatida yigʻadi:

~~~python
def yigindi(*sonlar):
    print("Berildi:", sonlar)
    jami = 0
    for s in sonlar:
        jami += s
    return jami

print(yigindi(1, 2))
print(yigindi(1, 2, 3, 4, 5))
print(yigindi())
~~~

## **kwargs — istalgancha nomli argument

{{**}} esa nomli argumentlarni **lugʻat** sifatida yigʻadi:

~~~python
def profil(ism, **malumot):
    print(f"👤 {ism}")
    for kalit, qiymat in malumot.items():
        print(f"   {kalit}: {qiymat}")

profil("Aziz", yosh=20, shahar="Toshkent", kasb="dasturchi")
~~~

## Oʻzgaruvchilar sohasi (scope)

Funksiya **ichida** yaratilgan oʻzgaruvchi faqat shu funksiya ichida mavjud — u **lokal** oʻzgaruvchi:

~~~python
def hisobla():
    natija = 42
    print("Ichkarida:", natija)

hisobla()
print("Tashqarida:", natija)
~~~

Funksiya ichida tashqaridagi oʻzgaruvchi bilan bir xil nomli oʻzgaruvchi yaratilsa, bu — **boshqa** oʻzgaruvchi:

~~~python
x = 10

def f():
    x = 5
    print("f ichida x =", x)

f()
print("Tashqarida x =", x)
~~~

> 💡 Funksiyaga maʼlumotni **parametr** orqali bering va natijani **return** bilan oling. Tashqi oʻzgaruvchilarni funksiya ichidan oʻzgartirish ({{global}}) — yomon odat, chunki kodni chalkashtirib yuboradi.

## Bir nechta qiymat qaytarish

{{return}} vergul bilan bir nechta qiymat qaytarishi mumkin — aslida bu tuple:

~~~python
def statistika(sonlar):
    return min(sonlar), max(sonlar), sum(sonlar) / len(sonlar)

kichik, katta, ortacha = statistika([4, 8, 15, 16, 23, 42])
print("Eng kichik:", kichik)
print("Eng katta:", katta)
print("Oʻrtacha:", ortacha)
~~~

## Rekursiya — oʻzini chaqiruvchi funksiya

Funksiya oʻzini-oʻzi chaqirishi mumkin. Masalan, faktorial: {{5! = 5 × 4 × 3 × 2 × 1}}:

~~~python
def faktorial(n):
    if n <= 1:          # toʻxtash sharti — juda muhim!
        return 1
    return n * faktorial(n - 1)

for i in range(1, 8):
    print(f"{i}! = {faktorial(i)}")
~~~

> ⚠️ Rekursiyada har doim **toʻxtash sharti** boʻlishi kerak, aks holda funksiya oʻzini cheksiz chaqiradi va {{RecursionError}} chiqadi.

## Xulosa

- {{def f(a, b=5):}} — {{b}} ning standart qiymati bor
- {{f(b=1, a=2)}} — nomli argumentlar, tartib muhim emas
- {{*args}} → tuple, {{**kwargs}} → lugʻat
- Funksiya ichidagi oʻzgaruvchilar — lokal, tashqarida koʻrinmaydi
- {{return a, b}} — bir nechta qiymat qaytarish
`,
  quiz: [
    { q: 'Bu kod nima chiqaradi?', code: R`def f(a, b=10):
    return a + b

print(f(5))`, o: ['{{5}}', '{{15}}', 'Xato beradi', '{{10}}'], a: 1, e: '{{b}} berilmadi — standart qiymati {{10}} ishlatiladi: {{5 + 10 = 15}}.' },
    { q: '{{def f(*sonlar):}} funksiyasida {{sonlar}} qaysi turda boʻladi?', o: ['{{list}}', '{{tuple}}', '{{dict}}', '{{int}}'], a: 1, e: '{{*args}} argumentlarni tuple sifatida yigʻadi. {{**kwargs}} esa — lugʻat.' },
    { q: 'Bu kod nima chiqaradi?', code: R`x = 1
def f():
    x = 2
f()
print(x)`, o: ['{{1}}', '{{2}}', 'Xato beradi', '{{None}}'], a: 0, e: 'Funksiya ichidagi {{x}} — lokal, u tashqaridagi {{x}} ga taʼsir qilmaydi.' }
  ],
  tasks: [{
    title: 'Oʻrtacha qiymat',
    text: R`{{ortacha(*sonlar)}} funksiyasini yozing. U istalgancha son qabul qilib, ularning oʻrtachasini **qaytarsin**. Hech qanday son berilmasa — {{0}} qaytarsin.

~~~pycode
ortacha(2, 4, 6)     # → 4.0
ortacha(5)           # → 5.0
ortacha()            # → 0
~~~`,
    code: R`def ortacha(*sonlar):
    pass


print(ortacha(2, 4, 6))
print(ortacha())
`,
    solution: R`def ortacha(*sonlar):
    if len(sonlar) == 0:
        return 0
    return sum(sonlar) / len(sonlar)


print(ortacha(2, 4, 6))
print(ortacha())`,
    hint: 'Avval {{len(sonlar) == 0}} holatini tekshiring (nolga boʻlmaslik uchun!), keyin {{sum(sonlar) / len(sonlar)}} qaytaring.',
    checks: [{ test: R`
assert ortacha(2, 4, 6) == 4, "{{ortacha(2, 4, 6)}} → {{4.0}} boʻlishi kerak"
assert ortacha(5) == 5, "{{ortacha(5)}} → {{5.0}} boʻlishi kerak"
assert ortacha(1, 2) == 1.5, "{{ortacha(1, 2)}} → {{1.5}} boʻlishi kerak"
assert ortacha() == 0, "Son berilmasa {{0}} qaytarilishi kerak"` }]
  }, {
    title: 'Narxni hisoblash',
    text: R`{{narx_hisobla(narx, soni=1, chegirma=0)}} funksiyasini yozing. U jami summani qaytarsin: {{narx * soni}}, keyin chegirma foizi ayirilsin. Masalan, {{narx_hisobla(10000, 3, chegirma=10)}} → {{27000.0}} (30 000 dan 10% chegirma).`,
    code: R`def narx_hisobla(narx, soni=1, chegirma=0):
    pass


print(narx_hisobla(10000, 3, chegirma=10))
`,
    solution: R`def narx_hisobla(narx, soni=1, chegirma=0):
    jami = narx * soni
    return jami - jami * chegirma / 100


print(narx_hisobla(10000, 3, chegirma=10))`,
    hint: 'Avval {{jami = narx * soni}}, keyin {{return jami - jami * chegirma / 100}}.',
    checks: [{ test: R`
assert narx_hisobla(10000, 3, chegirma=10) == 27000, "{{narx_hisobla(10000, 3, chegirma=10)}} → {{27000}}"
assert narx_hisobla(5000) == 5000, "{{narx_hisobla(5000)}} → {{5000}} (soni=1, chegirma yoʻq)"
assert narx_hisobla(2000, 5) == 10000, "{{narx_hisobla(2000, 5)}} → {{10000}}"
assert narx_hisobla(100, chegirma=50) == 50, "{{narx_hisobla(100, chegirma=50)}} → {{50}}"` }]
  }]
});

// ============ 21. lambda ============
L.push({
  id: 'lambda', module: 5, minutes: 15,
  title: 'lambda, map, filter va sorted(key=)',
  desc: 'Bir qatorlik funksiyalar va ularni saralash, filtrlash, aylantirishda ishlatish.',
  tags: 'lambda map filter sorted key anonim funksiya',
  body: R`
Baʼzan funksiya shunchalik kichik boʻladiki, uni alohida {{def}} bilan yozish ortiqcha. Bunday hollarda **lambda** ishlatiladi.

## lambda — bir qatorlik funksiya

~~~python
# Oddiy funksiya
def kvadrat(x):
    return x ** 2

# Xuddi shu narsa — lambda bilan
kvadrat2 = lambda x: x ** 2

print(kvadrat(6))
print(kvadrat2(6))

qoshish = lambda a, b: a + b
print(qoshish(3, 4))
~~~

Tuzilishi: {{lambda parametrlar: ifoda}}. Ifoda natijasi avtomatik qaytariladi ({{return}} yozilmaydi).

## sorted() va key=

lambda'ning eng koʻp ishlatiladigan joyi — **saralash mezoni**ni berish:

~~~python
talabalar = [("Ali", 85), ("Laylo", 97), ("Vali", 72), ("Sardor", 90)]

# Ball boʻyicha (tuple'ning 1-elementi)
print(sorted(talabalar, key=lambda t: t[1]))

# Ball boʻyicha, kamayish tartibida
reyting = sorted(talabalar, key=lambda t: t[1], reverse=True)
for orin, (ism, ball) in enumerate(reyting, 1):
    print(f"{orin}-oʻrin: {ism} ({ball})")
~~~

{{key=}} ga funksiya beriladi — Python har bir elementni shu funksiyadan oʻtkazib, natijasi boʻyicha saralaydi. Tayyor funksiyalar ham ishlaydi:

~~~python
sozlar = ["dasturlash", "py", "kod", "python", "AI"]
print(sorted(sozlar, key=len))           # uzunligi boʻyicha
print(sorted(sozlar, key=str.lower))     # katta-kichik harfga qaramay
print(max(sozlar, key=len))              # eng uzun soʻz
~~~

## map() — har bir elementga funksiya

~~~python
sonlar = [1, 2, 3, 4, 5]
kvadratlar = list(map(lambda x: x * x, sonlar))
print(kvadratlar)

matnlar = ["10", "20", "30"]
print(list(map(int, matnlar)))      # matnlarni songa
~~~

## filter() — shart boʻyicha tanlash

~~~python
sonlar = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
juftlar = list(filter(lambda x: x % 2 == 0, sonlar))
print(juftlar)
~~~

> 💡 Amaliyotda {{map}} va {{filter}} oʻrniga koʻpincha **list comprehension** ishlatiladi — uni 6-boʻlimda oʻrganamiz. Lekin {{sorted(key=lambda ...)}} — juda keng tarqalgan, albatta eslab qoling!

## Funksiya — bu ham qiymat

Pythonda funksiyani oʻzgaruvchiga saqlash, roʻyxatga solish, boshqa funksiyaga berish mumkin:

~~~python
def ikki_baravar(x):
    return x * 2

def qolla(f, qiymat):
    return f(qiymat)

print(qolla(ikki_baravar, 21))
print(qolla(lambda x: x - 1, 100))
print(qolla(len, "Salom"))
~~~

## Xulosa

- {{lambda x: ifoda}} — kichik nomsiz funksiya
- {{sorted(royxat, key=lambda x: ...)}} — oʻz mezoningiz boʻyicha saralash
- {{map(f, royxat)}} — har bir elementni oʻzgartirish
- {{filter(shart, royxat)}} — mos elementlarni tanlash
`,
  quiz: [
    { q: '{{(lambda x: x + 10)(5)}} nimaga teng?', o: ['{{5}}', '{{10}}', '{{15}}', 'Xato beradi'], a: 2, e: 'lambda yaratilib, darhol {{5}} bilan chaqirildi: {{5 + 10 = 15}}.' },
    { q: R`{{sorted(["ccc", "a", "bb"], key=len)}} natijasi qanday?`, o: [R`{{['a', 'bb', 'ccc']}}`, R`{{['ccc', 'bb', 'a']}}`, R`{{['a', 'ccc', 'bb']}}`, R`{{['bb', 'a', 'ccc']}}`], a: 0, e: 'Soʻzlar uzunligi boʻyicha saralandi: 1, 2, 3.' },
    { q: '{{list(filter(lambda x: x > 2, [1, 2, 3, 4]))}} natijasi qanday?', o: ['{{[1, 2]}}', '{{[3, 4]}}', '{{[True, True]}}', '{{[2, 3, 4]}}'], a: 1, e: 'Faqat {{x > 2}} sharti bajariladigan elementlar qoladi.' }
  ],
  tasks: [{
    title: 'Uzunlik boʻyicha saralash',
    text: R`{{sozlar}} roʻyxatini soʻzlar **uzunligi** boʻyicha (qisqasidan uzuniga) saralab, {{natija}} oʻzgaruvchisiga saqlang va chiqaring:
~~~output
['py', 'kod', 'python', 'dasturlash']
~~~`,
    code: R`sozlar = ["dasturlash", "py", "kod", "python"]
`,
    solution: R`sozlar = ["dasturlash", "py", "kod", "python"]
natija = sorted(sozlar, key=len)
print(natija)`,
    hint: '{{sorted(sozlar, key=len)}} — {{len}} funksiyasi har bir soʻzning uzunligini qaytaradi.',
    checks: [{ expect: "['py', 'kod', 'python', 'dasturlash']", test: R`assert natija == ["py", "kod", "python", "dasturlash"], "{{natija}} toʻgʻri saralanmagan"` }]
  }, {
    title: 'Mahsulotlarni narx boʻyicha saralash',
    text: R`Mahsulotlar {{(nom, narx)}} koʻrinishida berilgan. Ularni narxi boʻyicha **qimmatidan arzoniga** saralab, {{saralangan}} oʻzgaruvchisiga saqlang va har birini chiqaring:
~~~output
telefon 3500000
quloqchin 250000
gʻilof 50000
~~~`,
    code: R`mahsulotlar = [("quloqchin", 250000), ("telefon", 3500000), ("gʻilof", 50000)]
`,
    solution: R`mahsulotlar = [("quloqchin", 250000), ("telefon", 3500000), ("gʻilof", 50000)]
saralangan = sorted(mahsulotlar, key=lambda m: m[1], reverse=True)
for nom, narx in saralangan:
    print(nom, narx)`,
    hint: '{{sorted(mahsulotlar, key=lambda m: m[1], reverse=True)}}, keyin {{for nom, narx in saralangan:}}.',
    checks: [{ expect: R`telefon 3500000
quloqchin 250000
gʻilof 50000`, test: R`assert saralangan[0][0] == "telefon" and saralangan[-1][0] == "gʻilof", "{{saralangan}} qimmatidan arzoniga saralanishi kerak"` }]
  }]
});

// ============ 22. Modullar ============
L.push({
  id: 'modullar', module: 5, minutes: 20,
  title: 'Modullar: math, random, datetime',
  desc: 'Tayyor kutubxonalardan foydalanish: import, math, random, datetime va pip.',
  tags: 'import module math random datetime pip kutubxona',
  body: R`
Python bilan birga yuzlab tayyor **modullar** keladi — ular "batareyalar bilan birga" deyiladi. Modul — tayyor funksiyalar toʻplami. Gʻildirakni qaytadan ixtiro qilish shart emas!

## import

~~~python
import math

print(math.sqrt(16))        # kvadrat ildiz
print(math.pi)              # π soni
print(math.ceil(4.2))       # yuqoriga yaxlitlash: 5
print(math.floor(4.8))      # pastga yaxlitlash: 4
print(math.factorial(5))    # 5! = 120
print(math.gcd(48, 36))     # EKUB: 12
~~~

Modul funksiyalari {{modul.funksiya()}} koʻrinishida chaqiriladi.

## from ... import va as

~~~python
from math import sqrt, pi     # faqat keraklilarini
print(sqrt(25))
print(pi)

import math as m              # qisqa nom berish
print(m.sqrt(81))
~~~

## random — tasodifiy sonlar

Oʻyinlar, testlar, tasodifiy tanlov uchun:

~~~python
import random

print(random.randint(1, 6))                         # 1 dan 6 gacha butun son (zar)
print(random.random())                              # 0 va 1 orasida kasr son
print(random.choice(["tosh", "qaychi", "qogʻoz"]))  # roʻyxatdan bittasi

kartalar = [1, 2, 3, 4, 5]
random.shuffle(kartalar)                            # aralashtirish
print(kartalar)
print(random.sample(range(1, 50), 6))               # 6 ta turli son (lotereya)
~~~

Har safar ishga tushirganda natija boshqacha boʻladi — sinab koʻring!

## datetime — sana va vaqt

~~~python
from datetime import date, datetime

bugun = date.today()
print("Bugun:", bugun)
print("Yil:", bugun.year, "| Oy:", bugun.month, "| Kun:", bugun.day)

tugilgan = date(2005, 3, 21)
farq = bugun - tugilgan
print("Yashagan kunlar:", farq.days)

hozir = datetime.now()
print(hozir.strftime("%d.%m.%Y %H:%M"))
~~~

## Boshqa foydali modullar

| Modul | Vazifasi |
|---|---|
| {{math}} | matematik funksiyalar |
| {{random}} | tasodifiy sonlar |
| {{datetime}} | sana va vaqt |
| {{json}} | JSON formatdagi maʼlumotlar bilan ishlash |
| {{os}} | fayllar va papkalar bilan ishlash |
| {{statistics}} | oʻrtacha, mediana va h.k. |
| {{collections}} | qoʻshimcha maʼlumot tuzilmalari ({{Counter}} va b.) |

~~~python
import statistics
from collections import Counter

baholar = [5, 4, 5, 3, 5, 4, 4, 5]
print("Oʻrtacha:", statistics.mean(baholar))
print("Mediana:", statistics.median(baholar))
print("Eng koʻp:", statistics.mode(baholar))
print(Counter(baholar))
~~~

## Oʻz modulingiz

Har qanday {{.py}} fayl — modul! Masalan, {{yordamchi.py}} faylida funksiya yozsangiz, uni boshqa fayldan chaqirish mumkin:

~~~pycode
# yordamchi.py fayli
def salom(ism):
    return f"Salom, {ism}!"
~~~

~~~pycode
# main.py fayli (xuddi shu papkada)
import yordamchi
print(yordamchi.salom("Ali"))
~~~

## pip — tashqi kutubxonalar

Python bilan kelmaydigan minglab kutubxonalar bor (masalan, Telegram bot uchun {{aiogram}}, veb uchun {{django}}). Ular kompyuterda terminal orqali **pip** bilan oʻrnatiladi:

~~~bash
pip install requests
pip install aiogram
~~~

## Xulosa

- {{import modul}} → {{modul.funksiya()}}
- {{from modul import funksiya}} → {{funksiya()}}
- {{math}} — matematika, {{random}} — tasodif, {{datetime}} — sana/vaqt
- Har bir {{.py}} fayl — modul; tashqi kutubxonalar — {{pip install}}
`,
  quiz: [
    { q: '{{math.sqrt(49)}} nimaga teng?', o: ['{{7}}', '{{7.0}}', '{{49}}', '{{2401}}'], a: 1, e: '{{sqrt}} — kvadrat ildiz, natija {{float}} boʻladi.' },
    { q: '{{random.randint(1, 3)}} qaysi qiymatlarni berishi mumkin?', o: ['Faqat 1 va 2', '1, 2 va 3', '0, 1, 2, 3', 'Istalgan kasr son'], a: 1, e: '{{randint(a, b)}} — {{range()}} dan farqli oʻlaroq, ikkala chegarani ham oʻz ichiga oladi.' },
    { q: '{{from math import pi}} dan keyin {{pi}} ga qanday murojaat qilinadi?', o: ['{{math.pi}}', '{{pi}}', '{{math(pi)}}', '{{import pi}}'], a: 1, e: '{{from ... import}} bilan olingan nomlar toʻgʻridan-toʻgʻri ishlatiladi.' }
  ],
  tasks: [{
    title: 'Gipotenuza',
    text: R`{{math}} modulidan foydalanib, {{gipotenuza(a, b)}} funksiyasini yozing. U toʻgʻri burchakli uchburchak katetlari {{a}} va {{b}} boʻyicha gipotenuzani qaytarsin: {{√(a² + b²)}}.

~~~pycode
gipotenuza(3, 4)    # → 5.0
gipotenuza(5, 12)   # → 13.0
~~~`,
    code: R`import math

def gipotenuza(a, b):
    pass


print(gipotenuza(3, 4))
`,
    solution: R`import math

def gipotenuza(a, b):
    return math.sqrt(a ** 2 + b ** 2)


print(gipotenuza(3, 4))`,
    hint: '{{return math.sqrt(a ** 2 + b ** 2)}}',
    checks: [{ test: R`
assert gipotenuza(3, 4) == 5, "{{gipotenuza(3, 4)}} → {{5.0}}"
assert gipotenuza(5, 12) == 13, "{{gipotenuza(5, 12)}} → {{13.0}}"
assert abs(gipotenuza(1, 1) - 1.41421356) < 0.0001, "{{gipotenuza(1, 1)}} → {{1.414...}}"` }]
  }, {
    title: 'Zar tashlash',
    text: R`{{random}} modulidan foydalanib, {{zar()}} funksiyasini yozing. U har safar **1 dan 6 gacha** tasodifiy butun son qaytarsin.`,
    code: R`import random

def zar():
    pass


for i in range(5):
    print("Zar:", zar())
`,
    solution: R`import random

def zar():
    return random.randint(1, 6)


for i in range(5):
    print("Zar:", zar())`,
    hint: '{{random.randint(1, 6)}} — 1 dan 6 gacha (ikkalasi ham kiradi).',
    checks: [{ test: R`
_n = [zar() for _ in range(600)]
assert all(isinstance(x, int) for x in _n), "{{zar()}} butun son qaytarishi kerak"
assert min(_n) >= 1 and max(_n) <= 6, "Qiymatlar 1 dan 6 gacha boʻlishi kerak"
assert len(set(_n)) == 6, "Barcha qiymatlar (1–6) chiqishi kerak — tasodifiy son qaytaryapsizmi?"` }]
  }]
});
})();
