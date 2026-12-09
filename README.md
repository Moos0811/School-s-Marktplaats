 <div align="center">

# 🎓 Schoolsmarktplaats

### Dé digitale marktplaats voor scholieren

Koop, verkoop en deel schoolspullen, samenvattingen en bijles op één centraal platform.

![Google Apps Script](https://img.shields.io/badge/Google%20Apps%20Script-4285F4?style=for-the-badge&logo=google&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Google Sheets](https://img.shields.io/badge/Google%20Sheets-34A853?style=for-the-badge&logo=googlesheets&logoColor=white)

[**Open de applicatie**](https://script.google.com/a/macros/fiorettileerling.nl/s/AKfycbxIa__nGi0Jwb-g8PRIjhE-qjUx6jokVLXlEXHPXUfR3uO6JQ79z1ErKGnhKApx8kUA/exec)

[Over het project](#over-het-project) •
[Functionaliteiten](#functionaliteiten) •
[Gebruiksaanwijzing](#gebruiksaanwijzing) •
[Technische werking](#technische-werking) •
[Projectdocumentatie](#projectdocumentatie)

</div>

---

<a name="over-het-project"></a>

## 📖 Over het project

Schoolsmarktplaats is een digitaal platform waarop 
scholieren schoolspullen, samenvattingen en bijles 
kunnen aanbieden en vinden.

Het platform is ontwikkeld voor het vak Informatica 
(SE 2) en richt zich op het toegankelijker, 
goedkoper en makkelijker maken van schoolbenodigdheden.

### Klantwens

Scholieren willen op een eenvoudige en betaalbare 
manier schoolspullen en schoolhulp vinden. Daarnaast 
willen zij hun eigen schoolspullen, samenvattingen 
en kennis kunnen aanbieden aan andere leerlingen.

---

<a name="functionaliteiten"></a>

## ✨ Functionaliteiten

| Functie | Beschrijving |
| --- | --- |
| 👤 Accounts | Inloggen en registreren |
| 🛒 Marktplaats | Schoolspullen aanbieden en zoeken |
| 📄 Samenvattingen | PDF-bestanden uploaden en downloaden |
| 🎓 Bijles | Bijles aanbieden en vinden |
| 💬 Chat | Contact opnemen met verkopers |
| 🤖 Zoekassistent | Aanbod vinden op basis van zoekwoorden |
| 🔍 Filters | Zoeken binnen verschillende categorieën |
| 💰 Commissie | Automatische berekening van 5% commissie |
| 🛡️ Bestandscontrole | Controleren van PDF-bestanden in de backend |

---

<a name="gebruiksaanwijzing"></a>

## 🚀 Gebruiksaanwijzing

### Aanbod bekijken

1. Open de applicatie via de demolink.
2. Log in of maak een account aan.
3. Bekijk het beschikbare aanbod.
4. Gebruik de zoekfunctie of categoriefilters.
5. Neem contact op met een verkoper via de chat.

### Een samenvatting uploaden

1. Klik op **Nieuw Aanbod**.
2. Selecteer de categorie **Samenvatting**.
3. Vul de titel, beschrijving en vraagprijs in.
4. Selecteer een PDF-bestand van maximaal 5 MB.
5. Klik op **Plaatsen**.

De advertentie verschijnt vervolgens in het overzicht. 
Andere gebruikers kunnen het bestand downloaden via 
de downloadknop.

---

<a name="technische-werking"></a>

## ⚙️ Technische werking

Schoolmarktplaats maakt gebruik van een frontend 
en een backend die met elkaar communiceren.

```mermaid
flowchart TD
    A[Gebruiker] --> B[Frontend]
    B --> C[Google Apps Script]
    C --> D{Bestandscontrole}
    D -->|Geldig| E[Google Drive]
    E --> F[Google Sheets]
    F --> G[Advertentie geplaatst]
    D -->|Ongeldig| H[Foutmelding]
```

### Gebruikte technologieën

| Technologie | Functie |
| --- | --- |
| HTML | Opbouw van de applicatie |
| CSS | Vormgeving |
| JavaScript | Interactie met de gebruiker |
| Google Apps Script | Backend en gegevensverwerking |
| Google Sheets | Database |
| Google Drive | Opslag van PDF-bestanden |

### Bestandsstructuur

```text
Schoolmarktplaats/
├── Code.gs
├── Index.html
├── Login.html
├── Marketplace.html
├── AddListing.html
├── ChatModal.html
├── AIChatModal.html
├── Scripts.html
├── Styles.html
└── README.md
```

### Database

De database bestaat uit drie tabbladen:

| Tabblad | Opgeslagen gegevens |
| --- | --- |
| Gebruikers | Accountgegevens |
| Aanbod | Advertenties, prijzen en downloadlinks |
| Berichten | Chatberichten tussen gebruikers |

---

## 🛡️ Bestandscontrole

De backend controleert een bestand voordat het 
wordt opgeslagen.

- Het bestand moet de extensie .pdf hebben.
- Het bestand mag maximaal 5 MB groot zijn.
- Het bestand moet beginnen met een PDF-bestandsheader.

Wanneer een bestand niet aan deze voorwaarden voldoet, 
wordt de verwerking gestopt en krijgt de gebruiker 
een foutmelding.

De bestaande gegevens in de database blijven 
bij een geweigerd bestand ongewijzigd.

---

## 🧪 Testen en verbeteren

Na de eerste gebruikersproeven hebben we de 
uploadfunctie verbeterd.

| Test | Resultaat |
| --- | --- |
| Geldige PDF uploaden | ✅ Geslaagd |
| PDF downloaden | ✅ Geslaagd |
| Word-bestand weigeren | ✅ Geslaagd |
| Hernoemd Word-bestand weigeren | ✅ Geslaagd |
| PDF groter dan 5 MB weigeren | ✅ Geslaagd |
| Schoolspullen aanbieden zonder PDF | ✅ Geslaagd |
| Uitleg bij categorie weergeven | ✅ Geslaagd |

De bestandscontrole is uitgebreid naar de backend. 
Daarnaast is een uitlegtekst toegevoegd om de 
uploadfunctie makkelijker vindbaar te maken.

---

## 💰 Verdienmodel

Het verdienmodel van Schoolmarktplaats is gebaseerd 
op een commissie van 5%.

| Voorbeeld | Bedrag |
| --- | ---: |
| Verkoopprijs | €10,00 |
| Commissie (5%) | €0,50 |
| Netto voor de verkoper | €9,50 |

De commissie wordt automatisch berekend.

De applicatie verwerkt momenteel geen echte betalingen. 
Het verdienmodel is onderdeel van het ontwerp.

---

<a name="projectdocumentatie"></a>

## 📋 Projectdocumentatie

De ontwikkeling van het project is vastgelegd 
in de volgende GitHub-issues.

| Fase | Documentatie |
| --- | --- |
| D | [Klantvraag en ontwerp](https://github.com/Moos0811/School-s-Marktplaats/issues/4) |
| E | [Bouw en eerste tests](https://github.com/Moos0811/School-s-Marktplaats/issues/7) |
| I | [Verbetering en hertests](https://github.com/Moos0811/School-s-Marktplaats/issues/5) |
| M | [Uitleg en samenwerking](https://github.com/Moos0811/School-s-Marktplaats/issues/6) |

---

## 👥 Projectteam

| Teamlid | Rol |
| --- | --- |
| Moos | Manager & Marketing |
| Lucas | Product |
| Sven | Kwaliteit |

---

## 🔗 Code en demo

- [GitHub-repository](https://github.com/Moos0811/School-s-Marktplaats)
- [Open de applicatie](VUL-HIER-DE-DEMOLINK-IN)

---

<div align="center">

**Schoolmarktplaats**

Samen maken we school makkelijker en betaalbaarder.

Ontwikkeld voor Informatica | SE 2 | 5 VWO

</div>
