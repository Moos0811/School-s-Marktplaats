# Schoolsmarktplaats

Schoolsmarktplaats is een platform waarop scholieren schoolspullen, samenvattingen en bijles kunnen aanbieden en vinden. Het doel is om schoolbenodigdheden en schoolhulp makkelijker, goedkoper en toegankelijker te maken.

## Klantwens

De klant is een scholier die op een makkelijke en betaalbare manier schoolspullen, samenvattingen en bijles wil vinden. Daarnaast wil de klant zijn eigen oude schoolspullen, gemaakte samenvattingen of bijles eenvoudig kunnen aanbieden aan andere leerlingen.

## Hoofdissues

- [D) Klantvraag en ontwerp](https://github.com/Moos0811/School-s-Marktplaats/issues/4)
- [E) Bouw en eerste tests](https://github.com/Moos0811/School-s-Marktplaats/issues/7)
- [I) Verbetering en hertests](https://github.com/Moos0811/School-s-Marktplaats/issues/5)
- [M) Uitleg en samenwerking](https://github.com/Moos0811/School-s-Marktplaats/issues/6)

## Zo gebruik je het

1. Open de demo en log in of maak een account aan.
2. Bekijk het aanbod en zoek naar schoolspullen, samenvattingen of bijles.
3. Klik op een advertentie om contact op te nemen met de verkoper.
4. Klik op 'Nieuw Aanbod' om zelf een advertentie te plaatsen.
5. Kies een categorie en vul de titel, beschrijving en vraagprijs in.
6. Kies de categorie Samenvatting om een PDF-bestand te kunnen uploaden.
7. Klik op 'Plaatsen'. De advertentie verschijnt vervolgens in het overzicht.
8. Bij een samenvatting met een toegevoegd PDF-bestand verschijnt een downloadknop.

## Uploadfunctie

Gebruikers kunnen PDF-bestanden van maximaal 5 MB uploaden. De backend controleert de bestandsextensie, bestandsgrootte en bestandsheader. Geldige bestanden worden opgeslagen in Google Drive. De advertentiegegevens en downloadlink worden opgeslagen in Google Sheets.

Bij een ongeldig bestand verschijnt een foutmelding en wordt de advertentie niet opgeslagen.

## Verdienmodel

Ons verdienmodel is gebaseerd op een commissie van 5%. Bij het plaatsen van een advertentie berekent de applicatie automatisch de commissie en het bedrag dat overblijft voor de verkoper.

Bij een verkoopprijs van €10 bedraagt de commissie bijvoorbeeld €0,50 en blijft er €9,50 over voor de verkoper.

Dit is een mogelijk verdienmodel. De applicatie verwerkt momenteel geen echte betalingen.

## Technische werking

- HTML: de opbouw van de applicatie.
- CSS: de vormgeving van de applicatie.
- JavaScript: de interactie met de gebruiker.
- Google Apps Script: de backend en verwerking van gegevens.
- Google Sheets: de database voor gebruikers, advertenties en berichten.
- Google Drive: de opslag van PDF-bestanden.

De belangrijkste bestanden voor de uploadfunctie zijn Code.gs, Scripts.html en AddListing.html.

## Taakverdeling

- Manager: Moos
- Product: Lucas
- Kwaliteit: Sven
- Marketing: Moos

## Code en demo

- [Broncode](https://github.com/Moos0811/School-s-Marktplaats)
- [Open de demo](https://script.google.com/a/macros/fiorettileerling.nl/s/AKfycbxIa__nGi0Jwb-g8PRIjhE-qjUx6jokVLXlEXHPXUfR3uO6JQ79z1ErKGnhKApx8kUA/exec)
