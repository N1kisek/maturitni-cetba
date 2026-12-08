# Šablona pro další knihy

Vzorová kniha je **Revizor** (`knihy/revizor.json`). Každá nová kniha má mít stejnou strukturu, stejnou hloubku a stejný tón. Stránka `kniha.html?id=<id>` načte `knihy/<id>.json` a vykreslí 6 záložek: Přehled, Rozbor, Děj, Postavy, Kvíz a K ústní. Pole, které chybí, se prostě nezobrazí, ale cílem je mít vyplněné všechno.

## Jak přidat knihu

1. Vytvoř `knihy/<id>.json`. `id` je malými písmeny, bez diakritiky, s pomlčkami (např. `maly-princ`). Musí být stejné jako pole `id` v JSONu.
2. Přidej řádek do `KNIHY` v `index.html` (id, název, autor, rok, 2–3 tagy: druh, žánr, směr).
3. Ve **studyhubu** přidej položku do `ITEMS` s `tab: "maturita"`. Jako obrázek použij obálku `<id>.svg` ve stejném stylu jako `revizor.svg`: kniha na béžovém pozadí, autor, název velkým písmem a jeden jednoduchý symbol.

## Pole a kolik toho má být

Počty jsou podle Revizora. Mírně se mohou lišit podle knihy (román má jiné části než drama).

| Pole | Co obsahuje | Rozsah jako u Revizora |
|---|---|---|
| `id`, `nazev`, `autor`, `rok_vydani`, `zeme`, `obdobi` | Hlavička | Autor celým jménem |
| `zakladni` | `literarni_druh`, `literarni_zanr`, `literarni_forma`, `smer`, `motto` | Krátké věty; `motto` jen pokud kniha nějaké má |
| `analyza.tema` | Téma díla | 2–3 věty (~230 znaků) |
| `analyza.motivy` | Seznam motivů | ~9 krátkých položek |
| `analyza.casoprostor` | `misto`, `cas` | 1–2 věty každé |
| `analyza.kompozice` | `popis` + `struktura_dramatu` u dramatu, `struktura` u prózy (fáze, kde, co) | Popis ~360 znaků; 5 fází: expozice, kolize, krize, peripetie, katastrofa. U prózy místo nich hlavní části nebo kapitoly. |
| `analyza.vypravec` | Vypravěč / er-forma / ich-forma | 1–2 věty |
| `analyza.typy_promluv` | Typy promluv | ~6 položek „druh – k čemu slouží“ |
| `analyza.jazyk` | `popis` + `prostredky` (název, příklad) | ~9 prostředků, každý s konkrétním příkladem z knihy |
| `postavy` | `jmeno`, `role` (`hlavni`/`vedlejsi`), `popis`, `povaha`, `vyvoj` | ~12 postav; hlavní mají 150–190 znaků v každém poli, vedlejší stačí kratší |
| `vztahy` | `od`, `k`, `vztah` | ~6 nejdůležitějších vztahů |
| `dej_uvod` | `text` + `udaje` (k, v): Kde, Kdy, Kdo, Výchozí situace, O co jde | Zasazení na začátek záložky Děj: 4–5 vět, kde a kdy se to děje, kdo je kdo a co se stalo před začátkem. Čtenář, který knihu nezná, musí hned vědět, o co jde. |
| `dej_deleni` | Jedna věta, jak je Děj rozdělený | Např. „Části odpovídají pěti dějstvím hry.“ nebo „Novela nemá kapitoly, rozdělení je jen pro přehlednost.“ |
| `dej` | Části: `cast`, `souhrn`, `shrnuti` (body), `klic` | **Podrobně**: asi 10 bodů na část, každý bod 1–2 věty s konkrétními událostmi a jmény. `souhrn` = 1 věta, `klic` = proč je část důležitá pro celek. Počet částí se řídí knihou, viz níže. |
| `kontext` | `autor` (5 bodů), `dalsi_dila` (5), `doba` (4), `smer` (věta), `podobna_dila` (5× autor + dílo) | Body pro ústní zkoušku |
| `smysl_dila` | Hlavní myšlenka | 2–3 věty |
| `rychle_opakovani` | Tahák | ~7 řádků, to nejdůležitější na jeden pohled |
| `kviz` | `otazka`, `moznosti` (4), `spravne` (index od 0) | ~12 otázek: druh/žánr, postavy, děj, kompozice, jazyk, kontext. Špatné možnosti mají být uvěřitelné. |
| `interpretace` | `nazev`, `vyklad`, `body` (tema, text) | Výklad názvu + ~4 sporné/zajímavé otázky |
| `ukazky` | `nazev`, `kde`, `text`, `otazky` (q, a) | ~3 známá místa z knihy, u každého ~4 otázky jako u maturity (zasaď do kontextu, téma úryvku, prostředky, postavy). `text` nechat prázdný: úryvek si student najde v knize nebo v maturitním listu. |
| `maturitni_otazky` | `q`, `a` | ~5 otázek, které se u ústní ptají, s krátkou odpovědí |

## Jak rozdělit Děj

Počet částí **není pevný**, řídí se knihou:

1. **Kniha má vlastní dělení** (dějství, díly, kapitoly): Děj ho kopíruje, jedna část = jedno dějství / díl / kapitola. Nadpis části začíná podle knihy, např. „2. dějství – …“, „II. díl – …“, „Kapitola 3 – …“.
2. **Kniha má hodně krátkých kapitol** (zhruba přes 10): kapitoly se seskupí do logických celků podle děje a v nadpisu je rozsah, např. „Kapitoly 1–6 – Příjezd do města“. Žádná kapitola se nevynechá.
3. **Kniha dělení nemá** (povídka, novela jako Kulička): části se pojmenují podle místa nebo události, obvykle 4–6 částí. Do `dej_deleni` se napíše, že rozdělení je jen pro přehlednost a v knize není.

Vždy vyplň `dej_deleni`, ať je jasné, které z toho platí.

## Styl textu

- Česky, srozumitelně, pro studenta. Krátké věty, žádná vata.
- Konkrétně: jména, místa, události. Ne „hlavní hrdina zažije různé věci“.
- Fakta musí sedět s knihou. Co je nejisté (čísla, citace), ověř nebo vynech.
- Pomlčka v textu je „–“, uvozovky „…“.
