/* 2-boʻlim: Satrlar va qarorlar · 3-boʻlim: Sikllar */
(() => {
const R = String.raw;
const L = window.LESSONS = window.LESSONS || [];

// ============ 7. Satrlar ============
L.push({
  id: 'satrlar', module: 2, minutes: 20,
  title: 'Satrlar: indeks va kesish',
  desc: 'Matn bilan ishlash: birlashtirish, takrorlash, len(), indekslar va kesish (slicing).',
  tags: 'string str matn slicing indeks len',
  body: R`
**Satr** ({{str}}) — bu matn, yaʼni belgilar ketma-ketligi. Ism, xabar, parol, manzil — hammasi satr. Keling, ular bilan ishlashni chuqur oʻrganamiz.

## Satr yaratish

Satrlar qoʻshtirnoq ichida yoziladi. Uch xil usul bor:

~~~python
a = "Qoʻsh qoʻshtirnoq"
b = 'Yakka qoʻshtirnoq'
c = """Uch qoʻshtirnoq —
bir necha qatorli matn uchun"""
print(a)
print(b)
print(c)
~~~

## Birlashtirish va takrorlash

{{+}} satrlarni yopishtiradi, {{*}} esa takrorlaydi:

~~~python
ism = "Ali"
familiya = "Valiyev"
print(ism + " " + familiya)
print("Ha" * 3)
print("-" * 30)
print("=" * 10, "MENYU", "=" * 10)
~~~

## Uzunlik: len()

{{len()}} satrdagi belgilar sonini qaytaradi (boʻsh joylar ham hisoblanadi):

~~~python
soz = "Python"
print(len(soz))
print(len("Salom dunyo"))
print(len(""))
~~~

## Indekslar

Satrdagi har bir belgining oʻz tartib raqami — **indeksi** bor. Muhim: indekslar **0 dan** boshlanadi!

| Belgi | P | y | t | h | o | n |
|---|---|---|---|---|---|---|
| Indeks | 0 | 1 | 2 | 3 | 4 | 5 |
| Manfiy indeks | -6 | -5 | -4 | -3 | -2 | -1 |

~~~python
soz = "Python"
print(soz[0])     # birinchi belgi
print(soz[3])
print(soz[-1])    # oxirgi belgi
print(soz[-2])    # oxiridan ikkinchi
~~~

> 💡 Manfiy indekslar oxiridan sanaydi: {{[-1]}} — har doim oxirgi belgi. Satr qancha uzun boʻlishidan qatʼi nazar!

Mavjud boʻlmagan indeks xato beradi:

~~~python
soz = "Python"
print(soz[10])
~~~

## Kesish (slicing)

Satrning bir qismini olish uchun {{[boshi:oxiri]}} yoziladi. **Oxiri kirmaydi!**

~~~python
soz = "Dasturlash"
print(soz[0:6])    # 0 dan 5 gacha: Dastur
print(soz[6:])     # 6 dan oxirigacha: lash
print(soz[:3])     # boshidan 2 gacha: Das
print(soz[-4:])    # oxirgi 4 ta belgi
~~~

Uchinchi son — **qadam**. {{[::2]}} har ikkinchi belgini oladi, {{[::-1]}} esa satrni **teskari** qiladi:

~~~python
soz = "Dasturlash"
print(soz[::2])
print(soz[::-1])
print("level"[::-1])
~~~

> 📌 Qoida: {{s[a:b]}} — {{a}} indeksdan boshlab, {{b}} indeksgacha ({{b}} ning oʻzi kirmaydi). Natijadagi belgilar soni: {{b - a}}.

## Satrlar oʻzgarmas

Satrning bitta belgisini oʻzgartirib boʻlmaydi — satrlar **oʻzgarmas** (immutable):

~~~python
soz = "salom"
soz[0] = "S"
~~~

Buning oʻrniga yangi satr yaratiladi:

~~~python
soz = "salom"
soz = "S" + soz[1:]
print(soz)
~~~

## in — satr ichida bormi?

~~~python
matn = "Men Python dasturlash tilini oʻrganyapman"
print("Python" in matn)
print("Java" in matn)
print("java" not in matn)
~~~

## Xulosa

- {{+}} — birlashtirish, {{*}} — takrorlash, {{len()}} — uzunlik
- Indekslar 0 dan boshlanadi, {{[-1]}} — oxirgi belgi
- {{s[a:b]}} — kesish ({{b}} kirmaydi), {{s[::-1]}} — teskari satr
- Satrlarni oʻzgartirib boʻlmaydi — yangisini yaratish kerak
`,
  quiz: [
    { q: R`{{"Python"[1]}} nimaga teng?`, o: ['{{P}}', '{{y}}', '{{t}}', 'Xato beradi'], a: 1, e: 'Indekslar 0 dan boshlanadi: {{[0]}} — P, {{[1]}} — y.' },
    { q: R`{{"Python"[-1]}} nimaga teng?`, o: ['{{P}}', '{{n}}', '{{o}}', 'Xato beradi'], a: 1, e: '{{-1}} — har doim oxirgi belgi.' },
    { q: R`{{"Salom"[1:4]}} nimaga teng?`, o: ['{{Sal}}', '{{alo}}', '{{alom}}', '{{alo m}}'], a: 1, e: '1, 2, 3 indekslar olinadi (4 kirmaydi): a, l, o.' },
    { q: R`{{len("Salom dunyo")}} nimaga teng?`, o: ['{{10}}', '{{11}}', '{{2}}', '{{9}}'], a: 1, e: 'Boʻsh joy ham belgi: 5 + 1 + 5 = 11.' },
    { q: R`{{"ab" * 3}} natijasi qanday?`, o: ['{{ab3}}', '{{ababab}}', 'Xato beradi', '{{ab ab ab}}'], a: 1, e: 'Satrni songa koʻpaytirish uni takrorlaydi.' }
  ],
  tasks: [{
    title: 'Soʻzni teskari yozish',
    text: R`Foydalanuvchi soʻz kiritadi. Uni **teskari** tartibda chiqaring. Masalan, {{kitob}} kiritilsa:
~~~output
botik
~~~`,
    code: R`soz = input("Soʻz kiriting: ")
# soz ni teskari qilib chiqaring
`,
    solution: R`soz = input("Soʻz kiriting: ")
print(soz[::-1])`,
    hint: 'Kesishda qadamni {{-1}} qilsangiz, satr teskari boʻladi: {{soz[::-1]}}.',
    checks: [
      { inputs: ['kitob'], last: 'botik' },
      { inputs: ['Python'], last: 'nohtyP' }
    ]
  }, {
    title: 'Birinchi va oxirgi harf',
    text: R`Foydalanuvchi soʻz kiritadi. Soʻzning birinchi harfi, oxirgi harfi va uzunligini chiqaring. Masalan, {{Toshkent}} uchun:
~~~output
Birinchi harf: T
Oxirgi harf: t
Uzunligi: 8
~~~`,
    code: R`soz = input("Soʻz: ")
`,
    solution: R`soz = input("Soʻz: ")
print("Birinchi harf:", soz[0])
print("Oxirgi harf:", soz[-1])
print("Uzunligi:", len(soz))`,
    hint: 'Birinchi harf — {{soz[0]}}, oxirgisi — {{soz[-1]}}, uzunlik — {{len(soz)}}.',
    checks: [
      { inputs: ['Toshkent'], includes: ['Birinchi harf: T', 'Oxirgi harf: t', 'Uzunligi: 8'] },
      { inputs: ['Samarqand'], includes: ['Birinchi harf: S', 'Oxirgi harf: d', 'Uzunligi: 9'] }
    ]
  }]
});

// ============ 8. Satr metodlari va f-satr ============
L.push({
  id: 'satr-metodlari', module: 2, minutes: 20,
  title: 'Satr metodlari va f-satrlar',
  desc: 'upper, lower, strip, replace, split, join va f-satrlar bilan chiroyli formatlash.',
  tags: 'string metod fstring format upper lower split join replace',
  body: R`
Satrlarning oʻz "qobiliyatlari" bor — ularni **metodlar** deyiladi. Metod satrdan keyin nuqta qoʻyib chaqiriladi: {{satr.metod()}}.

## Harflar katta-kichikligi

~~~python
matn = "pYthON dasTURlash"
print(matn.upper())        # HAMMASI KATTA
print(matn.lower())        # hammasi kichik
print(matn.title())        # Har Soʻz Bosh Harf Bilan
print(matn.capitalize())   # Faqat birinchi harf katta
~~~

> 📌 Metodlar asl satrni oʻzgartirmaydi — **yangi** satr qaytaradi. Natijani saqlash uchun: {{matn = matn.upper()}}.

## Boʻsh joylarni tozalash: strip()

Foydalanuvchilar koʻpincha bexosdan ortiqcha boʻsh joy qoldirishadi. {{strip()}} chetdagi boʻsh joylarni olib tashlaydi:

~~~python
ism = "   Laylo   "
print("[" + ism + "]")
print("[" + ism.strip() + "]")
print("[" + ism.lstrip() + "]")   # faqat chapdan
print("[" + ism.rstrip() + "]")   # faqat oʻngdan
~~~

## Almashtirish va qidirish

~~~python
matn = "Men olmani yaxshi koʻraman. Olma — foydali meva."
print(matn.replace("olma", "anor"))
print(matn.count("a"))            # "a" necha marta bor
print(matn.find("yaxshi"))        # qaysi indeksdan boshlanadi
print(matn.find("banan"))         # topilmasa: -1
print(matn.startswith("Men"))
print(matn.endswith("."))
~~~

## Tekshiruvchi metodlar

~~~python
print("12345".isdigit())     # faqat raqammi?
print("Salom".isalpha())     # faqat harfmi?
print("salom".islower())     # hammasi kichikmi?
print("   ".isspace())       # faqat boʻsh joymi?
~~~

## split() va join()

{{split()}} satrni boʻlaklarga ajratib, **roʻyxat** qaytaradi. {{join()}} esa teskarisini qiladi:

~~~python
gap = "olma nok uzum anor"
mevalar = gap.split()            # boʻsh joy boʻyicha
print(mevalar)

sana = "2026-11-28"
print(sana.split("-"))           # "-" boʻyicha

print(", ".join(mevalar))
print(" | ".join(["A", "B", "C"]))
~~~

Roʻyxatlarni keyingi boʻlimda batafsil oʻrganamiz.

## f-satrlar — eng qulay formatlash

Matn ichiga oʻzgaruvchilarni qoʻyishning eng zamonaviy va qulay usuli — **f-satr**. Qoʻshtirnoq oldiga {{f}} harfini yozing, oʻzgaruvchilarni esa {{{ }}} ichiga oling:

~~~python
ism = "Laylo"
yosh = 19
print(f"Mening ismim {ism}, men {yosh} yoshdaman.")
print(f"Keyingi yil {yosh + 1} yoshga toʻlaman.")
print(f"Ismimda {len(ism)} ta harf bor.")
~~~

{{{ }}} ichida istalgan ifoda yozish mumkin — hisoblash, funksiya chaqirish va h.k.

## Sonlarni formatlash

~~~python
pi = 3.14159265
narx = 1250000
foiz = 0.875

print(f"Pi: {pi:.2f}")           # 2 xona kasr: 3.14
print(f"Narx: {narx:,} soʻm")    # minglik ajratish: 1,250,000
print(f"Natija: {foiz:.1%}")     # foiz: 87.5%
print(f"[{'chap':<10}]")         # chapga tekislash
print(f"[{'oʻng':>10}]")         # oʻngga tekislash
print(f"[{'oʻrta':^10}]")        # oʻrtaga
~~~

Jadval chiqarishda tekislash juda qulay:

~~~python
print(f"{'Ism':<10}{'Ball':>6}")
print("-" * 16)
print(f"{'Ali':<10}{95:>6}")
print(f"{'Laylo':<10}{100:>6}")
print(f"{'Sardor':<10}{87:>6}")
~~~

## Xulosa

- {{upper()}}, {{lower()}}, {{title()}} — harflar kattaligi
- {{strip()}} — chetdagi boʻsh joylarni olib tashlaydi
- {{replace(a, b)}}, {{count()}}, {{find()}} — almashtirish va qidirish
- {{split()}} — satr → roʻyxat, {{join()}} — roʻyxat → satr
- {{f"...{x}..."}} — f-satr; {{:.2f}} — 2 xona kasr, {{:,}} — minglik ajratgich
`,
  quiz: [
    { q: R`{{"salom".upper()}} natijasi qanday?`, o: ['{{Salom}}', '{{SALOM}}', '{{salom}}', '{{sALOM}}'], a: 1, e: '{{upper()}} barcha harflarni katta qiladi.' },
    { q: R`{{"a-b-c".split("-")}} natijasi qanday?`, o: [R`{{"abc"}}`, R`{{['a', 'b', 'c']}}`, R`{{['a-b-c']}}`, R`{{"a b c"}}`], a: 1, e: '{{split("-")}} satrni {{-}} belgisi boʻyicha boʻlib, roʻyxat qaytaradi.' },
    { q: 'Bu kod nima chiqaradi?', code: R`x = 5
print(f"{x} * 2 = {x * 2}")`, o: ['{{x * 2 = x * 2}}', '{{5 * 2 = 10}}', '{{5 * 2 = 5 * 2}}', R`{{{x} * 2 = {x * 2}}}`], a: 1, e: 'f-satrda {{{ }}} ichidagi ifodalar hisoblanadi, tashqaridagi matn esa oʻz holicha qoladi.' },
    { q: R`{{"  hi  ".strip()}} natijasi qanday?`, o: [R`{{"hi  "}}`, R`{{"  hi"}}`, R`{{"hi"}}`, R`{{"h i"}}`], a: 2, e: '{{strip()}} ikkala chetdagi boʻsh joylarni olib tashlaydi.' },
    { q: R`{{f"{3.14159:.2f}"}} natijasi qanday?`, o: ['{{3.14159}}', '{{3.14}}', '{{3.1}}', '{{3}}'], a: 1, e: '{{:.2f}} — nuqtadan keyin 2 ta raqam qoldiradi.' }
  ],
  tasks: [{
    title: 'Ismni tartibga keltirish',
    text: R`Foydalanuvchi ism-familiyasini tartibsiz yozadi: ortiqcha boʻsh joylar bilan va harflarni aralashtirib. Uni chiroyli koʻrinishga keltiring. Masalan, {{"   aLI vALiyev  "}} kiritilsa:
~~~output
Ali Valiyev
~~~`,
    code: R`ism = input("Ism-familiya: ")
# ism ni tozalab, chiroyli koʻrinishda chiqaring
`,
    solution: R`ism = input("Ism-familiya: ")
print(ism.strip().title())`,
    hint: 'Ikki metodni ketma-ket chaqirish mumkin: {{ism.strip().title()}}.',
    checks: [
      { inputs: ['   aLI vALiyev  '], last: 'Ali Valiyev' },
      { inputs: ['LAYLO karimova'], last: 'Laylo Karimova' }
    ]
  }, {
    title: 'Chek chiqarish (f-satr)',
    text: R`Berilgan oʻzgaruvchilardan foydalanib, **f-satr** yordamida quyidagi qatorni chiqaring. Jami narxni Python hisoblasin, son esa minglik ajratgich bilan boʻlsin:
~~~output
Mahsulot: Choynak | Soni: 3 | Jami: 135,000 soʻm
~~~`,
    code: R`mahsulot = "Choynak"
narx = 45000
soni = 3
# f-satr bilan chiqaring
`,
    solution: R`mahsulot = "Choynak"
narx = 45000
soni = 3
print(f"Mahsulot: {mahsulot} | Soni: {soni} | Jami: {narx * soni:,} soʻm")`,
    hint: 'Hisoblash va formatlashni birga yozish mumkin: {{{narx * soni:,}}}.',
    checks: [{
      expect: 'Mahsulot: Choynak | Soni: 3 | Jami: 135,000 soʻm',
      test: R`assert 'f"' in _kod or "f'" in _kod, "f-satrdan foydalaning: {{f\"...\"}}"
assert "135" not in _kod, "Jami narxni qoʻlda yozmang — Python hisoblasin"`
    }]
  }]
});

// ============ 9. Mantiq ============
L.push({
  id: 'mantiq', module: 2, minutes: 15,
  title: 'Taqqoslash va mantiqiy amallar',
  desc: '==, !=, >, < operatorlari va and, or, not — qaror qabul qilishning asosi.',
  tags: 'bool true false and or not taqqoslash',
  body: R`
Dasturlar doimo qaror qabul qiladi: "parol toʻgʻrimi?", "yoshi 18 dan kattami?", "pul yetadimi?". Bunday savollarning javobi — {{True}} (ha) yoki {{False}} (yoʻq).

## Taqqoslash operatorlari

| Operator | Maʼnosi | Misol | Natija |
|---|---|---|---|
| {{==}} | teng | {{5 == 5}} | {{True}} |
| {{!=}} | teng emas | {{5 != 3}} | {{True}} |
| {{>}} | katta | {{5 > 3}} | {{True}} |
| {{<}} | kichik | {{5 < 3}} | {{False}} |
| {{>=}} | katta yoki teng | {{5 >= 5}} | {{True}} |
| {{<=}} | kichik yoki teng | {{4 <= 3}} | {{False}} |

~~~python
a = 10
b = 7
print(a > b)
print(a < b)
print(a == 10)
print(a != b)
print(a >= 10)
~~~

> ⚠️ Eng koʻp uchraydigan xato: {{=}} va {{==}} ni adashtirish. {{=}} — qiymat **berish**, {{==}} — **taqqoslash**.

## Satrlarni taqqoslash

~~~python
print("olma" == "olma")
print("Olma" == "olma")            # katta-kichik harf farq qiladi!
print("Olma".lower() == "olma")
print("abc" < "abd")               # alifbo tartibida
~~~

## Mantiqiy operatorlar: and, or, not

Bir nechta shartni birlashtirish uchun:

- {{and}} (va) — **ikkala** shart ham rost boʻlsa → {{True}}
- {{or}} (yoki) — **kamida bittasi** rost boʻlsa → {{True}}
- {{not}} (emas) — qiymatni teskarisiga aylantiradi

| A | B | {{A and B}} | {{A or B}} |
|---|---|---|---|
| {{True}} | {{True}} | {{True}} | {{True}} |
| {{True}} | {{False}} | {{False}} | {{True}} |
| {{False}} | {{True}} | {{False}} | {{True}} |
| {{False}} | {{False}} | {{False}} | {{False}} |

~~~python
yosh = 20
guvohnoma = True

print(yosh >= 18 and guvohnoma)    # mashina hayday oladimi?
print(yosh < 14 or yosh > 60)      # chegirma bormi?
print(not guvohnoma)
~~~

Hayotiy misol: doʻkon dam olish kuni ishlamaydi, ish kunlari esa 9 dan 18 gacha ochiq:

~~~python
soat = 14
dam_olish = False
ochiq = soat >= 9 and soat < 18 and not dam_olish
print("Doʻkon ochiqmi?", ochiq)
~~~

## Zanjirli taqqoslash

Python matematikadagidek yozishga ruxsat beradi:

~~~python
x = 15
print(10 < x < 20)          # x 10 va 20 orasidami?
print(1 <= x <= 10)
~~~

## Xulosa

- Taqqoslash natijasi — {{True}} yoki {{False}}
- {{==}} — tenglik, {{!=}} — tengsizlik ({{=}} bilan adashtirmang!)
- {{and}} — ikkalasi ham, {{or}} — kamida bittasi, {{not}} — teskarisi
- {{a < x < b}} — zanjirli taqqoslash
`,
  quiz: [
    { q: '{{5 == 5.0}} natijasi qanday?', o: ['{{True}}', '{{False}}', 'Xato beradi', '{{5}}'], a: 0, e: 'Qiymatlari teng — turi har xil boʻlsa ham ({{int}} va {{float}}), sonlar sifatida teng.' },
    { q: '{{True and False}} natijasi qanday?', o: ['{{True}}', '{{False}}'], a: 1, e: '{{and}} uchun ikkala qiymat ham {{True}} boʻlishi kerak.' },
    { q: '{{not (3 > 5)}} natijasi qanday?', o: ['{{True}}', '{{False}}'], a: 0, e: '{{3 > 5}} — {{False}}, {{not False}} — {{True}}.' },
    { q: R`{{"a" in "salom"}} natijasi qanday?`, o: ['{{True}}', '{{False}}'], a: 0, e: '"salom" soʻzida "a" harfi bor.' },
    { q: 'Qaysi ifoda {{x}} 1 dan 10 gacha (ikkalasi ham kiradi) ekanini toʻgʻri tekshiradi?', o: ['{{1 < x < 10}}', '{{1 <= x <= 10}}', '{{x >= 1 or x <= 10}}', '{{x = 1 and x = 10}}'], a: 1, e: '{{<=}} chegaralarni ham qoʻshadi. {{or}} varianti esa har qanday son uchun {{True}} beradi!' }
  ],
  tasks: [{
    title: 'Oʻsmirmi?',
    text: R`Foydalanuvchi yoshini kiritadi. Agar yosh **13 dan 19 gacha** (ikkalasi ham kiradi) boʻlsa {{True}}, aks holda {{False}} chiqaring. Hozircha {{if}} ishlatmang — faqat taqqoslash ifodasini chiqaring:
~~~output
True
~~~`,
    code: R`yosh = int(input("Yoshingiz: "))
# Taqqoslash natijasini chiqaring
`,
    solution: R`yosh = int(input("Yoshingiz: "))
print(13 <= yosh <= 19)`,
    hint: 'Zanjirli taqqoslash: {{print(13 <= yosh <= 19)}}.',
    checks: [
      { inputs: ['15'], last: 'True' },
      { inputs: ['25'], last: 'False' },
      { inputs: ['13'], last: 'True' },
      { inputs: ['12'], last: 'False' },
      { inputs: ['19'], last: 'True' }
    ]
  }]
});

// ============ 10. if / elif / else ============
L.push({
  id: 'if', module: 2, minutes: 25,
  title: 'Shartlar: if, elif, else',
  desc: 'Dasturga qaror qabul qilishni oʻrgatamiz: shart, chekinish, bir nechta tarmoq.',
  tags: 'shart condition if else elif chekinish indentation',
  body: R`
Endi dasturlarimiz "aqlli" boʻladi — vaziyatga qarab har xil ish qiladi. Buning uchun {{if}} (agar) ishlatiladi.

## if — agar

~~~python
harorat = 35

if harorat > 30:
    print("Bugun juda issiq! ☀️")
    print("Koʻproq suv iching.")

print("Bu qator har doim chiqadi.")
~~~

{{harorat}} ni {{20}} ga oʻzgartirib koʻring — ichkaridagi ikki qator chiqmay qoladi.

**Tuzilishi:**
1. {{if}} soʻzi, keyin shart
2. Qator oxirida **ikki nuqta** {{:}}
3. Shart bajarilganda ishlaydigan qatorlar **4 ta boʻsh joy** bilan ichkariga suriladi

## Chekinish (indentation) — juda muhim!

Boshqa tillarda kod bloklari {{{ }}} qavslar bilan ajratiladi. Pythonda esa — **chekinish** bilan. Bir xil surilgan qatorlar bitta blokni tashkil qiladi.

~~~python
yosh = 20
if yosh >= 18:
print("Siz kattasiz")
~~~

Bu kod {{IndentationError}} beradi. {{print}} oldiga 4 ta boʻsh joy qoʻyib tuzating.

> 💡 Muharrirda {{:}} bilan tugagan qatordan keyin **Enter** bossangiz, chekinish avtomatik qoʻyiladi. **Tab** — 4 ta boʻsh joy, **Shift+Tab** — chekinishni kamaytirish.

## else — aks holda

Shart bajarilmasa nima qilish kerakligini {{else}} bilan yozamiz:

~~~python
son = 7

if son % 2 == 0:
    print(son, "— juft son")
else:
    print(son, "— toq son")
~~~

## elif — bir nechta shart

Ikkidan koʻp variant boʻlsa, {{elif}} (else if — "aks holda, agar") ishlatiladi:

~~~python
ball = 78

if ball >= 90:
    print("Aʼlo — 5")
elif ball >= 70:
    print("Yaxshi — 4")
elif ball >= 50:
    print("Qoniqarli — 3")
else:
    print("Qoniqarsiz — 2")
~~~

Python shartlarni **yuqoridan pastga** tekshiradi va **birinchi** rost chiqqanini bajaradi, qolganlariga qaramaydi ham. {{ball}} ni oʻzgartirib, sinab koʻring.

> ⚠️ Shartlar tartibi muhim! Agar {{ball >= 50}} birinchi yozilsa, 95 ball ham "Qoniqarli" boʻlib qoladi — chunki 95 ham 50 dan katta.

## Ichma-ich shartlar

Shart ichida yana shart boʻlishi mumkin:

~~~python
login = "admin"
parol = "12345"

if login == "admin":
    if parol == "12345":
        print("Xush kelibsiz, admin! 🔓")
    else:
        print("Parol notoʻgʻri!")
else:
    print("Bunday foydalanuvchi yoʻq")
~~~

Koʻpincha ichma-ich shartlarni {{and}} bilan soddalashtirish mumkin:

~~~python
yosh = 25
pul = 50000

if yosh >= 18 and pul >= 30000:
    print("Kino chiptasi sotib olishingiz mumkin 🎬")
else:
    print("Afsuski, mumkin emas")
~~~

## Foydalanuvchi bilan

~~~python
parol = input("Parolni kiriting: ")

if parol == "python2026":
    print("✅ Kirish ruxsat etildi")
elif parol == "":
    print("⚠️ Parol boʻsh boʻlishi mumkin emas")
else:
    print("❌ Parol notoʻgʻri")
~~~

## Qisqa if (bir qatorda)

Oddiy holatlarda shartni bir qatorda yozish mumkin:

~~~python
son = 8
turi = "juft" if son % 2 == 0 else "toq"
print(son, "—", turi)
~~~

## Xulosa

- {{if shart:}} — shart rost boʻlsa, ichidagi blok bajariladi
- {{elif}} — qoʻshimcha shart, {{else}} — qolgan barcha holatlar
- Qator oxirida {{:}} va blok ichida **4 ta boʻsh joy** — majburiy!
- Shartlar yuqoridan pastga tekshiriladi, birinchi rost chiqqani bajariladi
`,
  quiz: [
    { q: '{{if}} qatorining oxirida nima boʻlishi shart?', o: ['{{;}}', '{{:}}', '{{.}}', 'Hech narsa'], a: 1, e: 'Ikki nuqta {{:}} — "endi blok boshlanadi" degani.' },
    { q: 'Bu kod nima chiqaradi?', code: R`x = 7
if x > 5:
    print("A")
elif x > 3:
    print("B")
else:
    print("C")`, o: ['{{A}}', '{{B}}', '{{A}} va {{B}}', '{{C}}'], a: 0, e: '{{7 > 5}} rost — {{A}} chiqadi va qolgan shartlar tekshirilmaydi ham.' },
    { q: 'Pythonda kod bloklari qanday ajratiladi?', o: ['{{{ }}} qavslar bilan', 'Chekinish (boʻsh joylar) bilan', '{{begin}} va {{end}} bilan', 'Nuqtali vergul bilan'], a: 1, e: 'Pythonda chekinish — sintaksisning bir qismi. Standart: 4 ta boʻsh joy.' },
    { q: 'Bu kod nima chiqaradi?', code: R`son = 15
if son % 3 == 0 and son % 5 == 0:
    print("FizzBuzz")
elif son % 3 == 0:
    print("Fizz")
else:
    print(son)`, o: ['{{Fizz}}', '{{FizzBuzz}}', '{{15}}', '{{Fizz}} va {{FizzBuzz}}'], a: 1, e: '15 ham 3 ga, ham 5 ga boʻlinadi — birinchi shart rost.' }
  ],
  tasks: [{
    title: 'Juft yoki toq',
    text: R`Foydalanuvchi butun son kiritadi. Agar u juft boʻlsa {{Juft}}, toq boʻlsa {{Toq}} soʻzini chiqaring:
~~~output
Juft
~~~`,
    code: R`son = int(input("Son kiriting: "))
`,
    solution: R`son = int(input("Son kiriting: "))
if son % 2 == 0:
    print("Juft")
else:
    print("Toq")`,
    hint: 'Juftlikni {{son % 2 == 0}} bilan tekshiring.',
    checks: [
      { inputs: ['4'], last: 'Juft', excludes: 'Toq' },
      { inputs: ['7'], last: 'Toq', excludes: 'Juft' },
      { inputs: ['0'], last: 'Juft' },
      { inputs: ['-3'], last: 'Toq' }
    ]
  }, {
    title: 'Uchta sonning eng kattasi',
    text: R`Foydalanuvchi uchta son kiritadi. Ularning eng kattasini chiqaring. **{{max()}} funksiyasini ishlatmang** — {{if}}/{{elif}}/{{else}} bilan yeching. Masalan, {{3}}, {{9}}, {{5}} uchun:
~~~output
Eng kattasi: 9
~~~`,
    code: R`a = int(input("a = "))
b = int(input("b = "))
c = int(input("c = "))
`,
    solution: R`a = int(input("a = "))
b = int(input("b = "))
c = int(input("c = "))
if a >= b and a >= c:
    print("Eng kattasi:", a)
elif b >= a and b >= c:
    print("Eng kattasi:", b)
else:
    print("Eng kattasi:", c)`,
    hint: 'Avval {{a}} ikkala sondan ham katta yoki tengligini tekshiring ({{a >= b and a >= c}}), keyin {{b}} ni, qolgan holatda — {{c}}.',
    test: R`assert "max(" not in _kod, "{{max()}} ishlatmang — {{if}} bilan yeching"`,
    checks: [
      { inputs: ['3', '9', '5'], last: 'Eng kattasi: 9' },
      { inputs: ['10', '2', '7'], last: 'Eng kattasi: 10' },
      { inputs: ['1', '4', '8'], last: 'Eng kattasi: 8' },
      { inputs: ['6', '6', '2'], last: 'Eng kattasi: 6' }
    ]
  }]
});

// ============ 11. while ============
L.push({
  id: 'while', module: 3, minutes: 20,
  title: 'while sikli',
  desc: 'Shart rost boʻlguncha takrorlash. Hisoblagich, yigʻindi va cheksiz sikldan saqlanish.',
  tags: 'loop takrorlash sikl',
  body: R`
1 dan 100 gacha sonlarni chiqarish kerak, deylik. 100 ta {{print}} yozasizmi? Albatta yoʻq! Buning uchun **sikllar** bor — ular kodni takrorlaydi.

## while — "...ekan, takrorla"

{{while}} sikli shart {{True}} boʻlib turguncha blokni qayta-qayta bajaradi:

~~~python
i = 1
while i <= 5:
    print("Qadam", i)
    i += 1
print("Tugadi!")
~~~

Qanday ishlaydi:

| Qadam | {{i}} | {{i <= 5}}? | Natija |
|---|---|---|---|
| 1 | 1 | ✅ True | "Qadam 1", {{i}} → 2 |
| 2 | 2 | ✅ True | "Qadam 2", {{i}} → 3 |
| ... | ... | ... | ... |
| 5 | 5 | ✅ True | "Qadam 5", {{i}} → 6 |
| 6 | 6 | ❌ False | sikl tugaydi |

## Cheksiz sikl xavfi

Agar shart hech qachon {{False}} boʻlmasa, sikl **abadiy** davom etadi. Eng koʻp uchraydigan sabab — hisoblagichni oshirishni unutish:

~~~python
# Diqqat: bu sikl hech qachon toʻxtamaydi!
# Sayt uni bir necha soniyadan keyin avtomatik toʻxtatadi.
i = 1
while i <= 5:
    print(i)
~~~

> ⚠️ Haqiqiy kompyuterda cheksiz siklni toʻxtatish uchun terminalda **Ctrl + C** bosiladi.

## Teskari sanash

~~~python
n = 5
while n > 0:
    print(n, "...")
    n -= 1
print("🚀 Start!")
~~~

## Yigʻindi hisoblash

Sikllarning eng klassik vazifasi — biror narsani yigʻish:

~~~python
son = 1
yigindi = 0
while son <= 100:
    yigindi += son
    son += 1
print("1 dan 100 gacha yigʻindi:", yigindi)
~~~

> 💡 Bu usul juda koʻp ishlatiladi: siklgacha "yigʻuvchi" oʻzgaruvchini {{0}} bilan yaratamiz, sikl ichida unga qoʻshib boramiz.

## Foydalanuvchi bilan sikl

{{while}} qachon tugashi oldindan nomaʼlum boʻlgan vaziyatlar uchun ayniqsa qulay — masalan, toʻgʻri parol kiritilguncha soʻrash:

~~~python
parol = ""
while parol != "python":
    parol = input("Parolni kiriting (maslahat: python): ")
print("✅ Xush kelibsiz!")
~~~

## Raqamlarni ajratish

{{while}} va {{%}}, {{//}} birgalikda istalgan uzunlikdagi sonning raqamlarini ajrata oladi:

~~~python
son = 98765
raqamlar_soni = 0
while son > 0:
    print("Oxirgi raqam:", son % 10)
    son //= 10
    raqamlar_soni += 1
print("Jami raqamlar:", raqamlar_soni)
~~~

## Xulosa

- {{while shart:}} — shart rost ekan, blokni takrorlaydi
- Sikl ichida shartga taʼsir qiluvchi narsa oʻzgarishi kerak, aks holda — cheksiz sikl
- Yigʻindi: oldin {{yigindi = 0}}, sikl ichida {{yigindi += ...}}
`,
  quiz: [
    { q: 'Bu kod nechta qator chiqaradi?', code: R`i = 0
while i < 3:
    print("Salom")
    i += 1`, o: ['2', '3', '4', 'Cheksiz'], a: 1, e: '{{i}} = 0, 1, 2 uchun bajariladi — jami 3 marta.' },
    { q: 'Sikl ichida {{i += 1}} yozish esdan chiqsa nima boʻladi?', o: ['Sikl bir marta bajariladi', 'Cheksiz sikl boʻladi', 'Xato beradi', 'Hech narsa boʻlmaydi'], a: 1, e: '{{i}} oʻzgarmaydi, shart doim rost qoladi — sikl toʻxtamaydi.' },
    { q: 'Sikl tugagach {{i}} nimaga teng boʻladi?', code: R`i = 10
while i > 0:
    i -= 3
print(i)`, o: ['{{0}}', '{{1}}', '{{-2}}', '{{-3}}'], a: 2, e: '10 → 7 → 4 → 1 → -2. {{-2 > 0}} yolgʻon, sikl tugaydi.' }
  ],
  tasks: [{
    title: 'Teskari sanoq',
    text: R`{{while}} sikli yordamida 10 dan 1 gacha teskari sanang, oxirida {{Start!}} yozing:
~~~output
10
9
8
7
6
5
4
3
2
1
Start!
~~~`,
    code: R`# while bilan yozing
`,
    solution: R`n = 10
while n >= 1:
    print(n)
    n -= 1
print("Start!")`,
    hint: '{{n = 10}} dan boshlang, sikl ichida {{n}} ni chiqaring va {{n -= 1}} qiling. Sikldan keyin (chekinishsiz) {{print("Start!")}}.',
    checks: [{
      expect: R`10
9
8
7
6
5
4
3
2
1
Start!`,
      test: R`assert "while" in _kod, "{{while}} siklidan foydalaning"`
    }]
  }, {
    title: '1 dan N gacha yigʻindi',
    text: R`Foydalanuvchi {{N}} sonini kiritadi. {{while}} yordamida 1 dan {{N}} gacha boʻlgan sonlar yigʻindisini hisoblang. Masalan, {{N = 5}} uchun {{1+2+3+4+5}}:
~~~output
Yigʻindi: 15
~~~`,
    code: R`n = int(input("N = "))
`,
    solution: R`n = int(input("N = "))
i = 1
yigindi = 0
while i <= n:
    yigindi += i
    i += 1
print("Yigʻindi:", yigindi)`,
    hint: 'Ikki oʻzgaruvchi kerak: hisoblagich {{i = 1}} va {{yigindi = 0}}. Sikl {{i <= n}} ekan davom etadi.',
    test: R`assert "while" in _kod, "{{while}} siklidan foydalaning"`,
    checks: [
      { inputs: ['5'], last: 'Yigʻindi: 15' },
      { inputs: ['100'], last: 'Yigʻindi: 5050' },
      { inputs: ['1'], last: 'Yigʻindi: 1' }
    ]
  }]
});

// ============ 12. for va range ============
L.push({
  id: 'for', module: 3, minutes: 25,
  title: 'for sikli va range()',
  desc: 'Har bir element uchun takrorlash, range() bilan sonlar ketma-ketligi, ichma-ich sikllar.',
  tags: 'loop range sikl takrorlash',
  body: R`
{{for}} sikli biror **toʻplamdagi har bir element uchun** bir xil ishni bajaradi. Pythonda eng koʻp ishlatiladigan sikl aynan shu.

## Satr boʻylab yurish

~~~python
for harf in "Python":
    print(harf)
~~~

Har bir aylanishda {{harf}} oʻzgaruvchisi navbatdagi belgini oladi: avval {{P}}, keyin {{y}}, keyin {{t}}... Satr tugaganda sikl ham tugaydi.

## range() — sonlar ketma-ketligi

Biror ishni {{N}} marta bajarish uchun {{range()}} ishlatiladi:

~~~python
for i in range(5):
    print("Takrorlash", i)
~~~

{{range(5)}} — {{0, 1, 2, 3, 4}} sonlarini beradi (5 kirmaydi!). {{range()}} ning uch xil shakli bor:

| Yozuv | Beradigan sonlar |
|---|---|
| {{range(5)}} | 0, 1, 2, 3, 4 |
| {{range(1, 6)}} | 1, 2, 3, 4, 5 |
| {{range(0, 10, 2)}} | 0, 2, 4, 6, 8 |
| {{range(10, 0, -1)}} | 10, 9, 8, ..., 1 |

~~~python
print(list(range(1, 6)))
print(list(range(0, 10, 2)))
print(list(range(10, 0, -3)))
~~~

> 📌 {{range(boshi, oxiri, qadam)}} — xuddi kesishdagidek, **oxiri kirmaydi**. 1 dan 10 gacha kerak boʻlsa: {{range(1, 11)}}.

## Koʻpaytirish jadvali

~~~python
son = 7
for i in range(1, 11):
    print(f"{son} x {i} = {son * i}")
~~~

## Yigʻindi va sanash

~~~python
yigindi = 0
for i in range(1, 101):
    yigindi += i
print("Yigʻindi:", yigindi)

# 1 dan 50 gacha nechta son 7 ga boʻlinadi?
sanoq = 0
for i in range(1, 51):
    if i % 7 == 0:
        sanoq += 1
print("7 ga boʻlinadiganlar:", sanoq)
~~~

## Naqshlar chizish

~~~python
for i in range(1, 6):
    print("⭐" * i)
~~~

~~~python
n = 5
for i in range(1, n + 1):
    print(" " * (n - i) + "*" * (2 * i - 1))
~~~

## Ichma-ich sikllar

Sikl ichida boshqa sikl boʻlishi mumkin. Ichki sikl tashqi siklning **har bir** qadamida toʻliq bajariladi:

~~~python
for i in range(1, 4):
    for j in range(1, 4):
        print(i * j, end="\t")
    print()
~~~

## for yoki while?

| Vaziyat | Tanlov |
|---|---|
| Necha marta takrorlanishi maʼlum | {{for}} |
| Roʻyxat yoki satr boʻylab yurish | {{for}} |
| Qachon tugashi oldindan nomaʼlum (masalan, toʻgʻri javob kiritilguncha) | {{while}} |

## Xulosa

- {{for x in ...:}} — har bir element uchun blokni bajaradi
- {{range(n)}} — 0 dan {{n-1}} gacha, {{range(a, b)}} — {{a}} dan {{b-1}} gacha
- {{range(a, b, qadam)}} — qadam bilan; manfiy qadam — teskari
- Ichma-ich sikllarda ichki sikl har safar boshidan boshlanadi
`,
  quiz: [
    { q: '{{range(5)}} qaysi sonlarni beradi?', o: ['1, 2, 3, 4, 5', '0, 1, 2, 3, 4', '0, 1, 2, 3, 4, 5', '1, 2, 3, 4'], a: 1, e: '{{range(n)}} 0 dan boshlanadi va {{n}} ning oʻzi kirmaydi.' },
    { q: '{{list(range(2, 8, 2))}} natijasi qanday?', o: ['{{[2, 4, 6, 8]}}', '{{[2, 4, 6]}}', '{{[4, 6, 8]}}', '{{[2, 8]}}'], a: 1, e: '2 dan boshlanadi, 2 qadam bilan, 8 kirmaydi: 2, 4, 6.' },
    { q: 'Bu kod nechta marta "Hi" chiqaradi?', code: R`for i in range(3):
    for j in range(2):
        print("Hi")`, o: ['3', '5', '6', '2'], a: 2, e: 'Tashqi sikl 3 marta, har birida ichki sikl 2 marta: {{3 × 2 = 6}}.' },
    { q: 'Bu kod nima chiqaradi?', code: R`s = 0
for i in range(1, 5):
    s += i
print(s)`, o: ['{{15}}', '{{10}}', '{{4}}', '{{5}}'], a: 1, e: '{{1 + 2 + 3 + 4 = 10}} (5 kirmaydi).' }
  ],
  tasks: [{
    title: 'Juft sonlar yigʻindisi',
    text: R`Foydalanuvchi {{N}} ni kiritadi. {{for}} va {{range()}} yordamida 1 dan {{N}} gacha (N ham kiradi) boʻlgan **juft** sonlar yigʻindisini chiqaring. Masalan, {{N = 10}} uchun {{2+4+6+8+10}}:
~~~output
30
~~~`,
    code: R`n = int(input("N = "))
`,
    solution: R`n = int(input("N = "))
yigindi = 0
for i in range(2, n + 1, 2):
    yigindi += i
print(yigindi)`,
    hint: '{{range(2, n + 1, 2)}} — faqat juft sonlarni beradi. Yoki har bir sonni {{i % 2 == 0}} bilan tekshiring.',
    test: R`assert "for" in _kod, "{{for}} siklidan foydalaning"`,
    checks: [
      { inputs: ['10'], last: '30' },
      { inputs: ['7'], last: '12' },
      { inputs: ['100'], last: '2550' }
    ]
  }, {
    title: 'Teskari uchburchak',
    text: R`{{for}} sikli bilan quyidagi shaklni chiqaring:
~~~output
*****
****
***
**
*
~~~`,
    code: R`# for bilan yozing
`,
    solution: R`for i in range(5, 0, -1):
    print("*" * i)`,
    hint: '{{range(5, 0, -1)}} — 5, 4, 3, 2, 1 sonlarini beradi. {{"*" * i}} — {{i}} ta yulduzcha.',
    checks: [{ expect: R`*****
****
***
**
*`, test: R`assert "for" in _kod, "{{for}} siklidan foydalaning"` }]
  }]
});

// ============ 13. break, continue ============
L.push({
  id: 'break-continue', module: 3, minutes: 20,
  title: 'break, continue va sikl boshqaruvi',
  desc: 'Siklni muddatidan oldin toʻxtatish, qadamni oʻtkazib yuborish, while True va for...else.',
  tags: 'break continue pass while true',
  body: R`
Baʼzan siklni oxirigacha kutmasdan toʻxtatish yoki baʼzi qadamlarni oʻtkazib yuborish kerak boʻladi. Buning uchun {{break}} va {{continue}} bor.

## break — siklni toʻxtatish

{{break}} siklni **darhol** tugatadi va sikldan keyingi kodga oʻtadi:

~~~python
for son in range(1, 100):
    if son * son > 50:
        print("Kvadrati 50 dan katta birinchi son:", son)
        break
    print(son, "ning kvadrati:", son * son)
print("Sikl tugadi")
~~~

## continue — keyingi qadamga oʻtish

{{continue}} joriy qadamning qolgan qismini **oʻtkazib yuboradi** va keyingi qadamga oʻtadi:

~~~python
for i in range(1, 11):
    if i % 3 == 0:
        continue          # 3 ga boʻlinadiganlarni tashlab ketamiz
    print(i, end=" ")
~~~

> 📌 Farqini eslab qoling: {{break}} — "yetar, sikldan chiq", {{continue}} — "bu qadamni tashla, keyingisiga oʻt".

## while True — menyu va oʻyinlar uchun

{{while True}} — ataylab yaratilgan "cheksiz" sikl. U ichidagi {{break}} orqali toʻxtatiladi. Menyular, oʻyinlar va botlarda juda koʻp ishlatiladi:

~~~python
while True:
    buyruq = input("Buyruq kiriting ('q' — chiqish): ")
    if buyruq == "q":
        print("Xayr! 👋")
        break
    print("Siz yozdingiz:", buyruq.upper())
~~~

Yana bir misol — sonlarni 0 kiritilguncha yigʻish:

~~~python
jami = 0
while True:
    son = int(input("Son kiriting (0 — tugatish): "))
    if son == 0:
        break
    jami += son
print("Jami:", jami)
~~~

## for ... else

Pythonning qiziq xususiyati: siklda ham {{else}} boʻlishi mumkin. U sikl **{{break}} siz** tugaganda bajariladi. Tub sonni tekshirishga juda mos:

~~~python
son = 29
for i in range(2, son):
    if son % i == 0:
        print(son, "— tub son emas, u", i, "ga boʻlinadi")
        break
else:
    print(son, "— tub son! ✨")
~~~

{{son}} ni {{27}} ga oʻzgartirib koʻring.

## pass — "hech narsa qilma"

Python boʻsh blokka ruxsat bermaydi. Vaqtincha boʻsh qoldirish kerak boʻlsa, {{pass}} yoziladi:

~~~python
for i in range(3):
    pass   # keyinroq yozaman
print("Kod xatosiz ishladi")
~~~

## Xulosa

- {{break}} — siklni butunlay toʻxtatadi
- {{continue}} — joriy qadamni oʻtkazib, keyingisiga oʻtadi
- {{while True:}} + {{break}} — qachon tugashi nomaʼlum sikllar uchun
- {{for ... else}} — {{else}} faqat {{break}} boʻlmaganda bajariladi
- {{pass}} — boʻsh blok uchun joy egallovchi
`,
  quiz: [
    { q: 'Bu kod nima chiqaradi?', code: R`for i in range(1, 6):
    if i == 3:
        break
    print(i, end=" ")`, o: ['{{1 2}}', '{{1 2 3}}', '{{1 2 4 5}}', '{{3}}'], a: 0, e: '{{i == 3}} boʻlganda sikl toʻxtaydi, 3 chiqmay qoladi.' },
    { q: 'Bu kod nima chiqaradi?', code: R`for i in range(1, 6):
    if i == 3:
        continue
    print(i, end=" ")`, o: ['{{1 2}}', '{{1 2 3 4 5}}', '{{1 2 4 5}}', '{{3}}'], a: 2, e: '{{continue}} faqat 3 ni oʻtkazib yuboradi, sikl davom etadi.' },
    { q: '{{for ... else}} dagi {{else}} qachon bajariladi?', o: ['Har doim', 'Sikl {{break}} bilan toʻxtaganda', 'Sikl {{break}} siz oxirigacha tugaganda', 'Hech qachon'], a: 2, e: '{{else}} — "sikl hech narsa topmay, oxirigacha yetdi" degan holat uchun.' }
  ],
  tasks: [{
    title: 'Nolgacha yigʻish',
    text: R`Foydalanuvchi sonlarni birma-bir kiritadi. U {{0}} kiritganda dastur toʻxtab, kiritilgan sonlar yigʻindisini chiqarsin. Masalan, {{5}}, {{10}}, {{3}}, {{0}} kiritilsa:
~~~output
Yigʻindi: 18
~~~`,
    code: R`# while True va break dan foydalaning
`,
    solution: R`jami = 0
while True:
    son = int(input("Son: "))
    if son == 0:
        break
    jami += son
print("Yigʻindi:", jami)`,
    hint: '{{while True:}} ichida sonni soʻrang. {{if son == 0: break}}. Aks holda {{jami += son}}. Sikldan keyin natijani chiqaring.',
    checks: [
      { inputs: ['5', '10', '3', '0'], last: 'Yigʻindi: 18' },
      { inputs: ['0'], last: 'Yigʻindi: 0' },
      { inputs: ['100', '-40', '0'], last: 'Yigʻindi: 60' }
    ]
  }, {
    title: 'Tub sonmi?',
    text: R`Foydalanuvchi 1 dan katta butun son kiritadi. Agar u tub son boʻlsa {{Tub}}, aks holda {{Tub emas}} deb chiqaring. (Tub son — faqat 1 ga va oʻziga boʻlinadigan son: 2, 3, 5, 7, 11, 13...)
~~~output
Tub
~~~`,
    code: R`son = int(input("Son: "))
`,
    solution: R`son = int(input("Son: "))
for i in range(2, son):
    if son % i == 0:
        print("Tub emas")
        break
else:
    print("Tub")`,
    hint: '2 dan {{son - 1}} gacha boʻlgan sonlarni tekshiring. Birortasiga boʻlinsa — {{"Tub emas"}} va {{break}}. {{for ... else}} dagi {{else}} ga {{"Tub"}} yozing.',
    checks: [
      { inputs: ['29'], last: 'Tub', excludes: 'emas' },
      { inputs: ['27'], last: 'Tub emas' },
      { inputs: ['2'], last: 'Tub', excludes: 'emas' },
      { inputs: ['100'], last: 'Tub emas' },
      { inputs: ['97'], last: 'Tub', excludes: 'emas' }
    ]
  }]
});
})();
