/* Qoʻllanma (shpargalka) va mashq maydoni namunalari */
(() => {
const R = String.raw;

window.QOLLANMA = [
  { icon: '🖨️', title: 'Chiqarish va kiritish', lesson: 'print', code: R`print("Salom")              # ekranga chiqarish
print("a", "b", sep="-")     # a-b
print("Salom", end=" ")      # yangi qatorsiz
print("1-qator\n2-qator")    # \n — yangi qator

ism = input("Ismingiz: ")    # har doim str qaytaradi
yosh = int(input("Yosh: "))  # songa aylantirish` },
  { icon: '📦', title: 'Oʻzgaruvchilar va turlar', lesson: 'turlar', code: R`son = 42            # int
narx = 3.5          # float
ism = "Ali"         # str
rost = True         # bool
hech = None         # None

type(son)           # <class 'int'>
int("12")           # 12
float("3.5")        # 3.5
str(100)            # "100"
a, b = b, a         # qiymatlarni almashtirish` },
  { icon: '➗', title: 'Operatorlar', lesson: 'operatorlar', code: R`7 + 2    # 9      qoʻshish
7 - 2    # 5      ayirish
7 * 2    # 14     koʻpaytirish
7 / 2    # 3.5    boʻlish
7 // 2   # 3      butun boʻlish
7 % 2    # 1      qoldiq
7 ** 2   # 49     daraja

x += 1   # x = x + 1
abs(-5), round(3.14159, 2), max(1, 5), min(1, 5)` },
  { icon: '🔤', title: 'Satrlar', lesson: 'satr-metodlari', code: R`s = "Python"
s[0], s[-1]          # 'P', 'n'
s[1:4]               # 'yth'
s[::-1]              # 'nohtyP'
len(s)               # 6
s.upper(), s.lower(), s.title()
"  hi  ".strip()     # 'hi'
"a,b,c".split(",")   # ['a', 'b', 'c']
"-".join(["a", "b"]) # 'a-b'
s.replace("P", "J")  # 'Jython'
"th" in s            # True
f"{ism} {yosh + 1}"  # f-satr
f"{3.14159:.2f}"     # '3.14'
f"{1000000:,}"       # '1,000,000'` },
  { icon: '⚖️', title: 'Taqqoslash va mantiq', lesson: 'mantiq', code: R`==  !=  >  <  >=  <=
and   or   not
1 < x < 10           # zanjirli taqqoslash
"a" in "salom"       # True

bool(0), bool(""), bool(None)    # False
bool(5), bool("a"), bool([1])    # True` },
  { icon: '🔀', title: 'Shartlar', lesson: 'if', code: R`if ball >= 90:
    print("Aʼlo")
elif ball >= 70:
    print("Yaxshi")
else:
    print("Harakat qiling")

holat = "juft" if n % 2 == 0 else "toq"` },
  { icon: '🔁', title: 'Sikllar', lesson: 'for', code: R`for i in range(5):          # 0..4
for i in range(1, 11):       # 1..10
for i in range(10, 0, -1):   # 10..1
for harf in "salom":
for i, x in enumerate(royxat, 1):

while shart:
    ...

break       # siklni toʻxtatish
continue    # keyingi qadamga oʻtish
pass        # hech narsa qilmaslik` },
  { icon: '📋', title: 'Roʻyxatlar (list)', lesson: 'royxat', code: R`r = [3, 1, 2]
r.append(4)          # oxiriga qoʻshish
r.insert(0, 9)       # 0-oʻringa
r.extend([5, 6])     # roʻyxat qoʻshish
r.remove(9)          # qiymat boʻyicha oʻchirish
r.pop()              # oxirgisini olish
del r[0]             # indeks boʻyicha oʻchirish
r.sort()             # joyida saralash
sorted(r, reverse=True)
sum(r), min(r), max(r), len(r)
r.count(1), r.index(2)
b = r.copy()         # nusxa (b = r emas!)` },
  { icon: '📒', title: 'Lugʻatlar (dict)', lesson: 'lugat', code: R`d = {"ism": "Ali", "yosh": 20}
d["ism"]                 # 'Ali'
d["shahar"] = "Toshkent" # qoʻshish / oʻzgartirish
d.get("tel", "yoʻq")     # xatosiz olish
del d["yosh"]            # oʻchirish
"ism" in d               # kalit bormi?
d.keys(), d.values(), d.items()

for kalit, qiymat in d.items():
    print(kalit, qiymat)

sanoq[x] = sanoq.get(x, 0) + 1   # sanash` },
  { icon: '🧺', title: 'Tuple va set', lesson: 'set', code: R`t = (1, 2, 3)        # tuple — oʻzgarmas
bitta = (5,)         # bitta elementli
x, y, z = t          # ochish (unpacking)

s = {1, 2, 2, 3}     # {1, 2, 3}
bosh = set()         # boʻsh toʻplam ({} emas!)
s.add(4); s.discard(1)
a | b    # birlashma
a & b    # kesishma
a - b    # ayirma
set(royxat)          # dublikatlarni olib tashlash` },
  { icon: '🧩', title: 'Funksiyalar', lesson: 'funksiya', code: R`def salom(ism, salom="Salom"):
    """Hujjat satri"""
    return f"{salom}, {ism}!"

salom("Ali")
salom(ism="Vali", salom="Hey")

def yigindi(*sonlar):     # tuple
    return sum(sonlar)

def info(**malumot):      # dict
    print(malumot)

kvadrat = lambda x: x * x
sorted(r, key=lambda t: t[1])` },
  { icon: '⚡', title: 'Comprehension', lesson: 'comprehension', code: R`[x * x for x in range(5)]
[x for x in r if x > 0]
["juft" if x % 2 == 0 else "toq" for x in r]
{s: len(s) for s in sozlar}
{x % 3 for x in range(10)}
sum(x for x in r if x > 0)
any(x > 10 for x in r)
all(x > 0 for x in r)` },
  { icon: '🛡️', title: 'Xatolar', lesson: 'xatolar', code: R`try:
    son = int(input("Son: "))
    print(10 / son)
except ValueError:
    print("Son emas!")
except ZeroDivisionError as e:
    print("Xato:", e)
else:
    print("Xato boʻlmadi")
finally:
    print("Har doim")

raise ValueError("Notoʻgʻri qiymat")` },
  { icon: '📄', title: 'Fayllar', lesson: 'fayllar', code: R`with open("f.txt", "w", encoding="utf-8") as f:
    f.write("Salom\n")              # yozish

with open("f.txt", "a", encoding="utf-8") as f:
    f.write("Yana\n")               # qoʻshish

with open("f.txt", encoding="utf-8") as f:
    matn = f.read()                 # hammasi
    # yoki: for qator in f: ...

import json
json.dump(data, f, ensure_ascii=False)
data = json.load(f)` },
  { icon: '🏛️', title: 'Klasslar', lesson: 'oop', code: R`class Hayvon:
    def __init__(self, ism):
        self.ism = ism

    def ovoz(self):
        return "..."

    def __str__(self):
        return f"Hayvon: {self.ism}"

class It(Hayvon):
    def __init__(self, ism, zot):
        super().__init__(ism)
        self.zot = zot

    def ovoz(self):
        return "Vov!"

it = It("Bobik", "ovcharka")
print(it, it.ovoz())
isinstance(it, Hayvon)    # True` },
  { icon: '🧰', title: 'Foydali modullar', lesson: 'modullar', code: R`import math
math.sqrt(16), math.pi, math.ceil(4.2)

import random
random.randint(1, 6)
random.choice(["a", "b"])
random.shuffle(royxat)

from datetime import date, datetime
date.today()
datetime.now().strftime("%d.%m.%Y %H:%M")

from collections import Counter
Counter("salom")` }
];

window.NAMUNALAR = [
  { title: '👋 Salom dunyo', code: R`# Mashq maydoniga xush kelibsiz!
# Bu yerda istalgan Python kodini yozib, sinab koʻrishingiz mumkin.

ism = input("Ismingiz nima? ")
print(f"Salom, {ism}! Python olamiga xush kelibsiz! 🐍")

for i in range(3, 0, -1):
    print(i, "...")
print("Boshladik! 🚀")
` },
  { title: '✖️ Koʻpaytirish jadvali', code: R`print("     ", end="")
for j in range(1, 10):
    print(f"{j:4}", end="")
print()
print("-" * 41)

for i in range(1, 10):
    print(f"{i:3} |", end="")
    for j in range(1, 10):
        print(f"{i * j:4}", end="")
    print()
` },
  { title: '🎲 Son topish oʻyini', code: R`import random

sir = random.randint(1, 100)
urinish = 0
print("Men 1 dan 100 gacha son oʻyladim!")

while True:
    try:
        taxmin = int(input("Taxminingiz: "))
    except ValueError:
        print("Son kiriting!")
        continue
    urinish += 1
    if taxmin < sir:
        print("Kattaroq ⬆️")
    elif taxmin > sir:
        print("Kichikroq ⬇️")
    else:
        print(f"🎉 Topdingiz! {urinish} ta urinishda.")
        break
` },
  { title: '🐚 Fibonachchi sonlari', code: R`def fibonachchi(n):
    """Birinchi n ta Fibonachchi sonini qaytaradi."""
    natija = []
    a, b = 0, 1
    for _ in range(n):
        natija.append(a)
        a, b = b, a + b
    return natija

print(fibonachchi(20))
` },
  { title: '🔢 Tub sonlar', code: R`def tub_mi(n):
    if n < 2:
        return False
    for i in range(2, int(n ** 0.5) + 1):
        if n % i == 0:
            return False
    return True

tublar = [x for x in range(1, 101) if tub_mi(x)]
print("1 dan 100 gacha tub sonlar:")
print(tublar)
print("Jami:", len(tublar), "ta")
` },
  { title: '✂️ Tosh-qaychi-qogʻoz', code: R`import random

variantlar = ["tosh", "qaychi", "qogʻoz"]
yutadi = {"tosh": "qaychi", "qaychi": "qogʻoz", "qogʻoz": "tosh"}

oyinchi = input("tosh / qaychi / qogʻoz: ").strip().lower()
kompyuter = random.choice(variantlar)
print("Kompyuter:", kompyuter)

if oyinchi not in variantlar:
    print("Bunday variant yoʻq!")
elif oyinchi == kompyuter:
    print("Durang 🤝")
elif yutadi[oyinchi] == kompyuter:
    print("Siz yutdingiz! 🏆")
else:
    print("Kompyuter yutdi 🤖")
` },
  { title: '📊 Baholar statistikasi', code: R`baholar = {"Ali": 85, "Laylo": 97, "Vali": 72, "Sardor": 90, "Malika": 64}

print(f"{'Ism':<10}{'Ball':>6}  Grafik")
print("-" * 40)
for ism, ball in sorted(baholar.items(), key=lambda x: x[1], reverse=True):
    print(f"{ism:<10}{ball:>6}  {'█' * (ball // 5)}")

qiymatlar = list(baholar.values())
print("-" * 40)
print(f"Oʻrtacha: {sum(qiymatlar) / len(qiymatlar):.1f}")
print(f"Eng yaxshi: {max(baholar, key=baholar.get)}")
` },
  { title: '🔐 Parol generatori', code: R`import random
import string

def parol_yarat(uzunlik=12):
    belgilar = string.ascii_letters + string.digits + "!@#$%&*"
    return "".join(random.choice(belgilar) for _ in range(uzunlik))

for i in range(5):
    print(f"{i + 1}. {parol_yarat()}")
` }
];
})();
