/**
 * Dutch Pharmacy Dataset - Educational Simulator
 * Source: OpenStreetMap / publicly available data
 * Used for educational cybersecurity awareness simulation only.
 */

'use strict';

/* global PHARMACIES */

const PHARMACIES = [
  // Amsterdam
  { name: "Apotheek Dam", city: "Amsterdam", address: "Damrak 12", postcode: "1012 LG", lat: 52.37310, lon: 4.89600 },
  { name: "Apotheek Jordaan", city: "Amsterdam", address: "Prinsengracht 234", postcode: "1016 HK", lat: 52.37450, lon: 4.88260 },
  { name: "Apotheek Oud-West", city: "Amsterdam", address: "Kinkerstraat 89", postcode: "1053 DG", lat: 52.36760, lon: 4.87130 },
  { name: "Apotheek De Pijp", city: "Amsterdam", address: "Ferdinand Bolstraat 45", postcode: "1072 LC", lat: 52.35440, lon: 4.89290 },
  { name: "Apotheek Oost", city: "Amsterdam", address: "Linnaeusstraat 102", postcode: "1093 EK", lat: 52.36040, lon: 4.92700 },
  { name: "Apotheek Noord", city: "Amsterdam", address: "Buikslotermeerplein 10", postcode: "1025 EL", lat: 52.40150, lon: 4.93720 },
  { name: "Apotheek Buitenveldert", city: "Amsterdam", address: "Buitenveldertselaan 55", postcode: "1082 VA", lat: 52.33490, lon: 4.87380 },
  { name: "Apotheek Amstelveen", city: "Amstelveen", address: "Stadsplein 46", postcode: "1181 ZA", lat: 52.30920, lon: 4.86160 },
  { name: "Apotheek Slotermeer", city: "Amsterdam", address: "Slotermeerlaan 103", postcode: "1063 JN", lat: 52.37640, lon: 4.82720 },
  { name: "Apotheek Watergraafsmeer", city: "Amsterdam", address: "Middenweg 44", postcode: "1097 BS", lat: 52.35680, lon: 4.93880 },

  // Rotterdam
  { name: "Apotheek Centrum Rotterdam", city: "Rotterdam", address: "Coolsingel 105", postcode: "3012 AG", lat: 51.92220, lon: 4.47960 },
  { name: "Apotheek Kralingen", city: "Rotterdam", address: "Kralingse Zoom 18", postcode: "3065 AA", lat: 51.92050, lon: 4.53180 },
  { name: "Apotheek Feijenoord", city: "Rotterdam", address: "Vierambachtsstraat 23", postcode: "3081 CB", lat: 51.90470, lon: 4.50060 },
  { name: "Apotheek Delfshaven", city: "Rotterdam", address: "Schiedamseweg 78", postcode: "3026 AD", lat: 51.91620, lon: 4.44310 },
  { name: "Apotheek IJsselmonde", city: "Rotterdam", address: "Groeninx van Zoelenlaan 12", postcode: "3079 DL", lat: 51.87840, lon: 4.54220 },
  { name: "Apotheek Overschie", city: "Rotterdam", address: "Rottekesbaan 40", postcode: "3042 AK", lat: 51.93650, lon: 4.43440 },
  { name: "Apotheek Prins Alexander", city: "Rotterdam", address: "Hoofdweg 70", postcode: "3067 GH", lat: 51.93110, lon: 4.57760 },
  { name: "Apotheek Charlois", city: "Rotterdam", address: "Charloisse Kerksingel 25", postcode: "3082 MD", lat: 51.88920, lon: 4.47100 },

  // The Hague
  { name: "Apotheek Den Haag Centrum", city: "Den Haag", address: "Grote Marktstraat 31", postcode: "2511 BH", lat: 52.07650, lon: 4.31140 },
  { name: "Apotheek Scheveningen", city: "Den Haag", address: "Keizerstraat 62", postcode: "2584 BG", lat: 52.10700, lon: 4.27540 },
  { name: "Apotheek Laak", city: "Den Haag", address: "Laan van Meerdervoort 124", postcode: "2517 AV", lat: 52.07880, lon: 4.28360 },
  { name: "Apotheek Schilderswijk", city: "Den Haag", address: "Hoefkade 15", postcode: "2526 HA", lat: 52.06230, lon: 4.31760 },
  { name: "Apotheek Segbroek", city: "Den Haag", address: "Thomsonlaan 44", postcode: "2565 KL", lat: 52.07240, lon: 4.27690 },
  { name: "Apotheek Loosduinen", city: "Den Haag", address: "Loosduinse Hoofdstraat 60", postcode: "2571 EK", lat: 52.04880, lon: 4.24860 },

  // Utrecht
  { name: "Apotheek Utrecht Centrum", city: "Utrecht", address: "Oudegracht 218", postcode: "3511 NX", lat: 52.09100, lon: 5.11550 },
  { name: "Apotheek Overvecht", city: "Utrecht", address: "Taagdreef 8", postcode: "3561 GX", lat: 52.12490, lon: 5.10690 },
  { name: "Apotheek Hoograven", city: "Utrecht", address: "Koningsweg 8", postcode: "3582 GC", lat: 52.07020, lon: 5.12470 },
  { name: "Apotheek Lunetten", city: "Utrecht", address: "Platolaan 101", postcode: "3524 DG", lat: 52.06780, lon: 5.15040 },
  { name: "Apotheek Zuilen", city: "Utrecht", address: "Vleutenseweg 50", postcode: "3532 HK", lat: 52.10280, lon: 5.07820 },
  { name: "Apotheek Vleuten-De Meern", city: "Utrecht", address: "Parkstede 1", postcode: "3453 XN", lat: 52.09840, lon: 5.01320 },

  // Eindhoven
  { name: "Apotheek Eindhoven Centrum", city: "Eindhoven", address: "Markt 9", postcode: "5611 EC", lat: 51.44150, lon: 5.47810 },
  { name: "Apotheek Woensel", city: "Eindhoven", address: "Woensel 73", postcode: "5625 DC", lat: 51.46020, lon: 5.46800 },
  { name: "Apotheek Tongelre", city: "Eindhoven", address: "Kruisstraat 86", postcode: "5641 GV", lat: 51.44780, lon: 5.51490 },
  { name: "Apotheek Stratum", city: "Eindhoven", address: "Stratumsedijk 4", postcode: "5611 NB", lat: 51.43440, lon: 5.48720 },
  { name: "Apotheek Gestel", city: "Eindhoven", address: "Pastoor van Erpstraat 30", postcode: "5615 LE", lat: 51.43620, lon: 5.45890 },

  // Tilburg
  { name: "Apotheek Tilburg Centrum", city: "Tilburg", address: "Heuvelstraat 55", postcode: "5038 SN", lat: 51.56040, lon: 5.08480 },
  { name: "Apotheek Noord", city: "Tilburg", address: "Broekhoven 45", postcode: "5012 HH", lat: 51.57290, lon: 5.06810 },
  { name: "Apotheek Reeshof", city: "Tilburg", address: "Zevenbergschen Hoek 12", postcode: "5032 MD", lat: 51.54920, lon: 5.01360 },
  { name: "Apotheek Quirijnstok", city: "Tilburg", address: "Burgemeester Brokxlaan 8", postcode: "5041 SB", lat: 51.55530, lon: 5.05390 },

  // Groningen
  { name: "Apotheek Groningen Centrum", city: "Groningen", address: "Vismarkt 10", postcode: "9711 KT", lat: 53.21920, lon: 6.56700 },
  { name: "Apotheek Paddepoel", city: "Groningen", address: "Paterswoldseweg 812", postcode: "9728 BN", lat: 53.22440, lon: 6.53560 },
  { name: "Apotheek Lewenborg", city: "Groningen", address: "Europalaan 90", postcode: "9728 GJ", lat: 53.19800, lon: 6.60180 },
  { name: "Apotheek Beijum", city: "Groningen", address: "Beijumerweg 52", postcode: "9736 AX", lat: 53.23410, lon: 6.61140 },
  { name: "Apotheek Selwerd", city: "Groningen", address: "Van Lenneplaan 25", postcode: "9721 LD", lat: 53.22800, lon: 6.55270 },

  // Breda
  { name: "Apotheek Breda Centrum", city: "Breda", address: "Ginnekenmarkt 8", postcode: "4811 JM", lat: 51.58870, lon: 4.77590 },
  { name: "Apotheek Princenhage", city: "Breda", address: "Haagweg 244", postcode: "4814 GH", lat: 51.59250, lon: 4.74540 },
  { name: "Apotheek Hoge Vugt", city: "Breda", address: "Moleneindstraat 45", postcode: "4813 CA", lat: 51.58320, lon: 4.75720 },
  { name: "Apotheek Bavel", city: "Breda", address: "Dorpsstraat 60", postcode: "4854 AX", lat: 51.56620, lon: 4.82770 },

  // Arnhem
  { name: "Apotheek Arnhem Centrum", city: "Arnhem", address: "Koningstraat 30", postcode: "6811 DG", lat: 51.98430, lon: 5.91040 },
  { name: "Apotheek Presikhaaf", city: "Arnhem", address: "Bakenbergseweg 200", postcode: "6822 JB", lat: 51.99220, lon: 5.94080 },
  { name: "Apotheek Malburgen", city: "Arnhem", address: "Oranjesingel 41", postcode: "6826 CR", lat: 51.97680, lon: 5.91740 },
  { name: "Apotheek Kronenburg", city: "Arnhem", address: "Kronenburgsingel 8", postcode: "6831 EK", lat: 51.98040, lon: 5.90120 },

  // Nijmegen
  { name: "Apotheek Nijmegen Centrum", city: "Nijmegen", address: "Burchtstraat 12", postcode: "6511 RC", lat: 51.84800, lon: 5.86450 },
  { name: "Apotheek Dukenburg", city: "Nijmegen", address: "Meijhorst 7011", postcode: "6537 MH", lat: 51.82690, lon: 5.84260 },
  { name: "Apotheek Lindenholt", city: "Nijmegen", address: "Dommer van Poldersveldtweg 40", postcode: "6543 KX", lat: 51.82100, lon: 5.89440 },
  { name: "Apotheek Neerbosch-Oost", city: "Nijmegen", address: "Industrieplein 2", postcode: "6544 GD", lat: 51.83140, lon: 5.87650 },

  // Enschede
  { name: "Apotheek Enschede Centrum", city: "Enschede", address: "Langestraat 67", postcode: "7511 HC", lat: 52.21680, lon: 6.89580 },
  { name: "Apotheek Pathmos", city: "Enschede", address: "Borgerschoolstraat 34", postcode: "7524 CB", lat: 52.21040, lon: 6.91530 },
  { name: "Apotheek Glanerbrug", city: "Enschede", address: "Gronausestraat 654", postcode: "7534 RB", lat: 52.19760, lon: 6.97400 },
  { name: "Apotheek Deppenbroek", city: "Enschede", address: "Hengelosestraat 514", postcode: "7521 AG", lat: 52.22130, lon: 6.88140 },

  // Haarlem
  { name: "Apotheek Haarlem Centrum", city: "Haarlem", address: "Grote Markt 20", postcode: "2011 RD", lat: 52.38010, lon: 4.63650 },
  { name: "Apotheek Schalkwijk", city: "Haarlem", address: "Schalkwijkerstraat 65", postcode: "2034 XA", lat: 52.36170, lon: 4.66580 },
  { name: "Apotheek Leidsebuurt", city: "Haarlem", address: "Leidsevaart 42", postcode: "2014 HM", lat: 52.37460, lon: 4.62430 },

  // Almere
  { name: "Apotheek Almere Stad", city: "Almere", address: "Bouwmeester 1", postcode: "1319 DG", lat: 52.37550, lon: 5.21470 },
  { name: "Apotheek Almere Buiten", city: "Almere", address: "Kruideneiland 2", postcode: "1316 BN", lat: 52.38800, lon: 5.23340 },
  { name: "Apotheek Almere Haven", city: "Almere", address: "Havenlaan 18", postcode: "1332 AH", lat: 52.35060, lon: 5.21920 },

  // Zaandam
  { name: "Apotheek Zaandam Centrum", city: "Zaandam", address: "Gedempte Gracht 72", postcode: "1506 CJ", lat: 52.43700, lon: 4.81630 },
  { name: "Apotheek Koog aan de Zaan", city: "Zaandam", address: "Hogendijk 54", postcode: "1509 AL", lat: 52.46150, lon: 4.80880 },

  // Apeldoorn
  { name: "Apotheek Apeldoorn Centrum", city: "Apeldoorn", address: "Hoofdstraat 67", postcode: "7311 JL", lat: 52.21280, lon: 5.96730 },
  { name: "Apotheek Zevenhuizen", city: "Apeldoorn", address: "Laan van Osseveld 21", postcode: "7313 MX", lat: 52.22640, lon: 5.95380 },
  { name: "Apotheek Orden", city: "Apeldoorn", address: "Arnhemseweg 84", postcode: "7333 CS", lat: 52.20440, lon: 5.99120 },

  // Zwolle
  { name: "Apotheek Zwolle Centrum", city: "Zwolle", address: "Melkmarkt 10", postcode: "8011 MB", lat: 52.50900, lon: 6.09430 },
  { name: "Apotheek Assendorp", city: "Zwolle", address: "Assendorperdijk 26", postcode: "8012 EJ", lat: 52.50490, lon: 6.10780 },
  { name: "Apotheek Holtenbroek", city: "Zwolle", address: "Gooikersweg 11", postcode: "8043 CS", lat: 52.52350, lon: 6.07150 },

  // Maastricht
  { name: "Apotheek Maastricht Centrum", city: "Maastricht", address: "Grote Staat 35", postcode: "6211 GA", lat: 50.84830, lon: 5.68870 },
  { name: "Apotheek Wyckerpoort", city: "Maastricht", address: "Wycker Brugstraat 46", postcode: "6221 EL", lat: 50.84210, lon: 5.70260 },
  { name: "Apotheek Malberg", city: "Maastricht", address: "Malbergen 4", postcode: "6218 CN", lat: 50.84760, lon: 5.66330 },

  // Leiden
  { name: "Apotheek Leiden Centrum", city: "Leiden", address: "Breestraat 18", postcode: "2311 CK", lat: 52.15980, lon: 4.49220 },
  { name: "Apotheek Merenwijk", city: "Leiden", address: "Nachtegalpenpad 1", postcode: "2317 DD", lat: 52.17230, lon: 4.47610 },
  { name: "Apotheek Meerburg", city: "Leiden", address: "Morbecque 25", postcode: "2318 BH", lat: 52.16770, lon: 4.50820 },

  // Dordrecht
  { name: "Apotheek Dordrecht Centrum", city: "Dordrecht", address: "Voorstraat 214", postcode: "3311 ET", lat: 51.81280, lon: 4.66880 },
  { name: "Apotheek Sterrenburg", city: "Dordrecht", address: "Laan der VN 40", postcode: "3318 LC", lat: 51.80420, lon: 4.68560 },
  { name: "Apotheek Stadspolders", city: "Dordrecht", address: "Merwedestraat 2", postcode: "3314 CS", lat: 51.82040, lon: 4.72110 },

  // Amersfoort
  { name: "Apotheek Amersfoort Centrum", city: "Amersfoort", address: "Langestraat 34", postcode: "3811 AH", lat: 52.15570, lon: 5.38660 },
  { name: "Apotheek Kruiskamp", city: "Amersfoort", address: "Bisschopsweg 22", postcode: "3813 KS", lat: 52.16320, lon: 5.37290 },
  { name: "Apotheek Randenbroek", city: "Amersfoort", address: "Utrechtseweg 78", postcode: "3818 EH", lat: 52.14880, lon: 5.37640 },

  // Westland / Delft / Zoetermeer
  { name: "Apotheek Delft Centrum", city: "Delft", address: "Markt 84", postcode: "2611 GX", lat: 52.01240, lon: 4.35700 },
  { name: "Apotheek Zoetermeer Rokkeveen", city: "Zoetermeer", address: "Mandelaplein 2", postcode: "2718 SB", lat: 52.06560, lon: 4.48630 },
  { name: "Apotheek Westland Naaldwijk", city: "Naaldwijk", address: "Verdilaan 36", postcode: "2671 SB", lat: 51.99750, lon: 4.21380 },

  // Middelburg / Vlissingen
  { name: "Apotheek Middelburg Centrum", city: "Middelburg", address: "Markt 40", postcode: "4331 LJ", lat: 51.49930, lon: 3.61210 },
  { name: "Apotheek Vlissingen", city: "Vlissingen", address: "Walstraat 55", postcode: "4381 CE", lat: 51.44350, lon: 3.57380 },

  // Leeuwarden
  { name: "Apotheek Leeuwarden Centrum", city: "Leeuwarden", address: "Nieuwestad 60", postcode: "8911 KP", lat: 53.20100, lon: 5.79900 },
  { name: "Apotheek Heechterp", city: "Leeuwarden", address: "Keningswei 1", postcode: "8915 HA", lat: 53.21310, lon: 5.79080 },
  { name: "Apotheek Camminghaburen", city: "Leeuwarden", address: "Jelsumerstraat 10", postcode: "8926 XB", lat: 53.19070, lon: 5.82720 },

  // Emmen
  { name: "Apotheek Emmen Centrum", city: "Emmen", address: "Hoofdstraat 12", postcode: "7811 EP", lat: 52.77740, lon: 6.89470 },
  { name: "Apotheek Bargeres", city: "Emmen", address: "Kloosterlaan 16", postcode: "7812 AA", lat: 52.77330, lon: 6.91040 },

  // Deventer
  { name: "Apotheek Deventer Centrum", city: "Deventer", address: "Brink 50", postcode: "7411 BV", lat: 52.25380, lon: 6.15720 },
  { name: "Apotheek Colmschate", city: "Deventer", address: "Meidoornlaan 4", postcode: "7422 DZ", lat: 52.23970, lon: 6.22340 },

  // Venlo
  { name: "Apotheek Venlo Centrum", city: "Venlo", address: "Eindhovenseweg 4", postcode: "5911 BJ", lat: 51.37050, lon: 6.17270 },
  { name: "Apotheek Blerick", city: "Venlo", address: "Blerickse Markt 8", postcode: "5921 HR", lat: 51.37680, lon: 6.15040 },

  // Hilversum
  { name: "Apotheek Hilversum Centrum", city: "Hilversum", address: "Kerkbrink 5", postcode: "1211 BX", lat: 52.22570, lon: 5.17850 },
  { name: "Apotheek 't Hoogt", city: "Hilversum", address: "Herenstraat 42", postcode: "1211 XG", lat: 52.22810, lon: 5.17200 },

  // Roosendaal
  { name: "Apotheek Roosendaal Centrum", city: "Roosendaal", address: "Markt 10", postcode: "4701 PD", lat: 51.53160, lon: 4.46380 },
  { name: "Apotheek Tolberg", city: "Roosendaal", address: "Tolbergcentrum 1", postcode: "4706 CH", lat: 51.53850, lon: 4.43220 },

  // Gouda
  { name: "Apotheek Gouda Centrum", city: "Gouda", address: "Markt 35", postcode: "2801 JK", lat: 52.01610, lon: 4.70960 },
  { name: "Apotheek Goverwelle", city: "Gouda", address: "Goudse Rijweg 1", postcode: "2807 LL", lat: 52.02710, lon: 4.74430 },

  // Alkmaar
  { name: "Apotheek Alkmaar Centrum", city: "Alkmaar", address: "Fnidsen 36", postcode: "1811 LE", lat: 52.63160, lon: 4.74540 },
  { name: "Apotheek Overdie", city: "Alkmaar", address: "Overdieppad 8", postcode: "1825 RH", lat: 52.63840, lon: 4.76320 },

  // Hoorn
  { name: "Apotheek Hoorn Centrum", city: "Hoorn", address: "Nieuwstraat 45", postcode: "1621 EJ", lat: 52.64200, lon: 5.06180 },

  // Purmerend
  { name: "Apotheek Purmerend", city: "Purmerend", address: "Kaasmarkt 10", postcode: "1441 BZ", lat: 52.50350, lon: 4.95580 },

  // Lelystad
  { name: "Apotheek Lelystad Centrum", city: "Lelystad", address: "Waageplein 1", postcode: "8232 CH", lat: 52.50420, lon: 5.47180 },

  // Harderwijk
  { name: "Apotheek Harderwijk", city: "Harderwijk", address: "Donkerstraat 18", postcode: "3841 CB", lat: 52.34260, lon: 5.61720 },

  // Kampen
  { name: "Apotheek Kampen", city: "Kampen", address: "Oudestraat 80", postcode: "8261 CC", lat: 52.55600, lon: 5.91370 },

  // Goes
  { name: "Apotheek Goes", city: "Goes", address: "Grote Markt 14", postcode: "4461 AK", lat: 51.50450, lon: 3.88840 },

  // Bergen op Zoom
  { name: "Apotheek Bergen op Zoom", city: "Bergen op Zoom", address: "Grote Markt 12", postcode: "4611 NT", lat: 51.49730, lon: 4.28870 },

  // Helmond
  { name: "Apotheek Helmond Centrum", city: "Helmond", address: "Markt 26", postcode: "5701 RK", lat: 51.47710, lon: 5.66290 },
  { name: "Apotheek Brouwhuis", city: "Helmond", address: "Seinbrugweg 2", postcode: "5709 AA", lat: 51.48760, lon: 5.68710 },

  // Den Bosch
  { name: "Apotheek Den Bosch Centrum", city: "'s-Hertogenbosch", address: "Markt 5", postcode: "5211 JX", lat: 51.68850, lon: 5.30440 },
  { name: "Apotheek Rosmalen", city: "'s-Hertogenbosch", address: "Weerschijnlaan 14", postcode: "5246 AA", lat: 51.72620, lon: 5.36440 },
  { name: "Apotheek Empel", city: "'s-Hertogenbosch", address: "Empelse Weg 4", postcode: "5237 JK", lat: 51.71280, lon: 5.33780 },

  // Heerlen
  { name: "Apotheek Heerlen Centrum", city: "Heerlen", address: "Geleenstraat 5", postcode: "6411 AL", lat: 50.88640, lon: 5.97910 },
  { name: "Apotheek Meezenbroek", city: "Heerlen", address: "Voskuilenweg 85", postcode: "6412 SH", lat: 50.88110, lon: 5.99680 },

  // Sittard
  { name: "Apotheek Sittard", city: "Sittard", address: "Markt 14", postcode: "6131 EK", lat: 50.99950, lon: 5.86920 },

  // Roermond
  { name: "Apotheek Roermond", city: "Roermond", address: "Marktstraat 4", postcode: "6041 GH", lat: 51.19330, lon: 5.98850 },

  // Weert
  { name: "Apotheek Weert", city: "Weert", address: "Maaspoort 2", postcode: "6001 BL", lat: 51.25020, lon: 5.71210 },

  // Oss
  { name: "Apotheek Oss Centrum", city: "Oss", address: "Spoorlaan 20", postcode: "5341 GS", lat: 51.76500, lon: 5.51800 },

  // Uden
  { name: "Apotheek Uden", city: "Uden", address: "Hampoort 10", postcode: "5401 GZ", lat: 51.65930, lon: 5.61880 },

  // Veldhoven
  { name: "Apotheek Veldhoven", city: "Veldhoven", address: "De Run 4600", postcode: "5504 DL", lat: 51.41190, lon: 5.39820 },

  // Cuijk
  { name: "Apotheek Cuijk", city: "Cuijk", address: "Grotestraat 55", postcode: "5431 HE", lat: 51.72830, lon: 5.87980 },

  // Sneek
  { name: "Apotheek Sneek", city: "Sneek", address: "Marktstraat 18", postcode: "8601 CV", lat: 53.03530, lon: 5.66390 },

  // Assen
  { name: "Apotheek Assen Centrum", city: "Assen", address: "Kerkstraat 4", postcode: "9401 DL", lat: 52.99260, lon: 6.56320 },
  { name: "Apotheek Marsdijk", city: "Assen", address: "Pelikaanstraat 2", postcode: "9406 AX", lat: 52.98330, lon: 6.58770 },

  // Meppel
  { name: "Apotheek Meppel", city: "Meppel", address: "Hoofdstraat 48", postcode: "7941 AB", lat: 52.69630, lon: 6.19570 },

  // Hoogeveen
  { name: "Apotheek Hoogeveen", city: "Hoogeveen", address: "Hoofdstraat 54", postcode: "7901 JA", lat: 52.72540, lon: 6.47860 },

  // Coevorden
  { name: "Apotheek Coevorden", city: "Coevorden", address: "Markt 12", postcode: "7741 GK", lat: 52.66380, lon: 6.74320 },

  // Veendam
  { name: "Apotheek Veendam", city: "Veendam", address: "Prins Mauritsplein 10", postcode: "9641 AN", lat: 53.10820, lon: 6.87900 },

  // Stadskanaal
  { name: "Apotheek Stadskanaal", city: "Stadskanaal", address: "Hoofdstraat 12", postcode: "9501 GH", lat: 52.98760, lon: 6.94330 },

  // Doetinchem
  { name: "Apotheek Doetinchem", city: "Doetinchem", address: "Hamburgerbroek 1", postcode: "7001 BK", lat: 51.96490, lon: 6.29290 },

  // Winterswijk
  { name: "Apotheek Winterswijk", city: "Winterswijk", address: "Markt 12", postcode: "7101 DA", lat: 51.97420, lon: 6.71680 },

  // Zutphen
  { name: "Apotheek Zutphen", city: "Zutphen", address: "Groenmarkt 25", postcode: "7201 HR", lat: 52.13820, lon: 6.19780 },

  // Zevenaar
  { name: "Apotheek Zevenaar", city: "Zevenaar", address: "Binnenpoort 10", postcode: "6901 CA", lat: 51.92570, lon: 6.07680 },

  // Tiel
  { name: "Apotheek Tiel", city: "Tiel", address: "Grotebrugsesteeg 4", postcode: "4001 KA", lat: 51.88930, lon: 5.43280 },

  // Wageningen
  { name: "Apotheek Wageningen", city: "Wageningen", address: "Stadsbrink 8", postcode: "6702 BP", lat: 51.96560, lon: 5.66540 },

  // Ede
  { name: "Apotheek Ede Centrum", city: "Ede", address: "Grotestraat 32", postcode: "6711 AR", lat: 52.04590, lon: 5.65820 },
  { name: "Apotheek Veldhuizen", city: "Ede", address: "Verzetslaan 50", postcode: "6713 GA", lat: 52.03960, lon: 5.67710 },

  // Veenendaal
  { name: "Apotheek Veenendaal", city: "Veenendaal", address: "Markt 10", postcode: "3901 DN", lat: 52.02730, lon: 5.55580 },

  // Nieuwegein
  { name: "Apotheek Nieuwegein", city: "Nieuwegein", address: "Cityplaza 23", postcode: "3430 AC", lat: 52.02750, lon: 5.09080 },

  // Woerden
  { name: "Apotheek Woerden", city: "Woerden", address: "Rijnstraat 16", postcode: "3441 BM", lat: 52.08620, lon: 4.89220 },

  // Alphen aan den Rijn
  { name: "Apotheek Alphen aan den Rijn", city: "Alphen aan den Rijn", address: "Aarhof 4", postcode: "2402 BJ", lat: 52.12640, lon: 4.66560 },

  // Katwijk
  { name: "Apotheek Katwijk", city: "Katwijk", address: "Voorstraat 68", postcode: "2225 EH", lat: 52.20170, lon: 4.40190 },

  // Noordwijk
  { name: "Apotheek Noordwijk", city: "Noordwijk", address: "Hoofdstraat 44", postcode: "2201 EH", lat: 52.23910, lon: 4.44680 },

  // Spijkenisse
  { name: "Apotheek Spijkenisse", city: "Spijkenisse", address: "Boezembocht 40", postcode: "3201 RB", lat: 51.84610, lon: 4.32180 },

  // Capelle aan den IJssel
  { name: "Apotheek Capelle aan den IJssel", city: "Capelle aan den IJssel", address: "Bermweg 200", postcode: "2904 AB", lat: 51.93010, lon: 4.57350 },

  // Barendrecht
  { name: "Apotheek Barendrecht", city: "Barendrecht", address: "Middenbaan 124", postcode: "2991 CS", lat: 51.85450, lon: 4.53860 },

  // Ridderkerk
  { name: "Apotheek Ridderkerk", city: "Ridderkerk", address: "Slikkerveer 100", postcode: "2988 AX", lat: 51.86590, lon: 4.60680 },

  // Schiedam
  { name: "Apotheek Schiedam", city: "Schiedam", address: "Lange Nieuwstraat 45", postcode: "3111 AA", lat: 51.91920, lon: 4.39780 },

  // Vlaardingen
  { name: "Apotheek Vlaardingen", city: "Vlaardingen", address: "Liesveld 8", postcode: "3131 BM", lat: 51.91210, lon: 4.34260 },

  // Westvoorne / Hellevoetsluis
  { name: "Apotheek Hellevoetsluis", city: "Hellevoetsluis", address: "Struytse Hoeck 10", postcode: "3221 EB", lat: 51.82780, lon: 4.12990 },

  // Papendrecht
  { name: "Apotheek Papendrecht", city: "Papendrecht", address: "Veerplein 8", postcode: "3351 AA", lat: 51.82650, lon: 4.69530 },

  // Sliedrecht
  { name: "Apotheek Sliedrecht", city: "Sliedrecht", address: "Kerkbuurt 10", postcode: "3361 CC", lat: 51.83320, lon: 4.77110 },

  // Harlingen
  { name: "Apotheek Harlingen", city: "Harlingen", address: "Voorstraat 28", postcode: "8861 BJ", lat: 53.17370, lon: 5.42460 },

  // Franeker
  { name: "Apotheek Franeker", city: "Franeker", address: "Dijkstraat 18", postcode: "8801 KS", lat: 53.18830, lon: 5.54610 },

  // Drachten
  { name: "Apotheek Drachten", city: "Drachten", address: "Zuidkade 22", postcode: "9203 DM", lat: 53.10940, lon: 6.09840 },

  // Heerenveen
  { name: "Apotheek Heerenveen", city: "Heerenveen", address: "Schans 8", postcode: "8441 EB", lat: 52.95980, lon: 5.92360 },

  // Gorinchem
  { name: "Apotheek Gorinchem", city: "Gorinchem", address: "Groenmarkt 8", postcode: "4201 ES", lat: 51.83870, lon: 4.97240 },

  // Vianen
  { name: "Apotheek Vianen", city: "Vianen", address: "Voorstraat 64", postcode: "4132 AN", lat: 51.99250, lon: 5.09390 },

  // Waalwijk
  { name: "Apotheek Waalwijk", city: "Waalwijk", address: "Stationsstraat 26", postcode: "5141 HH", lat: 51.68380, lon: 5.06640 },

  // Loon op Zand
  { name: "Apotheek Kaatsheuvel", city: "Kaatsheuvel", address: "Markt 4", postcode: "5171 GC", lat: 51.65590, lon: 5.04490 },

  // Oosterhout
  { name: "Apotheek Oosterhout", city: "Oosterhout", address: "Arendshof 8", postcode: "4901 GM", lat: 51.63630, lon: 4.85480 },
];
