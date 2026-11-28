/* 6-boʻlim: Chuqurroq Python · 7-boʻlim: Amaliy loyihalar */
(() => {
const R = String.raw;
const L = window.LESSONS = window.LESSONS || [];

// ============ 23. Xatolar bilan ishlash ============
L.push({
  id: 'xatolar', module: 6, minutes: 20,
  title: 'Xatolar bilan ishlash: try / except',
  desc: 'Dastur xatoga uchraganda yiqilib qolmasligi uchun: try, except, else, finally, raise.',
  tags: 'exception error try except finally raise istisno',
  body: R`
Foydalanuvchi son oʻrniga harf yozdi — dastur {{ValueError}} bilan yiqildi. Fayl topilmadi — yana yiqildi. Haqiqiy dasturlar bunday vaziyatlarda yiqilmasligi kerak. Buning uchun **istisnolarni ushlash** ishlatiladi.

## Xato turlari

Siz ularning koʻpi bilan allaqachon tanishsiz:

| Xato | Qachon chiqadi | Misol |
|---|---|---|
| {{SyntaxError}} | kod notoʻgʻri yozilgan | {{print("salom"}} |
| {{NameError}} | nom topilmadi | {{print(x)}} ({{x}} yoʻq) |
| {{TypeError}} | turlar mos emas | {{"5" + 5}} |
| {{ValueError}} | qiymat notoʻgʻri | {{int("abc")}} |
| {{ZeroDivisionError}} | nolga boʻlish | {{10 / 0}} |
| {{IndexError}} | indeks chegaradan tashqarida | {{[1, 2][5]}} |
| {{KeyError}} | lugʻatda kalit yoʻq | {{d["yoʻq"]}} |
| {{FileNotFoundError}} | fayl topilmadi | {{open("yoʻq.txt")}} |

## try / except

Xato chiqishi mumkin boʻlgan kodni {{try}} ichiga, xato yuz berganda nima qilishni esa {{except}} ichiga yozamiz:

~~~python
try:
    son = int(input("Son kiriting: "))
    print("Ikki baravari:", son * 2)
except ValueError:
    print("❌ Bu son emas! Faqat raqam kiriting.")

print("Dastur davom etyapti...")
~~~

Ishga tushirib, avval son, keyin harf kiritib koʻring. Dastur yiqilmaydi!

## Bir nechta except

Har xil xatolarni har xil usulda ushlash mumkin:

~~~python
try:
    a = int(input("a = "))
    b = int(input("b = "))
    print("a / b =", a / b)
except ValueError:
    print("Faqat butun son kiriting!")
except ZeroDivisionError:
    print("Nolga boʻlib boʻlmaydi!")
~~~

## Xato haqida maʼlumot: as

~~~python
try:
    royxat = [1, 2, 3]
    print(royxat[10])
except IndexError as xato:
    print("Xato yuz berdi:", xato)
    print("Turi:", type(xato).__name__)
~~~

## else va finally

- {{else}} — xato **boʻlmagan** holda bajariladi
- {{finally}} — **har doim** bajariladi (xato boʻlsa ham, boʻlmasa ham)

~~~python
try:
    son = int("42")
except ValueError:
    print("Aylantirib boʻlmadi")
else:
    print("Muvaffaqiyatli! Son:", son)
finally:
    print("Bu qator har doim chiqadi")
~~~

## Toʻgʻri qiymat kiritilguncha soʻrash

Amaliyotda eng koʻp ishlatiladigan usul — {{while True}} + {{try}}:

~~~python
while True:
    try:
        yosh = int(input("Yoshingizni kiriting: "))
        break                      # muvaffaqiyatli — sikldan chiqamiz
    except ValueError:
        print("Iltimos, son kiriting!")

print("Rahmat! Yoshingiz:", yosh)
~~~

## raise — oʻzimiz xato chiqarish

Baʼzan xatoni oʻzimiz chiqarishimiz kerak — masalan, notoʻgʻri maʼlumot kelganda:

~~~python
def yosh_tekshir(yosh):
    if yosh < 0:
        raise ValueError("Yosh manfiy boʻlishi mumkin emas")
    if yosh > 150:
        raise ValueError("Bunday yosh boʻlmaydi")
    return yosh

for y in [25, -5, 200]:
    try:
        print("Toʻgʻri:", yosh_tekshir(y))
    except ValueError as e:
        print("Xato:", e)
~~~

> ⚠️ Barcha xatolarni koʻr-koʻrona ushlaydigan boʻsh {{except:}} dan qoching. U hatto kodingizdagi haqiqiy xatolarni ham yashirib qoʻyadi. Har doim aniq xato turini yozing.

## Xulosa

- {{try:}} — xato chiqishi mumkin boʻlgan kod
- {{except XatoTuri:}} — shu xato yuz berganda nima qilish
- {{except X as e:}} — xato haqida maʼlumot olish
- {{else}} — xato boʻlmasa, {{finally}} — har doim
- {{raise ValueError("...")}} — oʻzimiz xato chiqarish
`,
  quiz: [
    { q: '{{int("abc")}} qaysi xatoni beradi?', o: ['{{TypeError}}', '{{ValueError}}', '{{NameError}}', '{{SyntaxError}}'], a: 1, e: 'Turi toʻgʻri (matn), lekin qiymati songa aylanmaydi — {{ValueError}}.' },
    { q: 'Bu kod nima chiqaradi?', code: R`try:
    print(10 / 0)
except ZeroDivisionError:
    print("A")
finally:
    print("B")`, o: ['{{A}}', '{{B}}', '{{A}} va {{B}}', 'Xato beradi'], a: 2, e: 'Xato ushlandi ({{A}}), {{finally}} esa har doim bajariladi ({{B}}).' },
    { q: '{{else}} bloki qachon bajariladi?', o: ['Xato yuz berganda', 'Xato yuz bermaganda', 'Har doim', 'Hech qachon'], a: 1, e: '{{try}} dagi kod xatosiz bajarilsa — {{else}} ishlaydi.' }
  ],
  tasks: [{
    title: 'Xavfsiz boʻlish',
    text: R`{{xavfsiz_bolish(a, b)}} funksiyasini yozing. U {{a / b}} ni qaytarsin, lekin {{b}} nol boʻlsa — xato bermasdan {{None}} qaytarsin. **try/except** dan foydalaning.

~~~pycode
xavfsiz_bolish(10, 2)   # → 5.0
xavfsiz_bolish(5, 0)    # → None
~~~`,
    code: R`def xavfsiz_bolish(a, b):
    pass


print(xavfsiz_bolish(10, 2))
print(xavfsiz_bolish(5, 0))
`,
    solution: R`def xavfsiz_bolish(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None


print(xavfsiz_bolish(10, 2))
print(xavfsiz_bolish(5, 0))`,
    hint: '{{try:}} ichida {{return a / b}}, {{except ZeroDivisionError:}} ichida {{return None}}.',
    checks: [{ test: R`
assert "try" in _kod and "except" in _kod, "{{try}} va {{except}} dan foydalaning"
assert xavfsiz_bolish(10, 2) == 5, "{{xavfsiz_bolish(10, 2)}} → {{5.0}}"
assert xavfsiz_bolish(7, 2) == 3.5, "{{xavfsiz_bolish(7, 2)}} → {{3.5}}"
assert xavfsiz_bolish(5, 0) is None, "{{b = 0}} boʻlsa {{None}} qaytarilishi kerak"` }]
  }, {
    title: 'Matnni songa aylantirish',
    text: R`{{songa(matn)}} funksiyasini yozing. U matnni butun songa aylantirib qaytarsin. Agar matn son boʻlmasa ({{ValueError}}), {{0}} qaytarsin.

~~~pycode
songa("25")     # → 25
songa("salom")  # → 0
~~~`,
    code: R`def songa(matn):
    pass
`,
    solution: R`def songa(matn):
    try:
        return int(matn)
    except ValueError:
        return 0`,
    hint: '{{try: return int(matn)}} va {{except ValueError: return 0}}.',
    checks: [{ test: R`
assert songa("25") == 25, "{{songa(\"25\")}} → {{25}}"
assert songa("-7") == -7, "{{songa(\"-7\")}} → {{-7}}"
assert songa("salom") == 0, "{{songa(\"salom\")}} → {{0}}"
assert songa("") == 0, "{{songa(\"\")}} → {{0}}"` }]
  }]
});

// ============ 24. Fayllar ============
L.push({
  id: 'fayllar', module: 6, minutes: 20,
  title: 'Fayllar bilan ishlash',
  desc: 'Faylga yozish, fayldan oʻqish, qoʻshib yozish va with operatori.',
  tags: 'file fayl open read write with txt',
  body: R`
Dastur yopilganda oʻzgaruvchilardagi maʼlumotlar yoʻqoladi. Ularni saqlab qolish uchun **fayllarga** yozamiz.

> 📌 Bu saytda fayllar brauzer ichidagi vaqtinchalik xotirada yaratiladi va sahifa yangilanganda oʻchib ketadi. Kompyuterda esa haqiqiy fayllar yaratiladi — kod aynan bir xil.

## Faylga yozish

~~~python
with open("salom.txt", "w", encoding="utf-8") as f:
    f.write("Salom, fayl!\n")
    f.write("Bu ikkinchi qator.\n")

print("Fayl yozildi ✅")
~~~

- {{open("fayl_nomi", "rejim")}} — faylni ochadi
- {{"w"}} — yozish rejimi (**write**). Fayl boʻlmasa — yaratiladi, boʻlsa — **ichi tozalanadi**!
- {{encoding="utf-8"}} — oʻzbekcha harflar (ʻ, ʼ) toʻgʻri saqlanishi uchun
- {{with}} — ish tugagach faylni **avtomatik yopadi**
- {{f.write()}} — matn yozadi ({{\n}} ni oʻzingiz qoʻyasiz)

## Fayldan oʻqish

~~~python
# Avval fayl yaratamiz
with open("shaxar.txt", "w", encoding="utf-8") as f:
    f.write("Toshkent\nSamarqand\nBuxoro\nXiva\n")

# Endi oʻqiymiz
with open("shaxar.txt", "r", encoding="utf-8") as f:
    matn = f.read()

print(matn)
print("Belgilar soni:", len(matn))
~~~

## Qatorma-qator oʻqish

Katta fayllarni qatorma-qator oʻqish qulayroq:

~~~python
with open("shaxar.txt", "w", encoding="utf-8") as f:
    f.write("Toshkent\nSamarqand\nBuxoro\nXiva\n")

with open("shaxar.txt", encoding="utf-8") as f:
    for i, qator in enumerate(f, start=1):
        print(i, qator.strip())
~~~

> 💡 Har bir qator oxirida {{\n}} boʻladi. {{strip()}} uni olib tashlaydi. Barcha qatorlarni roʻyxat sifatida olish: {{f.read().splitlines()}}.

## Qoʻshib yozish: "a"

{{"a"}} (**append**) rejimi fayl oxiriga qoʻshadi, eskisini oʻchirmaydi:

~~~python
with open("kundalik.txt", "w", encoding="utf-8") as f:
    f.write("1-kun: Pythonni boshladim\n")

with open("kundalik.txt", "a", encoding="utf-8") as f:
    f.write("2-kun: Sikllarni oʻrgandim\n")
    f.write("3-kun: Funksiyalar yozdim\n")

with open("kundalik.txt", encoding="utf-8") as f:
    print(f.read())
~~~

## Fayl rejimlari

| Rejim | Maʼnosi | Fayl boʻlmasa |
|---|---|---|
| {{"r"}} | oʻqish (standart) | {{FileNotFoundError}} |
| {{"w"}} | yozish (eskisini oʻchiradi!) | yaratadi |
| {{"a"}} | oxiriga qoʻshish | yaratadi |
| {{"x"}} | faqat yangi fayl yaratish | yaratadi (boʻlsa — xato) |

## Amaliy misol: baholar jurnali

~~~python
talabalar = [("Ali", 85), ("Laylo", 97), ("Vali", 72)]

# Saqlash
with open("baholar.txt", "w", encoding="utf-8") as f:
    for ism, ball in talabalar:
        f.write(f"{ism},{ball}\n")

# Oʻqish va qayta ishlash
jami = 0
with open("baholar.txt", encoding="utf-8") as f:
    for qator in f:
        ism, ball = qator.strip().split(",")
        jami += int(ball)
        print(f"{ism:<8}{ball:>4}")
print("Oʻrtacha:", round(jami / len(talabalar), 1))
~~~

## Fayl topilmasa

~~~python
try:
    with open("mavjud_emas.txt", encoding="utf-8") as f:
        print(f.read())
except FileNotFoundError:
    print("⚠️ Fayl topilmadi!")
~~~

## Xulosa

- {{with open(nom, rejim, encoding="utf-8") as f:}} — faylni xavfsiz ochish
- {{"r"}} — oʻqish, {{"w"}} — yozish (tozalaydi!), {{"a"}} — qoʻshish
- {{f.write(matn)}} — yozish, {{f.read()}} — hammasini oʻqish, {{for qator in f:}} — qatorma-qator
- {{with}} faylni avtomatik yopadi
`,
  quiz: [
    { q: 'Qaysi rejim faylning eski mazmunini oʻchirib, yangidan yozadi?', o: ['{{"r"}}', '{{"w"}}', '{{"a"}}', '{{"x"}}'], a: 1, e: '{{"w"}} — faylni tozalab, boshidan yozadi. Qoʻshish uchun {{"a"}} ishlatiladi.' },
    { q: '{{with}} operatorining asosiy foydasi nima?', o: ['Faylni tezroq oʻqiydi', 'Faylni avtomatik yopadi', 'Faylni shifrlaydi', 'Faylni nusxalaydi'], a: 1, e: 'Blok tugagach (xato boʻlsa ham) fayl avtomatik yopiladi.' },
    { q: 'Mavjud boʻlmagan faylni {{"r"}} rejimida ochsak nima boʻladi?', o: ['Boʻsh fayl yaratiladi', '{{FileNotFoundError}}', '{{None}} qaytadi', 'Hech narsa'], a: 1, e: 'Oʻqish uchun fayl mavjud boʻlishi shart.' }
  ],
  tasks: [{
    title: 'Sonlarni faylga yozish va yigʻish',
    text: R`1. {{sonlar.txt}} fayliga 1 dan 5 gacha sonlarni **har birini alohida qatorga** yozing
2. Keyin faylni oʻqib, sonlar yigʻindisini chiqaring:
~~~output
Yigʻindi: 15
~~~`,
    code: R`# 1. Faylga yozing


# 2. Fayldan oʻqib, yigʻindini chiqaring
`,
    solution: R`with open("sonlar.txt", "w", encoding="utf-8") as f:
    for i in range(1, 6):
        f.write(f"{i}\n")

jami = 0
with open("sonlar.txt", encoding="utf-8") as f:
    for qator in f:
        jami += int(qator)
print("Yigʻindi:", jami)`,
    hint: 'Yozish: {{for i in range(1, 6): f.write(f"{i}\n")}}. Oʻqish: {{for qator in f: jami += int(qator)}} — {{int()}} qator oxiridagi {{\n}} ga eʼtibor bermaydi.',
    pre: R`
import os
if os.path.exists("sonlar.txt"):
    os.remove("sonlar.txt")`,
    checks: [{ last: 'Yigʻindi: 15', test: R`
import os
assert os.path.exists("sonlar.txt"), "{{sonlar.txt}} fayli yaratilmagan"
_q = open("sonlar.txt", encoding="utf-8").read().split()
assert _q == ["1", "2", "3", "4", "5"], "Faylda 1 dan 5 gacha sonlar alohida qatorlarda boʻlishi kerak, siznikida: %r" % _q` }]
  }]
});

// ============ 25. List comprehension ============
L.push({
  id: 'comprehension', module: 6, minutes: 15,
  title: 'Roʻyxat generatorlari (comprehension)',
  desc: 'Roʻyxat, lugʻat va toʻplamlarni bitta qatorda yaratishning chiroyli usuli.',
  tags: 'list comprehension generator any all',
  body: R`
**List comprehension** — Pythonning eng chiroyli imkoniyatlaridan biri. U roʻyxatni bitta qatorda yaratishga imkon beradi.

## Oddiy usul va comprehension

~~~python
# Oddiy usul — 3 qator
kvadratlar = []
for x in range(1, 8):
    kvadratlar.append(x * x)
print(kvadratlar)

# Comprehension — 1 qator
kvadratlar = [x * x for x in range(1, 8)]
print(kvadratlar)
~~~

Tuzilishi: {{[ifoda for element in toʻplam]}} — "toʻplamdagi har bir element uchun ifodani hisobla va roʻyxatga sol".

## Shart bilan filtrlash

Oxiriga {{if}} qoʻshsangiz, faqat shartga mos elementlar olinadi:

~~~python
juftlar = [x for x in range(1, 21) if x % 2 == 0]
print(juftlar)

sozlar = ["olma", "nok", "anor", "uzum", "behi", "anjir"]
a_bilan = [s for s in sozlar if s.startswith("a")]
print(a_bilan)

uzunlar = [s.upper() for s in sozlar if len(s) > 3]
print(uzunlar)
~~~

## if-else bilan oʻzgartirish

Har bir element uchun ikki xil natija kerak boʻlsa, {{if-else}} **oldinga** yoziladi:

~~~python
sonlar = [1, 2, 3, 4, 5, 6]
turlari = ["juft" if x % 2 == 0 else "toq" for x in sonlar]
print(turlari)

baholar = [45, 78, 92, 30, 66]
natija = ["oʻtdi" if b >= 50 else "yiqildi" for b in baholar]
print(natija)
~~~

> 📌 Farqini eslab qoling: **filtr** {{if}} — oxirida: {{[x for x in r if shart]}}. **Tanlov** {{if-else}} — oldinda: {{[a if shart else b for x in r]}}.

## Lugʻat va toʻplam comprehension

~~~python
sozlar = ["olma", "nok", "anor"]
uzunliklar = {s: len(s) for s in sozlar}
print(uzunliklar)

kvadratlar = {x: x ** 2 for x in range(1, 6)}
print(kvadratlar)

harflar = {h for h in "assalomu alaykum" if h != " "}
print(sorted(harflar))
~~~

## sum, any, all bilan

Qavssiz yozilgan comprehension (generator) funksiyalarga toʻgʻridan-toʻgʻri beriladi:

~~~python
sonlar = [3, 8, 12, 5, 7]
print(sum(x * x for x in sonlar))           # kvadratlar yigʻindisi
print(any(x > 10 for x in sonlar))          # birortasi 10 dan kattami?
print(all(x > 0 for x in sonlar))           # hammasi musbatmi?
print(sum(1 for x in sonlar if x % 2 == 1)) # nechta toq son
~~~

> 💡 Comprehension qulay, lekin haddan oshirmang. Agar u juda uzun va chalkash boʻlib ketsa, oddiy {{for}} sikli yaxshiroq — kod avvalo oʻqishga qulay boʻlishi kerak.

## Xulosa

- {{[ifoda for x in toʻplam]}} — yangi roʻyxat
- {{[x for x in toʻplam if shart]}} — filtrlash
- {{[a if shart else b for x in toʻplam]}} — har biri uchun tanlov
- {{{k: v for ...}}} — lugʻat, {{{x for ...}}} — toʻplam
`,
  quiz: [
    { q: '{{[x * 2 for x in range(3)]}} natijasi qanday?', o: ['{{[2, 4, 6]}}', '{{[0, 2, 4]}}', '{{[0, 1, 2]}}', '{{[0, 2, 4, 6]}}'], a: 1, e: '{{range(3)}} → 0, 1, 2; har biri 2 ga koʻpaytiriladi.' },
    { q: '{{[x for x in range(10) if x % 3 == 0]}} natijasi qanday?', o: ['{{[3, 6, 9]}}', '{{[0, 3, 6, 9]}}', '{{[0, 3, 6]}}', '{{[1, 4, 7]}}'], a: 1, e: '0 ham 3 ga boʻlinadi ({{0 % 3 == 0}}).' },
    { q: 'Qaysi yozuv toʻgʻri?', o: [R`{{["ha" for x in r if x > 0 else "yoʻq"]}}`, R`{{["ha" if x > 0 else "yoʻq" for x in r]}}`, R`{{[for x in r: "ha"]}}`, R`{{["ha" if x > 0 for x in r]}}`], a: 1, e: '{{if-else}} tanlovi har doim {{for}} dan oldin yoziladi.' }
  ],
  tasks: [{
    title: 'Uzun soʻzlar — katta harfda',
    text: R`**Bitta qatorli comprehension** yordamida {{sozlar}} roʻyxatidan uzunligi 3 dan katta boʻlgan soʻzlarni **katta harflarda** {{uzunlar}} roʻyxatiga yigʻing va chiqaring:
~~~output
['PYTHON', 'DASTUR', 'ALGORITM']
~~~`,
    code: R`sozlar = ["Python", "kod", "dastur", "AI", "algoritm"]
`,
    solution: R`sozlar = ["Python", "kod", "dastur", "AI", "algoritm"]
uzunlar = [s.upper() for s in sozlar if len(s) > 3]
print(uzunlar)`,
    hint: '{{[s.upper() for s in sozlar if len(s) > 3]}}',
    checks: [{ expect: "['PYTHON', 'DASTUR', 'ALGORITM']", test: R`
assert uzunlar == ["PYTHON", "DASTUR", "ALGORITM"], "{{uzunlar}} notoʻgʻri"
assert "append" not in _kod, "{{append}} siz — comprehension bilan yozing"` }]
  }]
});

// ============ 26. OOP ============
L.push({
  id: 'oop', module: 6, minutes: 30,
  title: 'Klasslar va obyektlar (OOP)',
  desc: 'Obyektga yoʻnaltirilgan dasturlash: class, __init__, self, atributlar va metodlar.',
  tags: 'class obyekt object oop init self metod atribut',
  body: R`
Haqiqiy dunyo **obyektlardan** iborat: mashina, telefon, talaba, bank hisobi. Har birining **xususiyatlari** (rang, model, ism) va **harakatlari** (yurish, qoʻngʻiroq qilish) bor. **OOP** (obyektga yoʻnaltirilgan dasturlash) dasturda ham shunday modellashtirishga imkon beradi.

## Klass va obyekt

- **Klass** — chizma, andoza. Masalan, "Mushuk" tushunchasi
- **Obyekt** — shu chizma asosida yaratilgan aniq narsa. Masalan, "Momiq ismli 3 yoshli mushuk"

Bitta klassdan istalgancha obyekt yaratish mumkin — xuddi bitta chizma asosida koʻp uy qurilganidek.

~~~python
class Mushuk:
    def __init__(self, ism, yosh):
        self.ism = ism
        self.yosh = yosh

    def miyovla(self):
        print(f"{self.ism}: Miyov! 🐱")

    def tanishtir(self):
        print(f"Men {self.ism}, {self.yosh} yoshdaman")

m1 = Mushuk("Momiq", 3)
m2 = Mushuk("Pishak", 5)

m1.miyovla()
m2.miyovla()
m2.tanishtir()
print(m1.ism, m1.yosh)
~~~

## Qismlarini tushunamiz

- {{class Mushuk:}} — yangi klass. Klass nomlari **Katta harf** bilan boshlanadi
- {{__init__}} — **konstruktor**: obyekt yaratilayotganda avtomatik chaqiriladi va uni "sozlaydi"
- {{self}} — **obyektning oʻzi**. {{self.ism = ism}} — "shu obyektning {{ism}} xususiyatiga berilgan ismni yoz"
- {{self.ism}}, {{self.yosh}} — **atributlar** (xususiyatlar)
- {{miyovla}}, {{tanishtir}} — **metodlar** (klass ichidagi funksiyalar). Birinchi parametri doim {{self}}

> 📌 {{Mushuk("Momiq", 3)}} yozganda Python {{__init__(self, "Momiq", 3)}} ni chaqiradi — {{self}} ni oʻzi avtomatik beradi.

## Obyekt holatini oʻzgartirish

Metodlar obyektning atributlarini oʻzgartira oladi. Bank hisobi misolida koʻramiz:

~~~python
class BankHisobi:
    def __init__(self, egasi, balans=0):
        self.egasi = egasi
        self.balans = balans

    def toldirish(self, summa):
        self.balans += summa
        print(f"➕ {summa:,} soʻm. Balans: {self.balans:,} soʻm")

    def yechish(self, summa):
        if summa > self.balans:
            print(f"❌ Mablagʻ yetarli emas! Balans: {self.balans:,} soʻm")
        else:
            self.balans -= summa
            print(f"➖ {summa:,} soʻm. Balans: {self.balans:,} soʻm")

hisob = BankHisobi("Aziz", 100000)
hisob.toldirish(50000)
hisob.yechish(30000)
hisob.yechish(500000)
print("Yakuniy balans:", hisob.balans)
~~~

Har bir obyekt oʻz maʼlumotlarini **alohida** saqlaydi:

~~~python
class Hisoblagich:
    def __init__(self):
        self.qiymat = 0

    def bos(self):
        self.qiymat += 1

a = Hisoblagich()
b = Hisoblagich()
a.bos()
a.bos()
a.bos()
b.bos()
print("a:", a.qiymat, "| b:", b.qiymat)
~~~

## Klass atributi

Barcha obyektlar uchun **umumiy** boʻlgan qiymat klassning oʻziga yoziladi:

~~~python
class Talaba:
    universitet = "TATU"          # klass atributi — hammaga umumiy

    def __init__(self, ism):
        self.ism = ism            # obyekt atributi — har biriga alohida

t1 = Talaba("Ali")
t2 = Talaba("Laylo")
print(t1.ism, "—", t1.universitet)
print(t2.ism, "—", t2.universitet)
~~~

## Siz OOP ni allaqachon ishlatgansiz!

Pythonda **hamma narsa** obyekt. {{"salom".upper()}} — bu {{str}} klassidagi obyektning {{upper}} metodi. {{royxat.append()}} — {{list}} klassining metodi:

~~~python
matn = "salom"
print(type(matn))
print(type([1, 2]))
print(type(42))
print(matn.upper())    # str klassining upper metodi
~~~

## Xulosa

- {{class Nom:}} — klass (chizma), {{Nom(...)}} — obyekt yaratish
- {{__init__(self, ...)}} — obyekt yaratilganda ishlaydi
- {{self.atribut}} — obyekt maʼlumotlari, metodlar — obyekt harakatlari
- Har bir metodning birinchi parametri — {{self}}
`,
  quiz: [
    { q: '{{__init__}} metodi qachon chaqiriladi?', o: ['Dastur boshlanganda', 'Obyekt yaratilganda', 'Obyekt oʻchirilganda', 'Faqat qoʻlda chaqirilganda'], a: 1, e: '{{__init__}} — konstruktor, {{Klass(...)}} yozilganda avtomatik ishlaydi.' },
    { q: '{{self}} nimani bildiradi?', o: ['Klassning nomini', 'Joriy obyektning oʻzini', 'Global oʻzgaruvchini', 'Python kalit soʻzini'], a: 1, e: '{{self}} — metod chaqirilgan aniq obyekt.' },
    { q: 'Bu kod nima chiqaradi?', code: R`class A:
    def __init__(self, x):
        self.x = x
    def ikki(self):
        return self.x * 2

a = A(7)
print(a.ikki())`, o: ['{{7}}', '{{14}}', '{{x * 2}}', 'Xato beradi'], a: 1, e: '{{a.x = 7}}, {{ikki()}} esa {{7 * 2 = 14}} qaytaradi.' },
    { q: 'Metod ichida {{self}} parametri unutilsa nima boʻladi?', code: R`class A:
    def salom():
        print("Salom")

A().salom()`, o: ['{{Salom}} chiqadi', '{{TypeError}}', 'Hech narsa', '{{NameError}}'], a: 1, e: 'Python obyektni birinchi argument sifatida beradi, lekin metod uni qabul qilmaydi — {{TypeError: takes 0 positional arguments but 1 was given}}.' }
  ],
  tasks: [{
    title: 'Toʻrtburchak klassi',
    text: R`{{Tortburchak}} klassini yozing:
- {{__init__(self, eni, boyi)}} — eni va boʻyini saqlasin
- {{yuza()}} — yuzasini qaytarsin ({{eni * boyi}})
- {{perimetr()}} — perimetrini qaytarsin ({{2 * (eni + boyi)}})

~~~pycode
t = Tortburchak(3, 4)
t.yuza()       # → 12
t.perimetr()   # → 14
~~~`,
    code: R`class Tortburchak:
    def __init__(self, eni, boyi):
        pass


t = Tortburchak(3, 4)
print(t.yuza(), t.perimetr())
`,
    solution: R`class Tortburchak:
    def __init__(self, eni, boyi):
        self.eni = eni
        self.boyi = boyi

    def yuza(self):
        return self.eni * self.boyi

    def perimetr(self):
        return 2 * (self.eni + self.boyi)


t = Tortburchak(3, 4)
print(t.yuza(), t.perimetr())`,
    hint: '{{__init__}} ichida {{self.eni = eni}} va {{self.boyi = boyi}}. Metodlarda {{self.eni}} va {{self.boyi}} dan foydalaning.',
    checks: [{ test: R`
assert "Tortburchak" in globals(), "{{Tortburchak}} klassi topilmadi"
_t = Tortburchak(3, 4)
assert _t.yuza() == 12, "{{Tortburchak(3, 4).yuza()}} → {{12}}"
assert _t.perimetr() == 14, "{{Tortburchak(3, 4).perimetr()}} → {{14}}"
_k = Tortburchak(5, 5)
assert _k.yuza() == 25 and _k.perimetr() == 20, "{{Tortburchak(5, 5)}}: yuza {{25}}, perimetr {{20}}"` }]
  }]
});

// ============ 27. Meros ============
L.push({
  id: 'meros', module: 6, minutes: 25,
  title: 'Meros va maxsus metodlar',
  desc: 'Bir klassdan boshqasini yaratish, super(), metodlarni qayta yozish va __str__.',
  tags: 'inheritance meros super str len isinstance polimorfizm',
  body: R`
**Meros** (inheritance) — mavjud klass asosida yangi klass yaratish. Yangi klass ota klassning barcha atribut va metodlarini "meros qilib oladi" va oʻzinikini qoʻshadi.

## Oddiy meros

~~~python
class Hayvon:
    def __init__(self, ism):
        self.ism = ism

    def ovqatlan(self):
        print(f"{self.ism} ovqatlanyapti 🍽️")

    def ovoz(self):
        print(f"{self.ism} qandaydir ovoz chiqardi")

class It(Hayvon):           # It — Hayvon'dan meros oladi
    def ovoz(self):         # metodni qayta yozamiz
        print(f"{self.ism}: Vov-vov! 🐶")

class Mushuk(Hayvon):
    def ovoz(self):
        print(f"{self.ism}: Miyov! 🐱")

bobik = It("Bobik")
bobik.ovqatlan()     # Hayvon'dan meros qolgan metod
bobik.ovoz()         # It'ning oʻz metodi
~~~

{{class It(Hayvon):}} — qavs ichida **ota klass** yoziladi. {{It}} da {{__init__}} va {{ovqatlan}} yozilmagan boʻlsa ham, ular {{Hayvon}} dan olinadi.

## Polimorfizm

Turli klasslardagi bir xil nomli metodlar har xil ishlaydi. Bu juda qulay — obyekt turini bilmasdan ham metodni chaqiraveramiz:

~~~python
class Hayvon:
    def __init__(self, ism):
        self.ism = ism
    def ovoz(self):
        return "..."

class It(Hayvon):
    def ovoz(self):
        return "Vov-vov!"

class Mushuk(Hayvon):
    def ovoz(self):
        return "Miyov!"

class Sigir(Hayvon):
    def ovoz(self):
        return "Moo!"

hayvonlar = [It("Bobik"), Mushuk("Momiq"), Sigir("Zebo"), Hayvon("Nomaʼlum")]
for h in hayvonlar:
    print(f"{h.ism}: {h.ovoz()}")
~~~

## super() — ota klassga murojaat

Bola klassda yangi atribut qoʻshish kerak boʻlsa, ota klassning {{__init__}} ini {{super()}} orqali chaqiramiz:

~~~python
class Xodim:
    def __init__(self, ism, maosh):
        self.ism = ism
        self.maosh = maosh

    def malumot(self):
        return f"{self.ism}, maosh: {self.maosh:,} soʻm"

class Dasturchi(Xodim):
    def __init__(self, ism, maosh, til):
        super().__init__(ism, maosh)   # Xodim'ning __init__ i
        self.til = til                 # yangi atribut

    def malumot(self):
        return super().malumot() + f", til: {self.til}"

x = Xodim("Aziz", 5_000_000)
d = Dasturchi("Laylo", 12_000_000, "Python")
print(x.malumot())
print(d.malumot())
print(isinstance(d, Xodim))    # Dasturchi — bu ham Xodim
~~~

## Maxsus metodlar: __str__ va boshqalar

Ikki tagchiziqli metodlar ({{__init__}} kabi) — **maxsus** metodlar. Ular Python'ning oʻrnatilgan amallariga javob beradi:

~~~python
class Kitob:
    def __init__(self, nom, muallif, sahifalar):
        self.nom = nom
        self.muallif = muallif
        self.sahifalar = sahifalar

    def __str__(self):              # print() va str() uchun
        return f"«{self.nom}» — {self.muallif}"

    def __len__(self):              # len() uchun
        return self.sahifalar

    def __eq__(self, boshqa):       # == uchun
        return self.nom == boshqa.nom

k1 = Kitob("Oʻtkan kunlar", "Abdulla Qodiriy", 400)
k2 = Kitob("Oʻtkan kunlar", "Abdulla Qodiriy", 410)
print(k1)
print(len(k1), "sahifa")
print(k1 == k2)
~~~

{{__str__}} siz {{print(k1)}} {{<__main__.Kitob object at 0x...>}} kabi tushunarsiz narsa chiqarardi.

## Inkapsulyatsiya haqida

Pythonda tagchiziq {{_}} bilan boshlanadigan atributlar "ichki, tashqaridan tegmang" degan kelishuvni bildiradi:

~~~python
class Hisob:
    def __init__(self):
        self._balans = 0       # "ichki" atribut

    def toldirish(self, summa):
        if summa > 0:
            self._balans += summa

    def balans(self):
        return self._balans

h = Hisob()
h.toldirish(1000)
h.toldirish(-500)      # rad etiladi
print(h.balans())
~~~

## Xulosa

- {{class Bola(Ota):}} — meros; bola otaning hamma narsasini oladi
- Metodni bola klassda qayta yozish — uni oʻzgartirish
- {{super().__init__(...)}} — ota klass konstruktorini chaqirish
- {{__str__}} — {{print()}} uchun, {{__len__}} — {{len()}} uchun, {{__eq__}} — {{==}} uchun
- {{isinstance(obj, Klass)}} — obyekt shu klassga tegishlimi?
`,
  quiz: [
    { q: '{{class B(A):}} yozuvi nimani bildiradi?', o: ['A klassi B dan meros oladi', 'B klassi A dan meros oladi', 'A va B bir xil', 'B — A ning obyekti'], a: 1, e: 'Qavs ichidagi klass — ota klass. B undan meros oladi.' },
    { q: '{{print(obj)}} chaqirilganda qaysi maxsus metod ishlaydi?', o: ['{{__init__}}', '{{__print__}}', '{{__str__}}', '{{__len__}}'], a: 2, e: '{{__str__}} obyektning matn koʻrinishini qaytaradi.' },
    { q: 'Bu kod nima chiqaradi?', code: R`class A:
    def salom(self):
        return "A"

class B(A):
    pass

print(B().salom())`, o: ['{{A}}', '{{B}}', 'Xato beradi', '{{None}}'], a: 0, e: '{{B}} da {{salom}} yoʻq, shuning uchun u {{A}} dan meros olinadi.' }
  ],
  tasks: [{
    title: 'Shakllar oilasi',
    text: R`Uchta klass yozing:
- {{Shakl}} — {{yuza()}} metodi {{0}} qaytaradi
- {{Kvadrat(Shakl)}} — {{__init__(self, tomon)}}, {{yuza()}} → {{tomon * tomon}}
- {{Doira(Shakl)}} — {{__init__(self, radius)}}, {{yuza()}} → {{math.pi * radius ** 2}}

~~~pycode
Kvadrat(5).yuza()    # → 25
Doira(1).yuza()      # → 3.14159...
~~~`,
    code: R`import math

class Shakl:
    def yuza(self):
        return 0

# Kvadrat va Doira klasslarini yozing

`,
    solution: R`import math

class Shakl:
    def yuza(self):
        return 0

class Kvadrat(Shakl):
    def __init__(self, tomon):
        self.tomon = tomon

    def yuza(self):
        return self.tomon * self.tomon

class Doira(Shakl):
    def __init__(self, radius):
        self.radius = radius

    def yuza(self):
        return math.pi * self.radius ** 2


for s in [Kvadrat(5), Doira(1)]:
    print(type(s).__name__, round(s.yuza(), 2))`,
    hint: '{{class Kvadrat(Shakl):}} — meros. Ichida {{__init__}} da {{self.tomon = tomon}}, {{yuza}} da {{return self.tomon * self.tomon}}.',
    checks: [{ test: R`
assert "Kvadrat" in globals() and "Doira" in globals(), "{{Kvadrat}} va {{Doira}} klasslarini yozing"
assert issubclass(Kvadrat, Shakl) and issubclass(Doira, Shakl), "{{Kvadrat}} va {{Doira}} — {{Shakl}} dan meros olishi kerak"
assert Kvadrat(5).yuza() == 25, "{{Kvadrat(5).yuza()}} → {{25}}"
assert Kvadrat(1.5).yuza() == 2.25, "{{Kvadrat(1.5).yuza()}} → {{2.25}}"
assert abs(Doira(1).yuza() - 3.14159) < 0.001, "{{Doira(1).yuza()}} → {{3.14159...}}"
assert abs(Doira(2).yuza() - 12.566) < 0.01, "{{Doira(2).yuza()}} → {{12.566...}}"
assert Shakl().yuza() == 0, "{{Shakl().yuza()}} → {{0}}"` }]
  }]
});

// ============ 28. Loyiha: Son topish oʻyini ============
L.push({
  id: 'loyiha-oyin', module: 7, minutes: 25,
  title: 'Loyiha: Son topish oʻyini',
  desc: 'random, while, if va try ni birlashtirib, haqiqiy oʻyin yasaymiz.',
  tags: 'project game oʻyin random loyiha',
  body: R`
Endi oʻrganganlarimizni birlashtirib, **haqiqiy oʻyin** yasaymiz! Kompyuter 1 dan 100 gacha son oʻylaydi, siz esa uni topishga harakat qilasiz. Har bir taxmindan keyin kompyuter "kattaroq" yoki "kichikroq" deb aytadi.

**Kerakli bilimlar:** {{random}}, {{while}}, {{if/elif/else}}, {{input()}}, {{try/except}}.

## 1-qadam: Tasodifiy son

~~~python
import random

sir = random.randint(1, 100)
print("Men son oʻyladim (sir:", sir, ")")
~~~

## 2-qadam: Bitta taxmin

~~~python
import random

sir = random.randint(1, 100)
taxmin = int(input("1 dan 100 gacha son ayting: "))

if taxmin < sir:
    print("Mening sonim kattaroq ⬆️")
elif taxmin > sir:
    print("Mening sonim kichikroq ⬇️")
else:
    print("🎉 Topdingiz!")
print("Sir son:", sir)
~~~

## 3-qadam: Sikl — topguncha davom etish

Topguncha qayta-qayta soʻrash uchun {{while True}} va {{break}}:

~~~python
import random

sir = random.randint(1, 100)
while True:
    taxmin = int(input("Taxminingiz: "))
    if taxmin < sir:
        print("Kattaroq ⬆️")
    elif taxmin > sir:
        print("Kichikroq ⬇️")
    else:
        print("🎉 Topdingiz!")
        break
~~~

## 4-qadam: Yakuniy versiya

Urinishlarni sanash, notoʻgʻri kiritishni ushlash va chiroyli xabarlar qoʻshamiz:

~~~python
import random

print("🎲 Son topish oʻyiniga xush kelibsiz!")
print("Men 1 dan 100 gacha son oʻyladim. Topa olasizmi?\n")

sir = random.randint(1, 100)
urinishlar = 0

while True:
    try:
        taxmin = int(input("Taxminingiz: "))
    except ValueError:
        print("⚠️ Iltimos, son kiriting!")
        continue

    if taxmin < 1 or taxmin > 100:
        print("⚠️ Son 1 dan 100 gacha boʻlishi kerak")
        continue

    urinishlar += 1
    if taxmin < sir:
        print("Kattaroq ⬆️")
    elif taxmin > sir:
        print("Kichikroq ⬇️")
    else:
        print(f"\n🎉 Topdingiz! Son {sir} edi.")
        print(f"Urinishlar soni: {urinishlar}")
        if urinishlar <= 7:
            print("🏆 Zoʻr natija!")
        break
~~~

> 💡 **Strategiya:** har safar qolgan oraliqning oʻrtasini ayting (50 → 25 yoki 75 → ...). Shunda istalgan sonni **7 ta** urinishda topish mumkin! Bu usul **ikkilik qidiruv** (binary search) deyiladi.

## Oʻzingiz yaxshilang

- Qiyinlik darajasi: oson (1–10), oʻrta (1–100), qiyin (1–1000)
- Urinishlar sonini cheklash (masalan, 10 ta) — tugasa "Yutqazdingiz"
- Oʻyin tugagach "Yana oʻynaysizmi? (ha/yoʻq)" deb soʻrash
- Eng yaxshi natijani (rekordni) saqlab borish
`,
  tasks: [{
    title: 'Taxminni baholash funksiyasi',
    text: R`Oʻyinning "miyasi"ni alohida funksiyaga ajratamiz. {{tekshir(taxmin, sir)}} funksiyasini yozing:
- {{taxmin < sir}} boʻlsa — {{"Kattaroq"}} qaytarsin
- {{taxmin > sir}} boʻlsa — {{"Kichikroq"}} qaytarsin
- teng boʻlsa — {{"Topdingiz"}} qaytarsin`,
    code: R`def tekshir(taxmin, sir):
    pass


print(tekshir(30, 50))
print(tekshir(70, 50))
print(tekshir(50, 50))
`,
    solution: R`def tekshir(taxmin, sir):
    if taxmin < sir:
        return "Kattaroq"
    elif taxmin > sir:
        return "Kichikroq"
    return "Topdingiz"


print(tekshir(30, 50))
print(tekshir(70, 50))
print(tekshir(50, 50))`,
    hint: 'Uchta holat — {{if}}, {{elif}} va oxirida {{return "Topdingiz"}}.',
    checks: [{ test: R`
for _a, _b, _j in [(30, 50, "Kattaroq"), (70, 50, "Kichikroq"), (50, 50, "Topdingiz"), (1, 100, "Kattaroq"), (100, 1, "Kichikroq")]:
    _r = tekshir(_a, _b)
    assert _r == _j, "{{tekshir(%d, %d)}} → {{%r}}, siznikida {{%r}}" % (_a, _b, _j, _r)` }]
  }]
});

// ============ 29. Loyiha: Kalkulyator ============
L.push({
  id: 'loyiha-kalkulyator', module: 7, minutes: 25,
  title: 'Loyiha: Kalkulyator',
  desc: 'Funksiyalar, lugʻat va xatolarni ushlash yordamida interaktiv kalkulyator.',
  tags: 'project kalkulyator calculator loyiha',
  body: R`
Ikkinchi loyiha — foydalanuvchi {{12 * 3}} kabi ifoda yozadi, dastur esa natijani hisoblaydi. Bu loyihada **funksiyalarni lugʻatda saqlash** degan chiroyli usulni oʻrganamiz.

**Kerakli bilimlar:** funksiyalar, lugʻatlar, {{split()}}, {{while True}}, {{try/except}}.

## 1-qadam: Amal funksiyalari

~~~python
def qoshish(a, b):
    return a + b

def ayirish(a, b):
    return a - b

def kopaytirish(a, b):
    return a * b

def bolish(a, b):
    return a / b

print(qoshish(2, 3), ayirish(10, 4), kopaytirish(6, 7), bolish(9, 2))
~~~

## 2-qadam: Funksiyalar lugʻati

Funksiyalar ham qiymat — ularni lugʻatga solsa boʻladi! Shunda uzun {{if/elif}} zanjiri kerak boʻlmaydi:

~~~python
def qoshish(a, b): return a + b
def ayirish(a, b): return a - b
def kopaytirish(a, b): return a * b
def bolish(a, b): return a / b

amallar = {
    "+": qoshish,
    "-": ayirish,
    "*": kopaytirish,
    "/": bolish,
}

print(amallar["+"](10, 5))
print(amallar["*"](10, 5))
~~~

## 3-qadam: Ifodani ajratish

~~~python
ifoda = "12 * 3"
a, amal, b = ifoda.split()
print("a =", a, "| amal =", amal, "| b =", b)
print(float(a) * float(b))
~~~

## 4-qadam: Yakuniy kalkulyator

~~~python
amallar = {
    "+": lambda a, b: a + b,
    "-": lambda a, b: a - b,
    "*": lambda a, b: a * b,
    "/": lambda a, b: a / b,
    "**": lambda a, b: a ** b,
}

print("🧮 Kalkulyator")
print("Ifodani boʻsh joy bilan yozing, masalan: 12 * 3")
print("Amallar:", " ".join(amallar), "| Chiqish: q\n")

while True:
    ifoda = input("Ifoda: ").strip()
    if ifoda.lower() == "q":
        print("Xayr! 👋")
        break
    try:
        a, amal, b = ifoda.split()
        natija = amallar[amal](float(a), float(b))
        if natija == int(natija):
            natija = int(natija)
        print("=", natija)
    except ValueError:
        print("⚠️ Format: son amal son (masalan: 7 + 5)")
    except KeyError:
        print("⚠️ Nomaʼlum amal. Mavjudlari:", ", ".join(amallar))
    except ZeroDivisionError:
        print("⚠️ Nolga boʻlib boʻlmaydi!")
~~~

Sinab koʻring: {{7 + 5}}, {{2 ** 10}}, {{9 / 0}}, {{salom}}, {{5 % 2}}.

## Oʻzingiz yaxshilang

- Qoldiq ({{%}}) va butun boʻlish ({{//}}) amallarini qoʻshing
- Hisoblashlar tarixini roʻyxatda saqlab, {{tarix}} buyrugʻi bilan koʻrsating
- Oxirgi natijani keyingi ifodada {{ans}} soʻzi bilan ishlatish imkoniyati
`,
  tasks: [{
    title: 'hisobla() funksiyasi',
    text: R`{{hisobla(a, amal, b)}} funksiyasini yozing. U {{+}}, {{-}}, {{*}}, {{/}}, {{**}} amallarini bajarsin. Nomaʼlum amal yoki nolga boʻlishda {{None}} qaytarsin.

~~~pycode
hisobla(6, "*", 7)    # → 42
hisobla(1, "/", 0)    # → None
hisobla(5, "?", 2)    # → None
~~~`,
    code: R`def hisobla(a, amal, b):
    pass


print(hisobla(6, "*", 7))
print(hisobla(2, "**", 10))
print(hisobla(1, "/", 0))
`,
    solution: R`def hisobla(a, amal, b):
    if amal == "+":
        return a + b
    if amal == "-":
        return a - b
    if amal == "*":
        return a * b
    if amal == "/":
        if b == 0:
            return None
        return a / b
    if amal == "**":
        return a ** b
    return None


print(hisobla(6, "*", 7))
print(hisobla(2, "**", 10))
print(hisobla(1, "/", 0))`,
    hint: 'Har bir amal uchun {{if amal == "+": return a + b}} kabi shart. {{"/"}} da avval {{b == 0}} ni tekshiring. Oxirida {{return None}}.',
    checks: [{ test: R`
_t = [((6, "*", 7), 42), ((10, "+", 5), 15), ((10, "-", 15), -5), ((9, "/", 2), 4.5), ((2, "**", 10), 1024), ((1, "/", 0), None), ((5, "?", 2), None), ((3, "%", 2), None)]
for _a, _j in _t:
    _r = hisobla(*_a)
    assert _r == _j, "{{hisobla%r}} → {{%r}}, siznikida {{%r}}" % (_a, _j, _r)` }]
  }]
});

// ============ 30. Loyiha: Vazifalar roʻyxati ============
L.push({
  id: 'loyiha-todo', module: 7, minutes: 30,
  title: 'Loyiha: Vazifalar roʻyxati (To-Do)',
  desc: 'Lugʻatlar roʻyxati, funksiyalar, menyu va JSON faylga saqlash — toʻliq dastur.',
  tags: 'project todo json loyiha vazifa',
  body: R`
Uchinchi va eng katta loyiha — **vazifalar roʻyxati**. Vazifa qoʻshish, bajarilgan deb belgilash, oʻchirish va faylga saqlash imkoniyati boʻladi. Bu — kichik, lekin haqiqiy dastur!

**Kerakli bilimlar:** lugʻatlar roʻyxati, funksiyalar, {{while True}} menyu, fayllar, {{json}}.

## 1-qadam: Maʼlumotlar tuzilmasi

Har bir vazifa — lugʻat. Barcha vazifalar — lugʻatlar roʻyxati:

~~~python
vazifalar = [
    {"nom": "Python darsini oʻqish", "bajarildi": True},
    {"nom": "Topshiriqlarni bajarish", "bajarildi": False},
    {"nom": "Sport bilan shugʻullanish", "bajarildi": False},
]

for i, v in enumerate(vazifalar, 1):
    belgi = "✅" if v["bajarildi"] else "⬜"
    print(f"{i}. {belgi} {v['nom']}")
~~~

## 2-qadam: Funksiyalar

Har bir amalni alohida funksiyaga ajratamiz — kod tartibli va tushunarli boʻladi:

~~~python
vazifalar = []

def qoshish(nom):
    vazifalar.append({"nom": nom, "bajarildi": False})

def bajarildi(raqam):
    vazifalar[raqam - 1]["bajarildi"] = True

def ochirish(raqam):
    return vazifalar.pop(raqam - 1)

def korsatish():
    if not vazifalar:
        print("📭 Roʻyxat boʻsh")
        return
    for i, v in enumerate(vazifalar, 1):
        belgi = "✅" if v["bajarildi"] else "⬜"
        print(f"{i}. {belgi} {v['nom']}")

qoshish("Non olish")
qoshish("Uy vazifasini qilish")
qoshish("Kitob oʻqish")
bajarildi(1)
ochirish(2)
korsatish()
~~~

## 3-qadam: JSON faylga saqlash

{{json}} moduli Python roʻyxat va lugʻatlarini faylga saqlash va qayta yuklashning eng oson usuli:

~~~python
import json

vazifalar = [{"nom": "Python oʻrganish", "bajarildi": False}]

with open("vazifalar.json", "w", encoding="utf-8") as f:
    json.dump(vazifalar, f, ensure_ascii=False, indent=2)

with open("vazifalar.json", encoding="utf-8") as f:
    print("Fayl ichida:\n" + f.read())

with open("vazifalar.json", encoding="utf-8") as f:
    yuklangan = json.load(f)
print("Yuklandi:", yuklangan)
~~~

## 4-qadam: Toʻliq dastur

~~~python
import json
import os

FAYL = "vazifalar.json"

def yuklash():
    if os.path.exists(FAYL):
        with open(FAYL, encoding="utf-8") as f:
            return json.load(f)
    return []

def saqlash(vazifalar):
    with open(FAYL, "w", encoding="utf-8") as f:
        json.dump(vazifalar, f, ensure_ascii=False, indent=2)

def korsatish(vazifalar):
    print()
    if not vazifalar:
        print("📭 Roʻyxat boʻsh")
    for i, v in enumerate(vazifalar, 1):
        belgi = "✅" if v["bajarildi"] else "⬜"
        print(f"  {i}. {belgi} {v['nom']}")
    print()

vazifalar = yuklash()
print("📝 VAZIFALAR ROʻYXATI")

while True:
    print("1 — koʻrsatish | 2 — qoʻshish | 3 — bajarildi | 4 — oʻchirish | 0 — chiqish")
    tanlov = input("Tanlang: ").strip()

    if tanlov == "1":
        korsatish(vazifalar)
    elif tanlov == "2":
        nom = input("Yangi vazifa: ").strip()
        if nom:
            vazifalar.append({"nom": nom, "bajarildi": False})
            saqlash(vazifalar)
            print("➕ Qoʻshildi!")
    elif tanlov in ("3", "4"):
        korsatish(vazifalar)
        try:
            raqam = int(input("Vazifa raqami: "))
            if tanlov == "3":
                vazifalar[raqam - 1]["bajarildi"] = True
                print("✅ Belgilandi!")
            else:
                ochgan = vazifalar.pop(raqam - 1)
                print("🗑️ Oʻchirildi:", ochgan["nom"])
            saqlash(vazifalar)
        except (ValueError, IndexError):
            print("⚠️ Bunday raqamli vazifa yoʻq")
    elif tanlov == "0":
        print("Xayr! Vazifalaringiz saqlandi 👋")
        break
    else:
        print("⚠️ Notoʻgʻri tanlov")
~~~

> 💡 Bu dasturni kompyuteringizda {{todo.py}} faylga saqlab, terminalda ishga tushiring. Vazifalar {{vazifalar.json}} faylida saqlanadi va keyingi safar ham yuklanadi!

## Oʻzingiz yaxshilang

- Har bir vazifaga muddat (sana) qoʻshing ({{datetime}} moduli)
- Vazifalarni muhimlik darajasi boʻyicha saralash
- Faqat bajarilmagan vazifalarni koʻrsatish
- Hammasini klasslar bilan qayta yozish: {{Vazifa}} va {{VazifalarRoyxati}}
`,
  tasks: [{
    title: 'Statistika funksiyasi',
    text: R`{{statistika(vazifalar)}} funksiyasini yozing. U vazifalar roʻyxati boʻyicha quyidagi koʻrinishdagi **matnni qaytarsin**:
~~~output
2/5 bajarildi (40%)
~~~
Foiz butun songa yaxlitlansin. Roʻyxat boʻsh boʻlsa: {{0/0 bajarildi (0%)}}.`,
    code: R`def statistika(vazifalar):
    pass


royxat = [
    {"nom": "A", "bajarildi": True},
    {"nom": "B", "bajarildi": False},
    {"nom": "C", "bajarildi": True},
    {"nom": "D", "bajarildi": False},
    {"nom": "E", "bajarildi": False},
]
print(statistika(royxat))
`,
    solution: R`def statistika(vazifalar):
    jami = len(vazifalar)
    bajarilgan = sum(1 for v in vazifalar if v["bajarildi"])
    foiz = round(bajarilgan / jami * 100) if jami else 0
    return f"{bajarilgan}/{jami} bajarildi ({foiz}%)"


royxat = [
    {"nom": "A", "bajarildi": True},
    {"nom": "B", "bajarildi": False},
    {"nom": "C", "bajarildi": True},
    {"nom": "D", "bajarildi": False},
    {"nom": "E", "bajarildi": False},
]
print(statistika(royxat))`,
    hint: 'Bajarilganlar soni: {{sum(1 for v in vazifalar if v["bajarildi"])}}. Boʻsh roʻyxatda nolga boʻlmaslik uchun {{if jami else 0}}.',
    checks: [{ test: R`
_v = lambda *b: [{"nom": str(i), "bajarildi": x} for i, x in enumerate(b)]
assert statistika(_v(True, False, True, False, False)) == "2/5 bajarildi (40%)", "5 tadan 2 tasi → {{\"2/5 bajarildi (40%)\"}}"
assert statistika(_v(True, True, False)) == "2/3 bajarildi (67%)", "3 tadan 2 tasi → {{\"2/3 bajarildi (67%)\"}} (66.67 → 67)"
assert statistika(_v(True)) == "1/1 bajarildi (100%)", "{{\"1/1 bajarildi (100%)\"}}"
assert statistika([]) == "0/0 bajarildi (0%)", "Boʻsh roʻyxat → {{\"0/0 bajarildi (0%)\"}}"` }]
  }]
});

// ============ 31. Keyingi qadamlar ============
L.push({
  id: 'keyingi-qadam', module: 7, minutes: 15,
  title: 'Tabriklaymiz! Keyingi qadamlar',
  desc: 'Nimalarni oʻrgandingiz, endi qaysi yoʻnalishda rivojlanish mumkin va yakuniy sinov.',
  tags: 'next yoʻnalish django telegram bot data',
  body: R`
🎉 **Tabriklaymiz!** Siz Python asoslarini toʻliq oʻrgandingiz. Bu — katta yutuq. Keling, nimalarni bilib olganingizni eslaymiz va keyingi yoʻlni belgilaymiz.

## Siz nimalarni bilasiz

- ✅ Oʻzgaruvchilar, maʼlumot turlari va operatorlar
- ✅ Satrlar bilan ishlash va f-satrlar
- ✅ Shartlar: {{if}} / {{elif}} / {{else}}
- ✅ Sikllar: {{for}}, {{while}}, {{break}}, {{continue}}
- ✅ Roʻyxat, tuple, lugʻat va toʻplamlar
- ✅ Funksiyalar, lambda va modullar
- ✅ Xatolarni ushlash va fayllar bilan ishlash
- ✅ OOP: klasslar, obyektlar, meros
- ✅ Uchta toʻliq loyiha

## Kompyuterda ishlashni sozlang

1. **VS Code** ni oʻrnating va unga **Python** kengaytmasini qoʻshing
2. Har bir loyiha uchun alohida papka va **virtual muhit** yarating:

~~~bash
mkdir mening_loyiham
cd mening_loyiham
python3 -m venv venv
source venv/bin/activate      # Windowsda: venv\Scripts\activate
pip install requests
~~~

3. Kodingizni **Git** va **GitHub** da saqlashni oʻrganing — bu dasturchi uchun portfolio

## Qaysi yoʻnalishni tanlash mumkin?

| Yoʻnalish | Nimani oʻrganish kerak | Nima yasaysiz |
|---|---|---|
| 💬 Telegram botlar | {{aiogram}}, {{asyncio}} | botlar, avtomatik xizmatlar |
| 🌐 Veb-dasturlash | {{Django}}, {{FastAPI}}, {{Flask}}, SQL | saytlar, API, internet-doʻkonlar |
| 📊 Maʼlumotlar tahlili | {{pandas}}, {{numpy}}, {{matplotlib}} | hisobotlar, grafiklar, tahlil |
| 🤖 Sunʼiy intellekt | {{scikit-learn}}, {{PyTorch}} | bashorat qiluvchi modellar |
| ⚙️ Avtomatlashtirish | {{selenium}}, {{openpyxl}}, {{requests}} | Excel bilan ishlash, sayt skreyping |
| 🎮 Oʻyinlar | {{pygame}} | 2D oʻyinlar |

> 🎯 Maslahat: bitta yoʻnalishni tanlang va unda **kichik loyiha** yasang. Loyiha qilish — eng tez oʻrganish usuli. Masalan: ob-havo boti, shaxsiy xarajatlar hisobchisi, viktorina oʻyini.

## Mashq qilish uchun saytlar

- [Exercism — Python](https://exercism.org/tracks/python) — mentorlik bilan bepul mashqlar
- [Codewars](https://www.codewars.com/) — darajali masalalar
- [LeetCode](https://leetcode.com/) — algoritmik masalalar (ish suhbatlariga tayyorgarlik)
- [Python rasmiy hujjatlari](https://docs.python.org/3/) — eng ishonchli manba

## Muvaffaqiyat sirlari

- 📅 **Har kuni ozgina** — haftada bir marta 5 soatdan koʻra, har kuni 30 daqiqa yaxshiroq
- ⌨️ **Koʻchirmang, yozing** — kodni oʻz qoʻlingiz bilan yozing, shunda eslab qolasiz
- 🐛 **Xatolardan qoʻrqmang** — har bir xato sizni kuchliroq dasturchiga aylantiradi
- 🔍 **Qidirishni oʻrganing** — xato xabarini Google'ga yozish — dasturchining kundalik ishi
- 🤝 **Hamjamiyat** — savollar bering, boshqalarga yordam bering

## Yakuniy sinov: FizzBuzz

Bu — dasturchilarning mashhur sinov masalasi. Uni pastdagi topshiriqda yeching!
`,
  quiz: [
    { q: 'Bu kod nima chiqaradi?', code: R`sonlar = [1, 2, 3, 4, 5]
print(sum(x for x in sonlar if x % 2))`, o: ['{{6}}', '{{9}}', '{{15}}', '{{3}}'], a: 1, e: '{{x % 2}} toq sonlar uchun {{1}} (rost): {{1 + 3 + 5 = 9}}.' },
    { q: 'Bu kod nima chiqaradi?', code: R`d = {"a": [1, 2], "b": [3]}
print(len(d), len(d["a"]))`, o: ['{{2 2}}', '{{3 2}}', '{{2 3}}', '{{5 2}}'], a: 0, e: 'Lugʻatda 2 ta kalit, {{d["a"]}} roʻyxatida 2 ta element.' },
    { q: 'Bu kod nima chiqaradi?', code: R`def f(n):
    return n if n < 10 else f(n // 10)

print(f(4721))`, o: ['{{4721}}', '{{1}}', '{{4}}', '{{472}}'], a: 2, e: 'Rekursiya: 4721 → 472 → 47 → 4. Bu sonning birinchi raqamini topadi.' },
    { q: 'Bu kod nima chiqaradi?', code: R`s = "Python"
print(s[1:4].upper() + s[-1])`, o: ['{{YTHn}}', '{{yth}}', '{{PYTn}}', '{{YTHON}}'], a: 0, e: '{{s[1:4]}} → "yth", {{upper()}} → "YTH", {{s[-1]}} → "n".' },
    { q: 'Bu kod nima chiqaradi?', code: R`class A:
    n = 0
    def __init__(self):
        A.n += 1

for _ in range(3):
    A()
print(A.n)`, o: ['{{0}}', '{{1}}', '{{3}}', 'Xato beradi'], a: 2, e: 'Klass atributi {{n}} hamma obyektlar uchun umumiy — har bir obyekt yaratilganda 1 ga oshadi.' }
  ],
  tasks: [{
    title: 'FizzBuzz',
    text: R`1 dan 20 gacha sonlarni chiqaring, lekin:
- 3 ga boʻlinadigan sonlar oʻrniga {{Fizz}}
- 5 ga boʻlinadigan sonlar oʻrniga {{Buzz}}
- ham 3 ga, ham 5 ga boʻlinadiganlar oʻrniga {{FizzBuzz}}

~~~output
1
2
Fizz
4
Buzz
Fizz
7
...
14
FizzBuzz
16
...
~~~`,
    code: R`for i in range(1, 21):
    pass
`,
    solution: R`for i in range(1, 21):
    if i % 15 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)`,
    hint: 'Eng muhimi — tartib! Avval ikkala shartni ({{i % 3 == 0 and i % 5 == 0}} yoki {{i % 15 == 0}}) tekshiring, keyin alohida-alohida.',
    checks: [{ expect: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz\n16\n17\nFizz\n19\nBuzz' }]
  }]
});
})();
