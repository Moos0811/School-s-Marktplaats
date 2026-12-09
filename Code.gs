// ==========================================
// 1. WEB APP ENTRY POINT
// ==========================================
function doGet() {
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('School Marktplaats')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// ==========================================
// 2. MENU & POP-UP (Binnen Google Sheets)
// ==========================================
function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('School Marktplaats')
    .addItem('Marktplaats Openen (Pop-up)', 'openMarketplaceDialog')
    .addSeparator()
    .addItem('Database Inrichten / Herstellen', 'setupDatabaseSheets')
    .addToUi();
  try {
    openMarketplaceDialog();
  } catch (e) {}
}

function openMarketplaceDialog() {
  const html = HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setWidth(1020)
    .setHeight(720);
  SpreadsheetApp.getUi().showModalDialog(html, 'School Marktplaats');
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

// ==========================================
// 3. DATABASE SETUP (UITGEBREID AANBOD + PDF KOLOM)
// ==========================================
function setupDatabaseSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  let userSheet = ss.getSheetByName('Gebruikers');
  if (!userSheet) {
    userSheet = ss.insertSheet('Gebruikers');
    userSheet.appendRow(['Gebruikersnaam', 'Wachtwoord', 'Email', 'Klas']);
  }
  
  const userData = userSheet.getDataRange().getValues();
  let svenExists = userData.some(row => String(row[0]).toLowerCase() === 'sven');
  if (!svenExists) {
    userSheet.appendRow(['Sven', '123', 'sven@school.nl', '4HAVO']);
    userSheet.appendRow(['Jan', 'geheim123', 'jan@school.nl', '4HAVO']);
    userSheet.appendRow(['Sophie', '1234', 'sophie@school.nl', '5VWO']);
    userSheet.appendRow(['Lars', '1234', 'lars@school.nl', '3MAVO']);
    userSheet.appendRow(['Emma', '1234', 'emma@school.nl', '4HAVO']);
    userSheet.appendRow(['Lucas', '1234', 'lucas@school.nl', '5HAVO']);
  }
  
  let itemSheet = ss.getSheetByName('Aanbod');
  if (itemSheet) {
    ss.deleteSheet(itemSheet);
  }
  
  itemSheet = ss.insertSheet('Aanbod');
  itemSheet.appendRow(['ID', 'Categorie', 'Titel', 'Beschrijving', 'Prijs', 'Commissie (5%)', 'Verkoper', 'Status', 'BestandURL']);
  
  const sampleItems = [
    ['ITEM-101', 'Schoolspullen', 'Grafische Rekenmachine TI-84 Plus CE', 'Zo goed als nieuw, inclusief oplaadkabel en beschermhoes.', 55.00, 2.75, 'Jan', 'Actief', ''],
    ['ITEM-102', 'Samenvatting', 'Samenvatting Economie Domein E & F', 'Compleet overzicht met oefenopgaven en uitwerkingen (4 HAVO).', 4.50, 0.23, 'Sven', 'Actief', ''],
    ['ITEM-103', 'Bijles', 'Bijles Wiskunde B (Bovenbouw)', 'Hulp bij algebra, formules en meetkunde door 5VWO leerling.', 12.50, 0.63, 'Jan', 'Actief', ''],
    ['ITEM-104', 'Schoolspullen', 'De Grote Bosatlas 56e Druk', 'Kleine gebruikssporen op de kaft, van binnen helemaal schoon.', 32.50, 1.63, 'Sophie', 'Actief', ''],
    ['ITEM-105', 'Schoolspullen', 'Binas Bovenbouw Informatieboek 6e editie', 'Onmisbaar voor Biologie, Natuurkunde en Scheikunde.', 18.00, 0.90, 'Lars', 'Actief', ''],
    ['ITEM-106', 'Samenvatting', 'Eindexamensamenvatting Biologie VWO', 'Alle onderwerpen kort en krachtig samengevat met duidelijke illustraties.', 6.00, 0.30, 'Sophie', 'Actief', ''],
    ['ITEM-107', 'Schoolspullen', 'Geodriehoek & Passer Set (Metal-box)', 'Professionele metalen passerset voor wiskunde en tekenen.', 3.50, 0.18, 'Sven', 'Actief', ''],
    ['ITEM-108', 'Bijles', 'Bijles Engels Spreken & Grammatica', 'Oefen je mondeling en grammatica met een vloeiend sprekende leerling.', 10.00, 0.50, 'Lars', 'Actief', ''],
    ['ITEM-109', 'Schoolspullen', 'Stabilo Boss Markerstiften (Set van 6 pastel)', 'Nog amper gebruikt, perfect voor samenvattingen maken.', 4.50, 0.23, 'Emma', 'Actief', ''],
    ['ITEM-110', 'Samenvatting', 'Geschiedenis Koude Oorlog & Verlichting', 'Overzichtelijke tijdlijn + alle kenmerkende aspecten uitgewerkt.', 3.50, 0.18, 'Emma', 'Actief', ''],
    ['ITEM-111', 'Bijles', 'Bijles Natuurkunde & Scheikunde 4 HAVO', 'Oefenen met formules, krachten en chemische rekenopdrachten.', 11.00, 0.55, 'Lucas', 'Actief', ''],
    ['ITEM-112', 'Schoolspullen', 'Examenbundel Nederlands HAVO 2024/2025', 'Ideaal voor examentraining begrijpend lezen en argumenteren.', 14.00, 0.70, 'Lucas', 'Actief', ''],
    ['ITEM-113', 'Samenvatting', 'Scheikunde Koolstofchemie & Reacties', 'Duidelijke overzichten van moleculen, bindingsafstanden en reactievergelijkingen.', 5.00, 0.25, 'Sophie', 'Actief', ''],
    ['ITEM-114', 'Schoolspullen', 'Casio FX-82NL Wetenschappelijke Rekenmachine', 'Goedgekeurde rekenmachine voor onderbouw en vmbo/havo/vwo examens.', 12.50, 0.63, 'Jan', 'Actief', ''],
    ['ITEM-115', 'Bijles', 'Bijles Frans Grammatica & Werkwoordvervoegingen', 'Stappenplan voor tijden, woordenschat en luistervaardigheid.', 9.50, 0.48, 'Emma', 'Actief', ''],
    ['ITEM-116', 'Samenvatting', 'Aardrijkskunde Wonen in Nederland & Klimaat', 'Inclusief kaarten, begrippenlijst en eindexamen-vragen.', 4.00, 0.20, 'Lars', 'Actief', ''],
    ['ITEM-117', 'Schoolspullen', 'Eastpak Rugzak Zwart (24L)', 'Stevige rugzak met laptopvak, lichte slijtage aan onderkant.', 22.00, 1.10, 'Sven', 'Actief', ''],
    ['ITEM-118', 'Schoolspullen', 'Woordenboek Duits-Nederlands Van Dale', 'Hardcover editie, vrijwel ongebruikt.', 15.00, 0.75, 'Lucas', 'Actief', '']
  ];

  sampleItems.forEach(row => itemSheet.appendRow(row));

  let msgSheet = ss.getSheetByName('Berichten');
  if (!msgSheet) {
    msgSheet = ss.insertSheet('Berichten');
    msgSheet.appendRow(['Tijdstip', 'Van', 'Aan', 'ItemID', 'Bericht']);
    msgSheet.appendRow(['10:15', 'Sven', 'Jan', 'ITEM-101', 'Hoi Jan, is de TI-84 rekenmachine nog te koop?']);
    msgSheet.appendRow(['10:18', 'Jan', 'Sven', 'ITEM-101', 'Hoi Sven! Ja zeker, morgen bij de kluisjes overdragen?']);
  }
  
  SpreadsheetApp.getUi().alert('Database succesvol heringericht met 18 schoolartikelen en PDF-ondersteuning!');
}

// ==========================================
// 4. INLOGGEN EN REGISTREREN LOGICA
// ==========================================
function verifyLogin(username, password) {
  if (String(username).toLowerCase() === 'sven' && String(password) === '123') {
    return { success: true, user: 'Sven' };
  }

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Gebruikers');
  if (!sheet) return { success: false, message: 'Database niet ingesteld.' };
  
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][0]).toLowerCase() === String(username).toLowerCase() && String(data[i][1]) === String(password)) {
      return { success: true, user: data[i][0] };
    }
  }
  return { success: false, message: 'Ongeldige combinatie van naam en wachtwoord.' };
}

function registerUser(username, password, email, klas) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Gebruikers');
  if (!sheet) return { success: false, message: 'Database niet ingesteld.' };
  
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][0]).toLowerCase() === String(username).toLowerCase()) {
      return { success: false, message: 'Gebruikersnaam is al in gebruik.' };
    }
  }
  
  sheet.appendRow([username, password, email, klas]);
  return { success: true, user: username };
}

// ==========================================
// 5. AANBOD LOGICA + PDF DRIVE UPLOAD
// ==========================================
function getMarketplaceItems(categoryFilter) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Aanbod');
  if (!sheet) return [];
  
  const data = sheet.getDataRange().getValues();
  data.shift();
  
  let items = data.map(row => ({
    id: row[0],
    categorie: row[1],
    titel: row[2],
    beschrijving: row[3],
    prijs: Number(row[4]).toFixed(2),
    commissie: Number(row[5]).toFixed(2),
    verkoper: row[6],
    status: row[7],
    bestandUrl: row[8] || ''
  }));
  
  if (categoryFilter && categoryFilter !== 'Alles') {
    items = items.filter(item => item.categorie === categoryFilter);
  }
  
  return items;
}

function addMarketplaceItem(itemData) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Aanbod');
  if (!sheet) return { success: false, message: 'Database niet gevonden.' };
  
  const id = 'ITEM-' + Date.now().toString().slice(-5);
  const prijs = parseFloat(itemData.prijs) || 0;
  const commissie = (prijs * 0.05).toFixed(2);
  let fileUrl = '';
// Controle van het PDF-bestand in de backend
if (itemData.pdfBase64 || itemData.pdfFileName) {

  const fileName = String(itemData.pdfFileName || '');

  if (!fileName.toLowerCase().endsWith('.pdf')) {
    return {
      success: false,
      message: 'Alleen PDF-bestanden zijn toegestaan.'
    };
  }

  let bytes;

  try {
    bytes = Utilities.base64Decode(
      String(itemData.pdfBase64 || '').replace(/\s/g, '')
    );
  } catch (e) {
    return {
      success: false,
      message: 'Het bestand kan niet worden gelezen.'
    };
  }

  if (bytes.length > 5 * 1024 * 1024) {
    return {
      success: false,
      message: 'Het bestand is groter dan 5 MB.'
    };
  }

  const header = bytes.slice(0, 5)
    .map(b => String.fromCharCode(b))
    .join('');

  if (header !== '%PDF-') {
    return {
      success: false,
      message: 'Dit is geen geldig PDF-bestand.'
    };
  }
}
  if (itemData.pdfBase64 && itemData.pdfFileName) {
    try {
      const cleanBase64 = String(itemData.pdfBase64).replace(/\s/g, '');
      if (!cleanBase64) {
        return { success: false, message: 'Het gekozen PDF-bestand is leeg (0 KB).' };
      }

      const folderName = 'School Marktplaats Samenvattingen';
      const folders = DriveApp.getFoldersByName(folderName);
      const folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(folderName);

      const decodedBytes = Utilities.base64Decode(cleanBase64);
      const blob = Utilities.newBlob(decodedBytes, 'application/pdf', id + '_' + itemData.pdfFileName);
      const file = folder.createFile(blob);
      
      // Deelrechten instellen (met fallback voor schoolaccounts)
      try {
        file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      } catch (shareErr1) {
        try {
          file.setSharing(DriveApp.Access.DOMAIN_WITH_LINK, DriveApp.Permission.VIEW);
        } catch (shareErr2) {
          // Schoolbeheerder beperkt automatisch delen; bestand staat wel in Drive
        }
      }

      fileUrl = 'https://drive.google.com/uc?export=download&id=' + file.getId();
    } catch (e) {
      return { success: false, message: 'Fout bij uploaden van PDF: ' + e.message };
    }
  }
  
  sheet.appendRow([
    id,
    itemData.categorie,
    itemData.titel,
    itemData.beschrijving,
    prijs,
    commissie,
    itemData.verkoper,
    'Actief',
    fileUrl
  ]);
  
  return { success: true };
}

// ==========================================
// 6. CHAT LOGICA
// ==========================================
function getChatMessages(user1, user2, itemId) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Berichten');
  if (!sheet) return [];
  
  const data = sheet.getDataRange().getValues();
  data.shift();
  
  const u1 = String(user1).toLowerCase();
  const u2 = String(user2).toLowerCase();
  
  return data.filter(row => {
    const from = String(row[1]).toLowerCase();
    const to = String(row[2]).toLowerCase();
    const msgItemId = String(row[3]);
    
    const isPair = (from === u1 && to === u2) || (from === u2 && to === u1);
    const isItemMatch = itemId ? (msgItemId === String(itemId)) : true;
    return isPair && isItemMatch;
  }).map(row => ({
    tijdstip: row[0],
    van: row[1],
    aan: row[2],
    itemId: row[3],
    bericht: row[4]
  }));
}

function sendChatMessage(van, aan, itemId, bericht) {
  if (!bericht || !bericht.trim()) return { success: false };
  
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName('Berichten');
  if (!sheet) {
    sheet = ss.insertSheet('Berichten');
    sheet.appendRow(['Tijdstip', 'Van', 'Aan', 'ItemID', 'Bericht']);
  }
  
  const timestamp = new Date().toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' });
  sheet.appendRow([timestamp, van, aan, itemId || '', bericht.trim()]);
  
  return { success: true };
}

// ==========================================
// 7. SPRAAKZAME AI BOT ASSISTENT LOGICA
// ==========================================
function queryAiAssistant(prompt) {
  const items = getMarketplaceItems('Alles');
  const rawQuery = String(prompt || '').trim();
  const query = rawQuery.toLowerCase();

  if (!query) {
    return {
      success: true,
      foundMatches: false,
      message: 'Stel me gerust een vraag! Waar ben je naar op zoek op school?',
      recommendations: items.slice(0, 3)
    };
  }

  const greetings = ['hoi', 'hallo', 'hey', 'heey', 'heej', 'goeiemorgen', 'goedemorgen', 'goedemiddag', 'goedenavond', 'yo', 'mogguh', 'dag'];
  const polite = ['dank', 'dankjewel', 'bedankt', 'top', 'super', 'fijn', 'thx', 'thanks', 'danke'];

  if (greetings.some(g => query === g || query.startsWith(g + ' ') || query.startsWith(g + '!'))) {
    return {
      success: true,
      foundMatches: false,
      message: 'Hoi! Gezellig dat je er bent! Ik ben jouw slimme marktplaats-assistent. Waar ben je vandaag naar op zoek? Zoek je bijvoorbeeld een rekenmachine, samenvatting, Bosatlas of bijles?',
      recommendations: items.slice(0, 3)
    };
  }

  if (polite.some(p => query.includes(p))) {
    return {
      success: true,
      foundMatches: false,
      message: 'Graag gedaan! Laat het me gerust weten als je nog meer schoolspullen of samenvattingen zoekt. Succes met je lessen!',
      recommendations: []
    };
  }

  if (query.includes('hoe gaat het') || query.includes('alles goed')) {
    return {
      success: true,
      foundMatches: false,
      message: 'Met mij gaat het super, bedankt! Ik sta altijd klaar om te helpen zoeken in de marktplaats. Waar kan ik jou vandaag mee helpen?',
      recommendations: items.slice(0, 3)
    };
  }

  if (query.includes('wie ben jij') || query.includes('wie ben je') || query.includes('wat kun je') || query.includes('wat doe je')) {
    return {
      success: true,
      foundMatches: false,
      message: 'Ik ben de AI Zoekassistent van de School Marktplaats! Je kunt mij alles vragen over het aanbod op school. Type gewoon wat je zoekt (bijvoorbeeld ik zoek bijles wiskunde of heb je een examenbundel?) en ik spoor de artikelen direct voor je op!',
      recommendations: []
    };
  }

  const stopWords = new Set(['ik', 'zoek', 'een', 'de', 'het', 'van', 'in', 'is', 'op', 'te', 'koop', 'heb', 'je', 'voor', 'met', 'en', 'om', 'er', 'wat', 'kan', 'zijn', 'me', 'mijn', 'zou', 'wil', 'graag', 'naar', 'kopen', 'vinden', 'iemand']);
  
  const keywords = query
    .replace(/[^\w\s]/gi, '')
    .split(/\s+/)
    .filter(word => word.length > 1 && !stopWords.has(word));

  if (keywords.length === 0) {
    return {
      success: true,
      foundMatches: false,
      message: 'Ik snap niet helemaal wat je precies zoekt! Vertel me gerust wat meer details, zoals het vak (bijv. Wiskunde, Biologie, Economie) of het artikel dat je nodig hebt.',
      recommendations: items.slice(0, 3)
    };
  }

  let matchedItems = items.filter(item => {
    const fullText = (item.titel + ' ' + item.beschrijving + ' ' + item.categorie + ' ' + item.verkoper).toLowerCase();
    return keywords.some(kw => fullText.includes(kw));
  });

  if (matchedItems.length === 0) {
    return {
      success: true,
      foundMatches: false,
      message: 'Ik heb in de database gezocht, maar ik kon op dit moment helaas geen aanbod vinden voor "' + rawQuery + '".\n\nGeen zorgen! Bekijk hieronder een paar van de meest populaire artikelen op het bord:',
      recommendations: items.slice(0, 4)
    };
  }

  return {
    success: true,
    foundMatches: true,
    message: 'Top! Ik heb ' + matchedItems.length + ' geschikt(e) artikel(en) voor je gevonden die aansluiten op je vraag! Klik gerust op een kaartje om direct de verkoper een berichtje te sturen:',
    recommendations: matchedItems
  };
}
