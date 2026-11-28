/* 1-boʻlim: Birinchi qadamlar */
(() => {
const R = String.raw;

window.MODULES = [
  { id: 1, icon: '🚀', title: 'Birinchi qadamlar' },
  { id: 2, icon: '🔀', title: 'Satrlar va qarorlar' },
  { id: 3, icon: '🔁', title: 'Takrorlash — sikllar' },
  { id: 4, icon: '📦', title: 'Maʼlumotlar tuzilmalari' },
  { id: 5, icon: '🧩', title: 'Funksiyalar va modullar' },
  { id: 6, icon: '🧠', title: 'Chuqurroq Python' },
  { id: 7, icon: '🛠️', title: 'Amaliy loyihalar' }
];
window.LESSONS = window.LESSONS || [];
const L = window.LESSONS;

// ============ 1. Kirish ============
L.push({
  id: 'kirish', module: 1, minutes: 10,
  title: 'Python nima? Birinchi dastur',
  desc: 'Dasturlash nima, Python nima uchun kerak va birinchi dasturingizni yozamiz.',
  body: R`
Salom! 👋 Siz dasturlash olamiga birinchi qadamni qoʻyyapsiz. Bu kursda Pythonni **mutlaqo noldan** oʻrganamiz — hech qanday tajriba talab qilinmaydi. Har bir darsda yangi mavzu, jonli misollar, test va amaliy topshiriq boʻladi.

## Dasturlash nima?

**Dastur** — kompyuterga beriladigan koʻrsatmalar (buyruqlar) ketma-ketligi. Kompyuter juda tez ishlaydi, lekin oʻzi oʻylay olmaydi: unga nima qilishni aniq aytish kerak. Buni **dasturlash tili** orqali qilamiz.

Oshpazlik retseptini tasavvur qiling: "suvni qaynating → guruch soling → 20 daqiqa kuting". Dastur ham xuddi shunday — qadamma-qadam koʻrsatmalar.

## Python nima?

**Python** — dunyodagi eng mashhur dasturlash tillaridan biri. Uni 1991-yilda gollandiyalik dasturchi Gvido van Rossum yaratgan. Pythonning asosiy afzalligi — **sodda va tushunarli** yozilishi: kod deyarli oddiy ingliz tilidagi gaplarga oʻxshaydi.

Python bilan nimalar qilish mumkin?

- 🌐 **Veb-saytlar** — Instagram, YouTube va Spotify ichida Python ishlaydi
- 🤖 **Sunʼiy intellekt** va maʼlumotlar tahlili — bu sohaning asosiy tili aynan Python
- 💬 **Telegram botlar** — Oʻzbekistonda juda mashhur yoʻnalish
- ⚙️ **Avtomatlashtirish** — zerikarli, takroriy ishlarni kompyuterga topshirish
- 🎮 Oʻyinlar, ilmiy hisob-kitoblar va yana koʻp narsalar

## Birinchi dasturingiz

Dasturlashda bir anʼana bor: birinchi dastur ekranga "Salom, dunyo!" yozadi. Quyidagi sariq **▶ Ishga tushirish** tugmasini bosing:

~~~python
print("Salom, dunyo!")
~~~

🎉 Tabriklaymiz! Siz birinchi Python dasturingizni ishga tushirdingiz. Endi qoʻshtirnoq ichidagi matnni oʻzgartiring (masalan, oʻz ismingizni yozing) va qayta ishga tushiring.

> 💡 Bu saytdagi har bir kod oynasi — haqiqiy Python. Kodni bemalol oʻzgartiring, tajriba qiling, hatto "buzing" ham — hech narsa boʻlmaydi! **↺** tugmasi kodni asl holiga qaytaradi, **Ctrl + Enter** esa kodni tezda ishga tushiradi.

Birinchi marta ishga tushirganda Python bir necha soniya yuklanadi — bu normal holat. Yuqori oʻng burchakdagi **Python** belgisi yashil boʻlsa, tayyor degani.

## Dastur qanday bajariladi?

Python kodni **yuqoridan pastga**, qatorma-qator bajaradi. Har bir qator — alohida buyruq:

~~~python
print("Birinchi qator")
print("Ikkinchi qator")
print("Uchinchi qator")
~~~

Qatorlarning oʻrnini almashtirib koʻring — natija tartibi ham oʻzgaradi.

## Xatolardan qoʻrqmang!

Dasturchilar har kuni xato qiladi — bu oʻrganishning bir qismi. Python xato topsa, sizga **xato xabarini** koʻrsatadi. Quyidagi kodda ataylab xato qilingan. Ishga tushiring:

~~~python
Print("Bu yerda xato bor")
~~~

Python {{NameError: name 'Print' is not defined}} deydi — yaʼni "{{Print}} degan narsani bilmayman". Sababi: Python **katta va kichik harflarni farqlaydi**. {{print}} toʻgʻri, {{Print}} — xato. Kodni tuzating va qayta ishga tushiring.

> 📌 Sayt har bir xatoni oʻzbek tilida tushuntirib beradi. Lekin asl xato xabarini ham oʻqishga oʻrganing — haqiqiy dasturlashda u sizning eng yaxshi yordamchingiz.

## Python'ni kompyuteringizga oʻrnatish

Bu saytda Python brauzer ichida ishlaydi, shuning uchun hech narsa oʻrnatish shart emas. Lekin keyinchalik kompyuterda ham dastur yozasiz.

**Linux** (masalan, Fedora yoki Ubuntu) da Python odatda allaqachon oʻrnatilgan boʻladi. Terminalni oching va tekshiring:

~~~bash
python3 --version
~~~

**Windows** va **macOS** uchun Pythonni rasmiy saytdan yuklab oling: [python.org/downloads](https://www.python.org/downloads/). Windows'da oʻrnatayotganda **"Add Python to PATH"** belgisini qoʻyishni unutmang!

Dasturni faylga yozib, ishga tushirish:

~~~bash
# 1. salom.py nomli fayl yarating va ichiga yozing:  print("Salom!")
# 2. Terminalda fayl turgan papkaga oʻting va ishga tushiring:
python3 salom.py
~~~

> 💡 Kod yozish uchun qulay dasturlar: **Thonny** (yangi boshlovchilar uchun eng oson), **VS Code** (eng mashhur, bepul) va **PyCharm**.

## Xulosa

- Dastur — kompyuter uchun koʻrsatmalar ketma-ketligi
- Python kodni yuqoridan pastga, qatorma-qator bajaradi
- {{print()}} — ekranga maʼlumot chiqaradi
- Python katta-kichik harflarni farqlaydi: {{print}} ≠ {{Print}}
- Xato xabarlari — doʻstingiz, ularni diqqat bilan oʻqing!
`,
  quiz: [
    { q: 'Python kodni qanday tartibda bajaradi?', o: ['Pastdan yuqoriga', 'Yuqoridan pastga, qatorma-qator', 'Tasodifiy tartibda', 'Faqat oxirgi qatorni'], a: 1, e: 'Python har doim birinchi qatordan boshlab, pastga qarab bittadan bajaradi.' },
    { q: 'Qaysi kod toʻgʻri yozilgan?', o: [R`{{Print("Salom")}}`, R`{{print("Salom")}}`, R`{{print(Salom)}}`, R`{{PRINT "Salom"}}`], a: 1, e: '{{print}} kichik harflar bilan yoziladi, matn esa qoʻshtirnoq ichida boʻladi.' },
    { q: R`{{print("2026")}} ekranga nima chiqaradi?`, o: [R`{{print("2026")}}`, '{{2026}}', R`{{"2026"}}`, 'Xato beradi'], a: 1, e: 'Qoʻshtirnoqlar ekranga chiqmaydi — ular faqat matn qayerda boshlanib, qayerda tugashini koʻrsatadi.' },
    { q: '{{salom.py}} faylini terminalda qanday ishga tushiriladi?', o: ['{{run salom.py}}', '{{python3 salom.py}}', '{{open salom}}', '{{start python}}'], a: 1, e: '{{python3 fayl_nomi.py}} — faylni Python yordamida ishga tushiradi (Windowsda {{python salom.py}}).' }
  ],
  tasks: [{
    title: 'Uch qatorli xabar',
    text: R`Uchta {{print()}} yordamida ekranga aynan quyidagini chiqaring:
~~~output
Salom!
Men Python o'rganyapman.
Bu juda qiziq!
~~~
> ⚠️ Matn ichida apostrof ({{'}}) boʻlsa, matnni qoʻsh qoʻshtirnoq ({{"}}) ichiga oling: {{print("o'rganyapman")}}. Aks holda Python matn qayerda tugashini adashtiradi.`,
    code: R`# Kodingizni shu yerga yozing
`,
    solution: R`print("Salom!")
print("Men Python o'rganyapman.")
print("Bu juda qiziq!")`,
    hint: 'Har bir qator uchun alohida {{print()}} yozing. Matnni qoʻsh qoʻshtirnoq ichiga olishni unutmang.',
    checks: [{ expect: R`Salom!
Men Python o'rganyapman.
Bu juda qiziq!` }]
  }]
});

// ============ 2. print() ============
L.push({
  id: 'print', module: 1, minutes: 15,
  title: 'print() va izohlar',
  desc: 'Ekranga chiqarishning barcha sirlari: bir nechta qiymat, sep, end, maxsus belgilar va izohlar.',
  tags: 'sep end chiqarish komment',
  body: R`
Oldingi darsda {{print()}} bilan tanishdik. Endi uni chuqurroq oʻrganamiz — bu siz eng koʻp ishlatadigan buyruq boʻladi.

## print() qanday ishlaydi?

{{print}} — bu **funksiya**. Funksiya — maʼlum bir ishni bajaradigan tayyor buyruq. Undan foydalanish uchun nomini yozib, qavs ichiga **qiymat** beramiz:

~~~python
print("Men matnman")
print(2026)
print(3.14)
~~~

Matnlar qoʻshtirnoqda yoziladi, sonlar esa qoʻshtirnoqsiz. Matn uchun qoʻsh {{"..."}} yoki yakka {{'...'}} qoʻshtirnoq ishlatsa boʻladi — ikkalasi bir xil ishlaydi.

## Matn va hisoblash farqi

Bu juda muhim farq. Ikkala qatorni solishtiring:

~~~python
print("2 + 3")
print(2 + 3)
~~~

Birinchisi — **matn**, Python uni qanday boʻlsa shunday chiqaradi. Ikkinchisi — **ifoda**: Python avval uni hisoblaydi, keyin natijani chiqaradi. Demak, Python kalkulyator vazifasini ham bajaradi:

~~~python
print(10 * 5)
print(100 - 37)
print(7 / 2)
~~~

## Bir nechta qiymatni chiqarish

{{print()}} ichiga vergul bilan ajratib bir nechta qiymat berish mumkin. Python ular orasiga avtomatik **boʻsh joy** qoʻyadi:

~~~python
print("Mening yoshim:", 20)
print("2 + 2 =", 2 + 2)
print("Olma", "nok", "uzum")
~~~

## sep — ajratuvchi

Qiymatlar orasidagi boʻsh joy oʻrniga boshqa belgi kerak boʻlsa, {{sep}} (inglizcha *separator* — ajratuvchi) parametridan foydalaning:

~~~python
print("olma", "nok", "uzum", sep=", ")
print("2026", "11", "28", sep="-")
print("a", "b", "c", sep="")
~~~

## end — qator oxiri

Odatda har bir {{print()}} dan keyin yangi qatorga oʻtiladi. {{end}} parametri bilan buni oʻzgartirish mumkin:

~~~python
print("Salom", end=" ")
print("dunyo!")
print("Yuklanmoqda", end="...")
print("tayyor!")
~~~

## Maxsus belgilar

Matn ichida baʼzi belgilar teskari chiziq {{\}} bilan yoziladi:

| Belgi | Maʼnosi |
|---|---|
| {{\n}} | yangi qatorga oʻtish |
| {{\t}} | tabulyatsiya (katta boʻsh joy) |
| {{\"}} | qoʻshtirnoq belgisining oʻzi |
| {{\\}} | teskari chiziqning oʻzi |

~~~python
print("Birinchi qator\nIkkinchi qator\nUchinchi qator")
print("Ism:\tAli")
print("Familiya:\tValiyev")
print("U dedi: \"Salom!\"")
~~~

## Boʻsh qator

Qavs ichi boʻsh {{print()}} — boʻsh qator chiqaradi. Natijani chiroyli qilish uchun qulay:

~~~python
print("=== MENYU ===")
print()
print("1. Osh")
print("2. Lagʻmon")
print("3. Manti")
print()
print("Yoqimli ishtaha!")
~~~

## Koʻp qatorli matn

Uchta qoʻshtirnoq {{"""..."""}} ichida matnni bir necha qatorga yozish mumkin:

~~~python
print("""Python —
sodda,
kuchli
va qiziqarli til!""")
~~~

## Izohlar (kommentariyalar)

{{#}} belgisidan keyin yozilgan hamma narsa — **izoh**. Python izohlarni bajarmaydi, ular odamlar uchun — kodni tushuntirish uchun yoziladi:

~~~python
# Bu izoh — Python uni oʻqimaydi
print("Izohlar kodni tushunishga yordam beradi")  # qator oxirida ham boʻladi

# print("Bu qator ishlamaydi, chunki u izohga aylantirilgan")
~~~

> 💡 Izohlardan kodni vaqtincha "oʻchirib qoʻyish" uchun ham foydalaniladi. Qator boshidagi {{#}} ni olib tashlasangiz, u yana ishlaydi.

## Xulosa

- {{print(a, b, c)}} — bir nechta qiymatni boʻsh joy bilan ajratib chiqaradi
- {{sep="..."}} — qiymatlar orasidagi ajratuvchi
- {{end="..."}} — qator oxirida nima turishi
- {{\n}} — yangi qator, {{\t}} — tabulyatsiya
- {{#}} — izoh, Python uni bajarmaydi
`,
  quiz: [
    { q: R`{{print("5 + 5")}} nima chiqaradi?`, o: ['{{10}}', '{{5 + 5}}', R`{{"5 + 5"}}`, 'Xato beradi'], a: 1, e: 'Qoʻshtirnoq ichidagi narsa — matn. Python uni hisoblamaydi, qanday boʻlsa shunday chiqaradi.' },
    { q: R`{{print("A", "B", "C", sep="-")}} natijasi qanday?`, o: ['{{ABC}}', '{{A B C}}', '{{A-B-C}}', '{{-A-B-C-}}'], a: 2, e: '{{sep}} qiymatlarning **orasiga** qoʻyiladi — boshiga va oxiriga emas.' },
    { q: 'Bu kod nima chiqaradi?', code: R`print("Salom", end="!")
print("Dunyo")`, o: ['{{Salom! Dunyo}}', '{{Salom!Dunyo}}', 'Ikki qatorda: {{Salom!}} va {{Dunyo}}', '{{Salom Dunyo!}}'], a: 1, e: R`{{end="!"}} tufayli birinchi {{print}} oxirida yangi qator oʻrniga {{!}} qoʻyiladi. Ikkinchi {{print}} shu qatorning davomidan yozadi.` },
    { q: 'Izoh qaysi belgi bilan boshlanadi?', o: ['{{//}}', '{{#}}', '{{--}}', '{{/*}}'], a: 1, e: 'Pythonda izoh {{#}} bilan boshlanadi. {{//}} va {{/* */}} — boshqa tillar (JavaScript, C) uslubi.' },
    { q: R`Matn ichidagi {{\n}} nima qiladi?`, o: ['Yangi qatorga oʻtkazadi', 'Matnni oʻchiradi', '{{n}} harfini chiqaradi', 'Dasturni toʻxtatadi'], a: 0, e: R`{{\n}} — "new line", yaʼni yangi qator belgisi.` }
  ],
  tasks: [{
    title: 'Bitta print, toʻrtta soʻz',
    text: R`Faqat **bitta** {{print()}} va {{sep}} parametri yordamida quyidagini chiqaring. Soʻzlarni alohida qiymatlar sifatida bering: {{"python"}}, {{"oson"}}, {{"va"}}, {{"qiziq"}}.
~~~output
python-oson-va-qiziq
~~~`,
    code: R`# Kodingizni shu yerga yozing
`,
    solution: R`print("python", "oson", "va", "qiziq", sep="-")`,
    hint: 'Qiymatlarni vergul bilan ajrating, oxirida esa {{sep="-"}} yozing.',
    checks: [{
      expect: 'python-oson-va-qiziq',
      test: R`
_q = [l for l in _kod.split("\n") if l.strip() and not l.strip().startswith("#")]
assert "sep" in _kod, "{{sep}} parametridan foydalaning"
assert sum(l.count("print(") for l in _q) == 1, "Faqat bitta {{print()}} ishlating"`
    }]
  }, {
    title: 'Python hisoblasin',
    text: R`Python yordamida {{12 * 7}} ni **hisoblang** va natijani quyidagi koʻrinishda chiqaring. Javobni oʻzingiz yozmang — Python hisoblasin!
~~~output
12 * 7 = 84
~~~`,
    code: R`# Kodingizni shu yerga yozing
`,
    solution: R`print("12 * 7 =", 12 * 7)`,
    hint: 'Matn qismini qoʻshtirnoqda, hisoblash qismini qoʻshtirnoqsiz yozing va ularni vergul bilan ajrating.',
    checks: [{ expect: '12 * 7 = 84', test: R`assert "84" not in _kod, "Javobni ({{84}}) qoʻlda yozmang — Python hisoblasin"` }]
  }]
});

// ============ 3. Oʻzgaruvchilar ============
L.push({
  id: 'ozgaruvchilar', module: 1, minutes: 15,
  title: 'Oʻzgaruvchilar',
  desc: 'Maʼlumotni eslab qolish: oʻzgaruvchi yaratish, oʻzgartirish va toʻgʻri nomlash.',
  tags: 'variable qiymat nom',
  body: R`
Dastur maʼlumotlarni eslab qolishi kerak: foydalanuvchi ismi, oʻyindagi ball, mahsulot narxi... Buning uchun **oʻzgaruvchilar** ishlatiladi.

## Oʻzgaruvchi nima?

Oʻzgaruvchini **yorliq yopishtirilgan quti** deb tasavvur qiling. Qutiga qiymat solamiz, yorligʻiga esa nom yozamiz. Keyin shu nom orqali qiymatni olamiz.

~~~python
ism = "Ali"
yosh = 20

print(ism)
print(yosh)
print(ism, "—", yosh, "yoshda")
~~~

Bu yerda {{ism}} va {{yosh}} — oʻzgaruvchilar. {{=}} belgisi matematikadagi **"teng"** emas, balki **"qiymat berish"** degani: "oʻng tomondagi qiymatni chap tomondagi nomga saqla".

> 📌 Oʻzgaruvchi nomi qoʻshtirnoqsiz yoziladi: {{print(ism)}} — oʻzgaruvchining qiymatini chiqaradi ({{Ali}}), {{print("ism")}} esa "ism" soʻzining oʻzini.

## Qiymatni oʻzgartirish

Oʻzgaruvchi deyilishiga sabab — uning qiymati oʻzgarishi mumkin. Yangi qiymat berilsa, eskisi oʻchib ketadi:

~~~python
ball = 10
print("Boshida:", ball)

ball = 25
print("Keyin:", ball)

ball = ball + 5
print("Oxirida:", ball)
~~~

{{ball = ball + 5}} qatori qanday ishlaydi? Python avval oʻng tomonni hisoblaydi ({{25 + 5}} → {{30}}), keyin natijani yana {{ball}} ga saqlaydi.

## Oʻzgaruvchilar bilan hisoblash

~~~python
narx = 4000
soni = 3
jami = narx * soni

print("Bitta non narxi:", narx, "soʻm")
print("Soni:", soni)
print("Jami:", jami, "soʻm")
~~~

Narx yoki sonni oʻzgartirib koʻring — jami avtomatik qayta hisoblanadi. Oʻzgaruvchilarning kuchi shunda!

## Nomlash qoidalari

| ✅ Toʻgʻri | ❌ Notoʻgʻri | Sababi |
|---|---|---|
| {{ism}} | {{1ism}} | raqam bilan boshlanmaydi |
| {{talaba_ismi}} | {{talaba ismi}} | boʻsh joy boʻlmaydi |
| {{yosh2}} | {{yosh-2}} | chiziqcha ({{-}}) mumkin emas |
| {{_maxfiy}} | {{class}} | {{class}} — Python kalit soʻzi |
| {{umumiy_ball}} | {{ball!}} | maxsus belgilar mumkin emas |

- Nom **harf** yoki {{_}} bilan boshlanadi, keyin harf, raqam va {{_}} kelishi mumkin
- **Katta-kichik harflar farqlanadi**: {{ism}}, {{Ism}} va {{ISM}} — uch xil oʻzgaruvchi
- Python'ning maxsus soʻzlari ({{if}}, {{for}}, {{while}}, {{class}} va h.k.) nom boʻla olmaydi
- {{print}}, {{input}}, {{list}} kabi tayyor funksiya nomlarini ham oʻzgaruvchiga bermang

> 💡 Pythonda bir necha soʻzli nomlar pastki chiziq bilan yoziladi: {{talaba_ismi}}, {{umumiy_narx}}. Bu uslub **snake_case** deyiladi. Nomlar maʼnoli boʻlsin: {{x}} emas, {{narx}}.

## Bir vaqtda bir nechta oʻzgaruvchi

~~~python
a, b, c = 1, 2, 3
x = y = 0
print(a, b, c)
print(x, y)
~~~

## Qiymatlarni almashtirish

Ikki oʻzgaruvchining qiymatini almashtirish — Pythonda bir qatorlik ish:

~~~python
a = 5
b = 10
a, b = b, a
print("a =", a)
print("b =", b)
~~~

## Keng tarqalgan xato

Eʼlon qilinmagan (yoki notoʻgʻri yozilgan) oʻzgaruvchidan foydalanish {{NameError}} beradi. Xatoni toping va tuzating:

~~~python
shahar = "Toshkent"
print(shaxar)
~~~

## Xulosa

- Oʻzgaruvchi — qiymat saqlanadigan nomlangan "quti"
- {{=}} — qiymat berish (tenglik emas!)
- Qiymat istalgan vaqtda oʻzgartirilishi mumkin
- Nomlar harf yoki {{_}} bilan boshlanadi, boʻsh joysiz va maʼnoli boʻlsin
`,
  quiz: [
    { q: 'Qaysi oʻzgaruvchi nomi **notoʻgʻri**?', o: ['{{mening_yoshim}}', '{{_son}}', '{{2son}}', '{{son2}}'], a: 2, e: 'Oʻzgaruvchi nomi raqam bilan boshlana olmaydi. {{son2}} esa toʻgʻri — raqam oxirida.' },
    { q: 'Bu kod nima chiqaradi?', code: R`x = 5
x = x + 3
print(x)`, o: ['{{5}}', '{{3}}', '{{8}}', '{{x + 3}}'], a: 2, e: 'Avval {{x}} = 5. Keyin {{x + 3}} hisoblanadi (8) va natija yana {{x}} ga yoziladi.' },
    { q: 'Bu kod nima chiqaradi?', code: R`a, b = 1, 2
a, b = b, a
print(a, b)`, o: ['{{1 2}}', '{{2 1}}', '{{2 2}}', 'Xato beradi'], a: 1, e: '{{a, b = b, a}} — qiymatlarni almashtiradi.' },
    { q: '{{ism}} va {{Ism}} — bu...', o: ['Bitta oʻzgaruvchi', 'Ikki xil oʻzgaruvchi', 'Xato — bunday nom mumkin emas', 'Faqat {{Ism}} toʻgʻri'], a: 1, e: 'Python katta-kichik harflarni farqlaydi, shuning uchun bular — ikki xil nom.' }
  ],
  tasks: [{
    title: 'Mahsulot va narx',
    text: R`Ikkita oʻzgaruvchi yarating:
- {{mahsulot}} — qiymati {{"Non"}}
- {{narx}} — qiymati {{4000}} (son, qoʻshtirnoqsiz)

Keyin **shu oʻzgaruvchilardan foydalanib** quyidagini chiqaring:
~~~output
Non narxi: 4000 soʻm
~~~`,
    code: R`# 1. Oʻzgaruvchilarni yarating


# 2. Natijani chiqaring
`,
    solution: R`mahsulot = "Non"
narx = 4000
print(mahsulot, "narxi:", narx, "soʻm")`,
    hint: '{{print(mahsulot, "narxi:", narx, "soʻm")}} — vergullar orasiga Python oʻzi boʻsh joy qoʻyadi.',
    checks: [{
      expect: 'Non narxi: 4000 soʻm',
      test: R`
assert "mahsulot" in globals(), "{{mahsulot}} nomli oʻzgaruvchi topilmadi"
assert "narx" in globals(), "{{narx}} nomli oʻzgaruvchi topilmadi"
assert mahsulot == "Non", "{{mahsulot}} ning qiymati {{\"Non\"}} boʻlishi kerak"
assert narx == 4000 and type(narx) == int, "{{narx}} — {{4000}} soni boʻlishi kerak (qoʻshtirnoqsiz)"
_p = "".join(l for l in _kod.split("\n") if "print" in l)
assert "narx" in _p.replace("narxi", ""), "{{print()}} ichida {{narx}} oʻzgaruvchisidan foydalaning"`
    }]
  }]
});

// ============ 4. Maʼlumot turlari ============
L.push({
  id: 'turlar', module: 1, minutes: 15,
  title: 'Maʼlumot turlari',
  desc: 'int, float, str, bool — qiymat turlari va ularni bir-biriga aylantirish.',
  tags: 'int float str bool type tur aylantirish',
  body: R`
Pythondagi har bir qiymatning **turi** bor. Son bilan matn — har xil narsa, ular bilan har xil amallar bajariladi. Turlarni bilish xatolarning yarmidan qutqaradi!

## Asosiy turlar

| Tur | Nomi | Misollar |
|---|---|---|
| {{int}} | butun son | {{42}}, {{-7}}, {{0}}, {{1000000}} |
| {{float}} | kasr (haqiqiy) son | {{3.14}}, {{-0.5}}, {{2.0}} |
| {{str}} | satr (matn) | {{"Salom"}}, {{'123'}}, {{""}} |
| {{bool}} | mantiqiy qiymat | {{True}}, {{False}} |

Qiymatning turini {{type()}} funksiyasi bilan bilish mumkin:

~~~python
print(type(42))
print(type(3.14))
print(type("Salom"))
print(type(True))
~~~

> ⚠️ Kasr sonlarda vergul emas, **nuqta** ishlatiladi: {{3.14}} ✅, {{3,14}} ❌. Katta sonlarni oʻqish oson boʻlishi uchun pastki chiziq qoʻysa boʻladi: {{1_000_000}}.

## "5" va 5 — bir xil emas!

Qoʻshtirnoq ichidagi raqam — bu son emas, **matn**. Farqini koʻring:

~~~python
print(5 + 5)
print("5" + "5")
print(type(5), type("5"))
~~~

Sonlarni qoʻshganda — hisoblanadi ({{10}}). Matnlarni qoʻshganda — yopishtiriladi ({{55}}).

## Turlarni aylantirish

Bir turdagi qiymatni boshqa turga aylantirish uchun turning nomidagi funksiyalar bor: {{int()}}, {{float()}}, {{str()}}, {{bool()}}.

~~~python
matn = "25"
son = int(matn)        # matn → butun son
print(son + 5)

print(float("3.5"))    # matn → kasr son
print(int(7.9))        # kasr → butun (kasr qismi tashlanadi!)
print(float(10))       # butun → kasr
print(str(100) + " ball")   # son → matn
~~~

> 📌 {{int(7.9)}} natijasi {{8}} emas, {{7}}! {{int()}} yaxlitlamaydi, shunchaki kasr qismini kesib tashlaydi. Yaxlitlash uchun {{round()}} bor.

## Eng koʻp uchraydigan xato

Matn va sonni {{+}} bilan qoʻshib boʻlmaydi. Ishga tushiring va xatoni koʻring:

~~~python
yosh = 20
print("Mening yoshim " + yosh)
~~~

Uchta toʻgʻri yechim:

~~~python
yosh = 20
print("Mening yoshim " + str(yosh))   # 1) sonni matnga aylantirish
print("Mening yoshim", yosh)          # 2) vergul bilan
print(f"Mening yoshim {yosh}")        # 3) f-satr (keyinroq oʻrganamiz)
~~~

Har qanday matnni ham songa aylantirib boʻlmaydi:

~~~python
print(int("salom"))
~~~

## bool — rost yoki yolgʻon

{{bool}} turida faqat ikkita qiymat bor: {{True}} (rost) va {{False}} (yolgʻon). Ular katta harf bilan yoziladi. Har qanday qiymatni {{bool()}} ga aylantirish mumkin:

~~~python
print(bool(1), bool(0))
print(bool("salom"), bool(""))
print(bool(3.5), bool(0.0))
~~~

Qoida oddiy: **nol**, **boʻsh matn** {{""}} va {{None}} — {{False}}, qolgan hamma narsa — {{True}}.

## None — "hech narsa"

{{None}} — maxsus qiymat, "qiymat yoʻq" degani. Masalan, hali maʼlum boʻlmagan narsani saqlash uchun:

~~~python
natija = None
print(natija)
print(type(natija))
~~~

## Xulosa

- {{int}} — butun son, {{float}} — kasr son, {{str}} — matn, {{bool}} — {{True}}/{{False}}
- {{type(x)}} — qiymat turini koʻrsatadi
- {{int()}}, {{float()}}, {{str()}} — turlarni aylantiradi
- {{"5" + "5"}} → {{"55"}}, {{5 + 5}} → {{10}}
- Matn va sonni {{+}} bilan qoʻshib boʻlmaydi
`,
  quiz: [
    { q: '{{type(3.0)}} natijasi qanday?', o: ['{{int}}', '{{float}}', '{{str}}', '{{bool}}'], a: 1, e: 'Nuqtasi bor son — har doim {{float}}, hatto {{.0}} boʻlsa ham.' },
    { q: R`{{print("3" + "4")}} nima chiqaradi?`, o: ['{{7}}', '{{34}}', '{{3 + 4}}', 'Xato beradi'], a: 1, e: 'Ikkalasi ham matn, shuning uchun ular yopishtiriladi.' },
    { q: R`{{print(int("12") + 3)}} nima chiqaradi?`, o: ['{{15}}', '{{123}}', 'Xato beradi', R`{{"15"}}`], a: 0, e: '{{int("12")}} matnni {{12}} soniga aylantiradi, keyin {{12 + 3 = 15}}.' },
    { q: '{{int(9.99)}} natijasi qanday?', o: ['{{10}}', '{{9}}', '{{9.99}}', 'Xato beradi'], a: 1, e: '{{int()}} yaxlitlamaydi — kasr qismini tashlab yuboradi.' },
    { q: 'Qaysi qiymat {{bool()}} ga aylantirilganda {{False}} boʻladi?', o: [R`{{"False"}}`, '{{-1}}', R`{{""}}`, R`{{" "}}`], a: 2, e: 'Faqat boʻsh matn {{""}} — {{False}}. {{"False"}} va {{" "}} (boʻsh joyli) matnlar boʻsh emas, demak {{True}}.' }
  ],
  tasks: [{
    title: 'Matnli sonlarni qoʻshish',
    text: R`Quyidagi kodda {{a}} va {{b}} — **matnlar**. Ularni songa aylantirib, yigʻindisini chiqaring. Natija {{1230}} emas, {{42}} boʻlishi kerak:
~~~output
42
~~~`,
    code: R`a = "12"
b = "30"
# a va b ni songa aylantirib, yigʻindisini chiqaring
`,
    solution: R`a = "12"
b = "30"
print(int(a) + int(b))`,
    hint: '{{int(a)}} — {{a}} matnini songa aylantiradi.',
    checks: [{ expect: '42', test: R`
assert a == "12" and b == "30", "{{a}} va {{b}} ning qiymatlarini oʻzgartirmang"
assert "42" not in _kod, "Javobni qoʻlda yozmang"` }]
  }]
});

// ============ 5. input() ============
L.push({
  id: 'input', module: 1, minutes: 15,
  title: 'input() — foydalanuvchi bilan muloqot',
  desc: 'Foydalanuvchidan maʼlumot soʻrash va uni songa aylantirish.',
  tags: 'kiritish soʻrash',
  body: R`
Hozirgacha dasturlarimiz faqat gapirardi. Endi ularni **tinglashga** oʻrgatamiz! {{input()}} funksiyasi dasturni toʻxtatib, foydalanuvchi biror narsa yozishini kutadi.

## input() qanday ishlaydi?

~~~python
ism = input("Ismingiz nima? ")
print("Salom,", ism + "!")
~~~

Ishga tushiring — kichik oyna ochiladi, ismingizni yozing va **OK** ni bosing.

1. {{input("Ismingiz nima? ")}} — qavs ichidagi matnni koʻrsatadi va javobni kutadi
2. Foydalanuvchi yozgan matn {{ism}} oʻzgaruvchisiga saqlanadi
3. Keyin dastur davom etadi

> 📌 Bu saytda {{input()}} kichik oyna ochadi. Haqiqiy kompyuterda (terminalda) esa javobni shu yerning oʻzida yozib, **Enter** ni bosasiz.

> 💡 Savol matni oxiriga boʻsh joy qoʻying: {{"Ismingiz: "}}. Aks holda javob savolga yopishib qoladi.

## Bir nechta savol

~~~python
ism = input("Ismingiz: ")
shahar = input("Qaysi shahardansiz? ")
print(ism, "—", shahar, "shahridan. Tanishganimdan xursandman!")
~~~

## Diqqat: input() har doim matn qaytaradi!

Foydalanuvchi raqam yozsa ham, {{input()}} uni **matn** ({{str}}) sifatida qaytaradi:

~~~python
yosh = input("Yoshingiz: ")
print(type(yosh))
~~~

Shuning uchun hisoblashdan oldin uni songa aylantirish kerak. Quyidagi kodni ishga tushirib, {{2}} va {{3}} kiriting:

~~~python
a = input("Birinchi son: ")
b = input("Ikkinchi son: ")
print("Yigʻindi:", a + b)
~~~

{{5}} oʻrniga {{23}} chiqdi! Chunki {{"2" + "3"}} — matnlarni yopishtirish. Toʻgʻri usul — {{int()}} bilan oʻrash:

~~~python
a = int(input("Birinchi son: "))
b = int(input("Ikkinchi son: "))
print("Yigʻindi:", a + b)
~~~

{{int(input(...))}} — avval {{input()}} matnni oladi, keyin {{int()}} uni songa aylantiradi.

## Kasr sonlar uchun float()

~~~python
narx = float(input("Mahsulot narxi: "))
chegirma = narx * 0.1
print("10% chegirma:", chegirma)
print("Toʻlov:", narx - chegirma)
~~~

## Kichik dastur: tugʻilgan yil

~~~python
yil = int(input("Tugʻilgan yilingiz: "))
yosh = 2026 - yil
print("Siz bu yil", yosh, "yoshga toʻlasiz")
~~~

Agar son oʻrniga harf kiritilsa nima boʻladi? Sinab koʻring! {{ValueError}} chiqadi. Bunday xatolarni ushlashni keyinroq ({{try/except}} darsida) oʻrganamiz.

## Xulosa

- {{input("savol")}} — foydalanuvchidan maʼlumot soʻraydi
- {{input()}} har doim **matn** qaytaradi
- Butun son kerak boʻlsa: {{int(input())}}, kasr son: {{float(input())}}
`,
  quiz: [
    { q: '{{input()}} qaysi turdagi qiymat qaytaradi?', o: ['{{int}}', '{{float}}', '{{str}}', 'Foydalanuvchi nima yozganiga qarab'], a: 2, e: 'Foydalanuvchi nima yozmasin — {{input()}} har doim matn ({{str}}) qaytaradi.' },
    { q: 'Foydalanuvchi {{5}} kiritsa, bu kod nima chiqaradi?', code: R`x = input()
print(x * 2)`, o: ['{{10}}', '{{55}}', 'Xato beradi', '{{25}}'], a: 1, e: '{{x}} — matn ({{"5"}}). Matnni songa koʻpaytirish uni takrorlaydi: {{"5" * 2 = "55"}}.' },
    { q: 'Foydalanuvchidan butun sonni toʻgʻri olish usuli qaysi?', o: ['{{input(int())}}', '{{int(input())}}', '{{input().int()}}', '{{int.input()}}'], a: 1, e: 'Avval {{input()}} matnni oladi, keyin {{int()}} uni songa aylantiradi.' }
  ],
  tasks: [{
    title: 'Salomlashish',
    text: R`Foydalanuvchidan ismini soʻrang va unga salom bering. Masalan, {{Ali}} kiritilsa:
~~~output
Salom, Ali! Xush kelibsiz.
~~~`,
    code: R`# Ismni soʻrang va salom bering
`,
    solution: R`ism = input("Ismingiz: ")
print("Salom, " + ism + "! Xush kelibsiz.")`,
    hint: 'Vergul ishlatsangiz, Python {{ism}} va {{!}} orasiga boʻsh joy qoʻyib yuboradi. Matnlarni {{+}} bilan yopishtiring: {{"Salom, " + ism + "! Xush kelibsiz."}}',
    checks: [
      { inputs: ['Ali'], includes: 'Salom, Ali! Xush kelibsiz.' },
      { inputs: ['Laylo'], includes: 'Salom, Laylo! Xush kelibsiz.' }
    ]
  }, {
    title: 'Ikki son koʻpaytmasi',
    text: R`Foydalanuvchidan ikkita butun son soʻrang va ularning koʻpaytmasini chiqaring. Masalan, {{6}} va {{7}} kiritilsa, natijada shunday qator boʻlsin:
~~~output
Koʻpaytma: 42
~~~`,
    code: R`# Ikkita sonni soʻrang va koʻpaytmasini chiqaring
`,
    solution: R`a = int(input("Birinchi son: "))
b = int(input("Ikkinchi son: "))
print("Koʻpaytma:", a * b)`,
    hint: 'Har bir sonni {{int(input(...))}} bilan oling. Koʻpaytirish belgisi — {{*}}.',
    checks: [
      { inputs: ['6', '7'], includes: 'Koʻpaytma: 42' },
      { inputs: ['12', '5'], includes: 'Koʻpaytma: 60' }
    ]
  }]
});

// ============ 6. Operatorlar ============
L.push({
  id: 'operatorlar', module: 1, minutes: 20,
  title: 'Arifmetik operatorlar',
  desc: '+, -, *, /, //, %, ** — Pythonda hisob-kitob qilish va amallar tartibi.',
  tags: 'qoʻshish ayirish koʻpaytirish boʻlish qoldiq daraja matematika',
  body: R`
Python — ajoyib kalkulyator. Bu darsda barcha arifmetik amallarni va ularning nozik tomonlarini oʻrganamiz.

## Asosiy operatorlar

| Operator | Amal | Misol | Natija |
|---|---|---|---|
| {{+}} | qoʻshish | {{7 + 3}} | {{10}} |
| {{-}} | ayirish | {{7 - 3}} | {{4}} |
| {{*}} | koʻpaytirish | {{7 * 3}} | {{21}} |
| {{/}} | boʻlish | {{7 / 2}} | {{3.5}} |
| {{//}} | butun boʻlish | {{7 // 2}} | {{3}} |
| {{%}} | qoldiq | {{7 % 2}} | {{1}} |
| {{**}} | darajaga oshirish | {{7 ** 2}} | {{49}} |

~~~python
a = 17
b = 5
print("a + b =", a + b)
print("a - b =", a - b)
print("a * b =", a * b)
print("a / b =", a / b)
print("a // b =", a // b)
print("a % b =", a % b)
print("a ** b =", a ** b)
~~~

## / va // farqi

Oddiy boʻlish {{/}} natijasi **har doim** {{float}} boʻladi, hatto sonlar teng boʻlinsa ham. Butun boʻlish {{//}} esa kasr qismini tashlab, butun qismini qaytaradi:

~~~python
print(10 / 2)    # 5.0 — float
print(10 // 2)   # 5 — int
print(17 // 5)   # 3 — 17 ichida 5 uch marta bor
~~~

## % — qoldiq operatori

{{%}} boʻlishdan qolgan **qoldiqni** beradi: {{17 % 5}} → {{2}} (chunki {{17 = 5 * 3 + 2}}). Bu operator juda foydali:

~~~python
son = 27
print("2 ga boʻlgandagi qoldiq:", son % 2)   # 0 boʻlsa juft, 1 boʻlsa toq
print("Oxirgi raqami:", son % 10)
print("Oxirgi raqamsiz:", son // 10)
~~~

> 💡 {{son % 2 == 0}} — juftlikni tekshirishning klassik usuli. {{son % 10}} — oxirgi raqam, {{son // 10}} — oxirgi raqamni olib tashlash. Bularni koʻp ishlatamiz!

## Amallar tartibi

Python matematikadagi kabi tartibga amal qiladi: avval qavslar, keyin daraja, keyin koʻpaytirish/boʻlish, oxirida qoʻshish/ayirish.

~~~python
print(2 + 3 * 4)      # 14, chunki avval 3 * 4
print((2 + 3) * 4)    # 20, qavs birinchi
print(2 ** 3 * 2)     # 16
print(10 - 4 / 2)     # 8.0
~~~

> 📌 Shubhangiz boʻlsa — qavs qoʻying. Qavslar kodni oʻqishni ham osonlashtiradi.

## Qisqa yozuvlar: += -= *= /=

Oʻzgaruvchini oʻzgartirishning qisqa usuli:

| Uzun yozuv | Qisqa yozuv |
|---|---|
| {{x = x + 5}} | {{x += 5}} |
| {{x = x - 2}} | {{x -= 2}} |
| {{x = x * 3}} | {{x *= 3}} |
| {{x = x / 2}} | {{x /= 2}} |

~~~python
ball = 10
ball += 5      # 15
ball *= 2      # 30
ball -= 3      # 27
print(ball)
~~~

## Foydali matematik funksiyalar

~~~python
print(abs(-7))              # modul (musbat qiymat): 7
print(round(3.14159, 2))    # 2 xonagacha yaxlitlash: 3.14
print(round(7.6))           # eng yaqin butun songa: 8
print(max(3, 9, 4))         # eng kattasi: 9
print(min(3, 9, 4))         # eng kichigi: 3
print(pow(2, 10))           # 2 ning 10-darajasi: 1024
~~~

## Amaliy misol: soniyalarni soatga aylantirish

~~~python
jami = 7384   # soniya
soat = jami // 3600
daqiqa = jami % 3600 // 60
soniya = jami % 60
print(soat, "soat", daqiqa, "daqiqa", soniya, "soniya")
~~~

## Ikki muhim ogohlantirish

> ⚠️ Nolga boʻlish mumkin emas: {{5 / 0}} → {{ZeroDivisionError}}.

Kompyuter kasr sonlarni ikkilik tizimda saqlaydi, shuning uchun baʼzan kichik "gʻalati" natijalar chiqadi:

~~~python
print(0.1 + 0.2)
print(round(0.1 + 0.2, 2))
~~~

Bu Python xatosi emas — barcha dasturlash tillarida shunday. Chiroyli natija kerak boʻlsa, {{round()}} ishlating.

## Xulosa

- {{/}} — har doim {{float}}, {{//}} — butun qism, {{%}} — qoldiq, {{**}} — daraja
- Amallar tartibi: {{()}} → {{**}} → {{* / // %}} → {{+ -}}
- {{x += 1}} — {{x = x + 1}} ning qisqa shakli
- {{abs()}}, {{round()}}, {{max()}}, {{min()}} — foydali funksiyalar
`,
  quiz: [
    { q: '{{17 // 5}} natijasi qanday?', o: ['{{3.4}}', '{{3}}', '{{2}}', '{{4}}'], a: 1, e: '{{//}} — butun boʻlish: 17 ichida 5 toʻliq 3 marta bor.' },
    { q: '{{17 % 5}} natijasi qanday?', o: ['{{3}}', '{{2}}', '{{3.4}}', '{{0}}'], a: 1, e: '{{17 = 5 × 3 + 2}}, demak qoldiq {{2}}.' },
    { q: '{{2 + 3 * 2}} natijasi qanday?', o: ['{{10}}', '{{8}}', '{{12}}', '{{7}}'], a: 1, e: 'Avval koʻpaytirish: {{3 * 2 = 6}}, keyin {{2 + 6 = 8}}.' },
    { q: '{{10 / 2}} natijasi qanday?', o: ['{{5}}', '{{5.0}}', R`{{"5"}}`, '{{2}}'], a: 1, e: 'Oddiy boʻlish {{/}} har doim {{float}} qaytaradi.' },
    { q: 'Bu kod nima chiqaradi?', code: R`x = 4
x += 3
x *= 2
print(x)`, o: ['{{14}}', '{{10}}', '{{11}}', '{{24}}'], a: 0, e: '{{4 + 3 = 7}}, keyin {{7 * 2 = 14}}.' }
  ],
  tasks: [{
    title: 'Raqamlar yigʻindisi',
    text: R`Foydalanuvchi **uch xonali** son kiritadi. Uning raqamlari yigʻindisini chiqaring. Masalan, {{472}} kiritilsa, {{4 + 7 + 2 = 13}}:
~~~output
Raqamlar yigʻindisi: 13
~~~`,
    code: R`son = int(input("Uch xonali son: "))
# Raqamlarni ajrating va yigʻindisini chiqaring
`,
    solution: R`son = int(input("Uch xonali son: "))
birlar = son % 10
onlar = son // 10 % 10
yuzlar = son // 100
print("Raqamlar yigʻindisi:", birlar + onlar + yuzlar)`,
    hint: 'Oxirgi raqam — {{son % 10}}. Oʻrtadagi raqam — {{son // 10 % 10}}. Birinchi raqam — {{son // 100}}.',
    checks: [
      { inputs: ['472'], last: '13' },
      { inputs: ['905'], last: '14' },
      { inputs: ['388'], last: '19' }
    ]
  }, {
    title: 'Daqiqalarni soatga aylantirish',
    text: R`Foydalanuvchi daqiqalar sonini kiritadi. Uni soat va daqiqaga aylantiring. Masalan, {{125}} kiritilsa:
~~~output
2 soat 5 daqiqa
~~~`,
    code: R`daqiqalar = int(input("Daqiqalar: "))
# Soat va daqiqani hisoblang
`,
    solution: R`daqiqalar = int(input("Daqiqalar: "))
soat = daqiqalar // 60
qolgan = daqiqalar % 60
print(soat, "soat", qolgan, "daqiqa")`,
    hint: 'Soat — {{daqiqalar // 60}}, qolgan daqiqalar — {{daqiqalar % 60}}.',
    checks: [
      { inputs: ['125'], includes: '2 soat 5 daqiqa' },
      { inputs: ['60'], includes: '1 soat 0 daqiqa' },
      { inputs: ['59'], includes: '0 soat 59 daqiqa' }
    ]
  }]
});
})();
