// =============================================================
// media.js: THE VIDEO, PICTURES AND MAPS FOR EACH EPISODE
//
// Each episode number can have:
//   video:    a YouTube link (copy it from the browser's address bar)
//   pictures: a list of pictures and maps. For each one:
//     file:    where the picture is, e.g. "media/ep02/punt-relief.jpg"
//     type:    "photo" (a real photo or artifact)
//              "map"   (shown under Maps instead of Pictures)
//              "ai"    (AI-generated: the page labels it automatically)
//     caption: what the picture shows, in English and Somali
//     credit:  where it came from (your name, a book and page, a website...)
//     link:    (optional) the web page the picture came from; the credit links to it
//
// Episodes that are not listed here simply show "video coming soon".
// =============================================================

const media = {

  1: {
    video: "https://www.youtube.com/watch?v=01kuNUpZWoA",
    pictures: [
      {
        file: "media/ep01/meroe-pyramids-1821.jpg",
        type: "photo",
        caption: {
          en: "The pyramids of Meroe, one of the capitals of the Kingdom of Kush, as drawn by Frédéric Cailliaud in 1821",
          so: "Ahraamta Meroe, mid ka mid ah caasimadihii Boqortooyadii Kuush, sidii uu Frédéric Cailliaud u sawiray 1821"
        },
        credit: { en: "Frédéric Cailliaud, 1826 · Wikimedia Commons (public domain)", so: "Frédéric Cailliaud, 1826 · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File%3ANubian_pyramids_of_Meroe_in_1821.jpg"
      },
      {
        file: "media/ep01/hadendoa-woman-1935.jpg",
        type: "photo",
        caption: {
          en: "A Hadendoa woman of the Beja people, the \"Northern Cushites\" who stayed in the old land of Kush (photograph, 1935)",
          so: "Haweeney Hadendoa ah oo ka mid ah qolada Beja, \"Kushitikada Waqooyi\" ee ku haray dhulkii hore ee Kuush (sawir, 1935)"
        },
        credit: { en: "Unknown photographer, 1935 · Wikimedia Commons (public domain)", so: "Sawir-qaade aan la aqoon, 1935 · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File%3AHadendoa_woman.jpg"
      },
      {
        file: "media/ep01/green-horn-of-africa-scene.mp4",
        type: "ai",
        caption: {
          en: "How the Horn of Africa may have looked when its rivers and lakes never ran dry: water, reeds, fish and herders' huts",
          so: "Sida uu u ekaan karay Geeska Afrika markii webiyadiisa iyo harooyinkiisu aysan engegin: biyo, cawsduur, kalluun iyo aqallada xoolo-dhaqatada"
        },
        credit: { en: "Video made for the series", so: "Muuqaal loo sameeyay taxanaha" }
      },
      {
        file: "media/ep01/giraffe-rock-engraving-libya.jpg",
        type: "photo",
        caption: {
          en: "A rock engraving of a giraffe in Wadi In Habeter, Libya, from the time when the Sahara was green pasture",
          so: "Sawir geri ah oo dhagax lagu xardhay, Waadi In Habeter, Liibiya, waqtigii Saxaraha weynaa uu ahaa daaq cagaaran"
        },
        credit: { en: "Leo Frobenius · Wikimedia Commons (CC BY-SA 4.0)", so: "Leo Frobenius · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File%3AFelsbild_einer_Giraffe_in_Libyen_%28Wadi_In_Habeter%2C_Messak%29.tif"
      },
      {
        file: "media/ep01/narmer-palette.jpg",
        type: "photo",
        caption: {
          en: "The Narmer Palette, from the time the first dynasty of the Pharaohs took power in Egypt, about 3,100 years before the Prophet Jesus",
          so: "Looxa Narmer, waqtigii qoyskii ugu horreeyay ee Faraacinada uu la wareegay maamulka Masar, qiyaastii 3,100 sano ka hor Nabi Ciise CS"
        },
        credit: { en: "Heagy1 · Wikimedia Commons (CC BY-SA 4.0)", so: "Heagy1 · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File%3ANarmer_Palette_%28verso%29.jpg"
      },
      {
        file: "media/ep01/proto-cuneiform-tablet.jpg",
        type: "photo",
        caption: {
          en: "An early clay tablet from Mesopotamia with pictures pressed into it, the beginning of the writing later known as cuneiform",
          so: "Loox dhoobo ah oo hore oo ka yimid Mesopotamia, sawirro lagu xardhay, bilowgii qoraalka markii danbe loo aqoonsaday \"Mismaariyadda\""
        },
        credit: { en: "Daderot; derivative by Zunkir · Wikimedia Commons (CC BY-SA 4.0)", so: "Daderot; waxaa beddelay Zunkir · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File%3AProto_cuneiform_tablet_OIM_A02516.jpg"
      },
      {
        file: "media/ep01/laas-geel-rock-paintings.jpg",
        type: "photo",
        caption: {
          en: "Rock paintings of cattle at Laas Geel, near Hargeisa, left by ancient herders in the Somali land",
          so: "Sawirrada lo'da ee gebiga Laas Geel, oo u dhow Hargeysa, ay ka tageen xoolo-dhaqatadii hore ee dhulka Soomaalida"
        },
        credit: { en: "Theodor Hoffsten · Wikimedia Commons (CC BY-SA 3.0)", so: "Theodor Hoffsten · Wikimedia Commons (CC BY-SA 3.0)" },
        link: "https://commons.wikimedia.org/wiki/File%3ALaas_Geel_rock_paintings.JPG"
      },
      {
        file: "media/ep01/djibouti-somali-dance-1910.jpg",
        type: "photo",
        caption: {
          en: "A Somali dance in Djibouti around 1910: the dances of the people of Ham are built on rhythm, clapping and chanting (jaan, sacab and jiib)",
          so: "Ciyaar Soomaaliyeed oo Jabuuti ka dhacday qiyaastii 1910: ciyaaraha reer Xaam waxay ku dhisan yihiin jaan, sacab iyo jiib"
        },
        credit: { en: "J.-G. Mody, photographer, 1910 · Wikimedia Commons (public domain)", so: "J.-G. Mody, sawir-qaade, 1910 · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File%3ADjibouti_Somali_dance_1910s.jpg"
      },
      {
        file: "media/ep01/Representation-of-the-supercontinent-of-Pangea-with-outlines-of-the-present-continents.webp",
        type: "map",
        caption: {
          en: "The supercontinent Pangaea, with the outlines of today's continents",
          so: "Qaaradda weyn ee Pangaea, iyadoo lagu muujiyay xuduudaha qaaradaha maanta"
        },
        credit: { en: "Image source being verified", so: "Ilaha sawirka waa la xaqiijinayaa" }
      },
      {
        file: "media/ep01/130.jpeg",
        type: "map",
        caption: {
          en: "The spread of the descendants of Noah's sons: Japheth, Ham and Shem",
          so: "Faafitaankii faraca wiilashii Nabi Nuux: Yaafith, Xaam iyo Saam"
        },
        credit: { en: "Image source being verified", so: "Ilaha sawirka waa la xaqiijinayaa" }
      },
      {
        file: "media/ep01/HESxLfGWYAAENAW.jpg",
        type: "map",
        caption: {
          en: "The Table of Nations (Genesis 10): the lands of the descendants of Japheth, Ham and Shem",
          so: "Liiska Ummadaha (Bilowgii 10): dhulalka faraca Yaafith, Xaam iyo Saam"
        },
        credit: { en: "Image source being verified", so: "Ilaha sawirka waa la xaqiijinayaa" }
      },
      {
        file: "media/ep01/cushitic-homeland-maps.jpg",
        type: "map",
        caption: {
          en: "Map 1: the homeland of the Cushitic peoples, 5000–4000 BCE. Map 2: how it had spread by about 3000 BCE, when some ancestors of today's peoples of the Horn reached the northern coasts.",
          so: "Khariidada koowaad waxay muujinaysaa degaankii Kowshiina inta u dhaxaysay 5000-4000 NCKH, khariidada labaadna waxay muujinaysaa sida deggaankaas u fiday waqti ku aadan 3000 NCKH. Waxaa xeebaha waqooyi soo gaaray qaar ka mid ah ab-awalada dadka maanta ku nool Geeska Afrika."
        },
        credit: {
          en: "Maps from Soomaaliya iyo Taariikhdeedii Hore (Cabdulqaadir Salaad Dhoorre), p. 18",
          so: "Khariidado laga soo qaaday Soomaaliya iyo Taariikhdeedii Hore (Cabdulqaadir Salaad Dhoorre), b. 18"
        }
      }
    ]
  },

  // Pictures below come from Wikimedia Commons (free licences); each credit links to its source page.
  2: {
    video: "https://www.youtube.com/watch?v=ZkUyqWDqtPY",
    pictures: [
      {"file": "media/ep02/punt-incense-trees-relief.webp", "type": "photo", "caption": {"en": "Relief at Hatshepsut's temple, Deir el-Bahari: incense trees from Punt being carried", "so": "Sawir dhagax lagu qoray oo ku yaal macbadka Hatshepsut ee Daarul Baxaari: geedo foox ah oo laga keenay Boont oo la qaadayo"}, "credit": {"en": "Ismoon · CC BY-SA 4.0 · Wikimedia Commons", "so": "Ismoon · CC BY-SA 4.0 · Wikimedia Commons"}, "link": "https://commons.wikimedia.org/wiki/File:Incense_trees_transport._Punt_relief._Mortuary_Temple_of_Hatshepsut,_Deir_el-Bahari.jpg"},
      {"file": "media/ep02/punt-village-relief.webp", "type": "photo", "caption": {"en": "Relief at Deir el-Bahari showing the Egyptian expedition in Punt: houses of a Punt village", "so": "Sawir dhagax lagu qoray oo ku yaal Daarul Baxaari, muujinaya safarkii Masaarida ee Boont: guryaha tuulo reer Boont ah"}, "credit": {"en": "Neithsabes · CC BY-SA 3.0 · Wikimedia Commons", "so": "Neithsabes · CC BY-SA 3.0 · Wikimedia Commons"}, "link": "https://commons.wikimedia.org/wiki/File:Deir_el_Bahari_080511.jpg"},
      {"file": "media/ep02/periplus-map-schoff-1912.webp", "type": "map", "caption": {"en": "Map made in 1912 by W. H. Schoff to illustrate the Periplus of the Erythraean Sea", "so": "Khariidad uu W. H. Schoff sameeyay 1912 si uu u sharxo buugga Periplus of the Erythraean Sea"}, "credit": {"en": "Wilfred H. Schoff · Public domain · Wikimedia Commons", "so": "Wilfred H. Schoff · Hanti guud (public domain) · Wikimedia Commons"}, "link": "https://commons.wikimedia.org/wiki/File:Periplus_Maris_Erythraei_World_Map_b29353051_0335.jpg"}
    ]
  },

  3: {
    video: "https://www.youtube.com/watch?v=R-INYmAg9Kc",
    pictures: [
      {"file": "media/ep03/aw-barkhadle-enclosure.webp", "type": "photo", "caption": {"en": "The sacred enclosure at Aw-Barkhadle", "so": "Xayndaabka barakeysan ee Aw-Barkhadle"}, "credit": {"en": "Tinasimonrowe · CC BY-SA 4.0 · Wikimedia Commons", "so": "Tinasimonrowe · CC BY-SA 4.0 · Wikimedia Commons"}, "link": "https://commons.wikimedia.org/wiki/File:Fig._8._The_Sacred_enclosure_at_Aw-Barkhadle.jpg"}
    ]
  },

  4: {
    video: "https://www.youtube.com/watch?v=UJhiu5jlFd8",
    pictures: [
      {
        file: "media/ep04/adulis-throne-drawing.jpg",
        type: "photo",
        caption: {
          en: "A reconstruction of the stone throne of Adulis with its inscribed stele, the \"Monumentum Adulitanum\" that Cosmas copied around 520 CE",
          so: "Dib-u-dhiska kursigii dhagaxa ahaa ee Adulis iyo tiirka qoraalka leh, \"Monumentum Adulitanum\", kii Cosmas koobiyeeyay qiyaastii 520 NCKD"
        },
        credit: { en: "Throne of Adulis reconstruction © HYohannes · Wikimedia Commons (CC BY-SA 4.0)", so: "Dib-u-dhiska kursiga Adulis © HYohannes · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Throne_Of_Adulis.png"
      },
      {
        file: "media/ep04/cosmas-world-map.jpg",
        type: "map",
        caption: {
          en: "The world as Cosmas pictured it in his Christian Topography: the known lands surrounded by the ocean, with the four winds at the sides",
          so: "Adduunka sida uu Cosmas ugu sawiray buuggiisa Christian Topography: dhulka la yaqaan oo badweyntu ku wareegsan tahay, iyo afarta dabaylood oo dhinacyada ah"
        },
        credit: { en: "Christian Topography, 9th-century manuscript, Vatican Library (Vat. gr. 699, fol. 40v) · public domain", so: "Christian Topography, qoraal-gacmeed qarnigii 9aad, Maktabadda Vatican (Vat. gr. 699, fol. 40v) · hanti guud" },
        link: "https://commons.wikimedia.org/wiki/File:Kosmas_Indikopleustes,_Map.jpg"
      },
      {
        file: "media/ep04/cosmas-world-mountain.jpg",
        type: "map",
        caption: {
          en: "Another of Cosmas's drawings: the world as a great mountain, with the sun rising and setting behind it",
          so: "Sawir kale oo Cosmas: adduunka oo ah buur weyn, qorraxduna gadaasheeda ka soo baxayso kana dhacayso"
        },
        credit: { en: "Christian Topography, manuscript illustration · Wikimedia Commons (public domain)", so: "Christian Topography, sawir qoraal-gacmeed · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Cosmas_Indicopleustes_-_Topographia_Christiana_1.jpg"
      },
      {
        file: "media/ep04/ptolemy-engraving.jpg",
        type: "photo",
        caption: {
          en: "Claudius Ptolemy of Alexandria, the geographer who around 150 CE called the Somali coast Azania and the interior Barbaria (an imagined portrait made about 1,400 years after his time)",
          so: "Claudius Ptolemaeus (Batlaymuus) ee Iskandariya, juquraafiyihii qiyaastii 150 NCKD xeebaha Soomaaliya ugu yeeray Azania, gudahana Barbaria (sawir mala-awaal ah oo la sameeyay 1,400 sano kaddib waqtigiisii)"
        },
        credit: { en: "Theodor de Bry, 1596 · Wikimedia Commons (public domain)", so: "Theodor de Bry, 1596 · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Ptolemy_16century.jpg"
      },
      {
        file: "media/ep04/ras-hafun-from-space.jpg",
        type: "photo",
        caption: {
          en: "The Hafun peninsula (Xaafuun) seen from space: the ancient port of Opone stood here, at the eastern tip of Africa",
          so: "Jasiirad-u-ekaha Xaafuun oo hawada sare laga sawiray: halkan ayay ku tiil dekeddii hore ee Opone, cirifka bari ee Afrika"
        },
        credit: { en: "NASA, September 1995 · Wikimedia Commons (public domain)", so: "NASA, Sebtembar 1995 · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Hafun_from_space.jpg"
      },
      {
        file: "media/ep04/hafun-harbour-plan.jpg",
        type: "map",
        caption: {
          en: "Plan of Hafun harbour showing the Main Site and Trench I, from Neville Chittick's excavation",
          so: "Khariidadda dekedda Xaafuun oo muujinaysa Goobta Weyn (Main Site) iyo Godka I, ee qodistii Neville Chittick"
        },
        credit: { en: "N. Chittick, \"An archaeological reconnaissance in the Horn: the British-Somali Expedition, 1975\", Azania 11 (1976), Fig. 2", so: "N. Chittick, \"An archaeological reconnaissance in the Horn: the British-Somali Expedition, 1975\", Azania 11 (1976), Sawirka 2" }
      },
      {
        file: "media/ep04/hafun-excavation-trenches.jpg",
        type: "photo",
        caption: {
          en: "The ruins of the ancient city of Opone at Xaafuun, photographed by Neville Chittick",
          so: "Burburka magaaladii qadiimka ahayd ee Opone, Xaafuun, sawirkii Neville Chittick"
        },
        credit: { en: "Neville Chittick, 1976 · Wikimedia Commons (CC BY 4.0)", so: "Neville Chittick, 1976 · Wikimedia Commons (CC BY 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:The_ruins_of_the_ancient_city_of_Opone_at_Hafun,_Northeastern_Somalia.png"
      },
      {
        file: "media/ep04/hafun-boats-headland.jpg",
        type: "photo",
        caption: {
          en: "The Xaafuun peninsula seen from Hordiyo across the lagoon; the arrow marks the approximate position of the early port",
          so: "Jasiirad-u-ekaha Xaafuun oo laga arko Hordiyo, harada ka shisheysa; falaartu waxay tilmaamaysaa meesha qiyaas ahaan ay dekeddii hore ku tiil"
        },
        credit: { en: "N. Chittick, \"Early ports in the Horn of Africa\", International Journal of Nautical Archaeology 8:4 (1979), Fig. 4", so: "N. Chittick, \"Early ports in the Horn of Africa\", International Journal of Nautical Archaeology 8:4 (1979), Sawirka 4" }
      },
      {
        file: "media/ep04/hafun-coast.jpg",
        type: "photo",
        caption: {
          en: "The harbour of Xaafuun seen from the settlement site believed to be Opone",
          so: "Dekedda Xaafuun oo laga arko goobta deegaanka loo maleeyo in ay tahay Opone"
        },
        credit: { en: "N. Chittick, \"Early ports in the Horn of Africa\", International Journal of Nautical Archaeology 8:4 (1979), Fig. 5", so: "N. Chittick, \"Early ports in the Horn of Africa\", International Journal of Nautical Archaeology 8:4 (1979), Sawirka 5" }
      },
      {
        file: "media/ep04/hafun-town-today.jpg",
        type: "photo",
        caption: {
          en: "Xaafuun today; the large ruin is the Italian salt works of the 1930s, not an ancient building",
          so: "Xaafuun maanta; burburka weyn waa warshaddii cusbada ee Talyaaniga ee 1930-meeyadii, ma aha dhismo qadiim ah"
        },
        credit: { en: "Ahmed Nune · Wikimedia Commons (CC BY-SA 3.0)", so: "Ahmed Nune · Wikimedia Commons (CC BY-SA 3.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Hafun1.jpg"
      },
      {
        file: "media/ep04/hafun-salt-works-pier.jpg",
        type: "photo",
        caption: {
          en: "The ruined pier of the 1930s Italian salt works at Xaafuun",
          so: "Burburka buundadii warshaddii cusbada ee Talyaaniga (1930-meeyadii), Xaafuun"
        },
        credit: { en: "Ahmed Nune · Wikimedia Commons (CC BY-SA 3.0)", so: "Ahmed Nune · Wikimedia Commons (CC BY-SA 3.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Hafun2.jpg"
      },
      {
        file: "media/ep04/sabaean-letters-on-stone.jpg",
        type: "photo",
        caption: {
          en: "Sabaean writing at Shalcaw in Sanaag, recorded by Dr. Sada Mire: a trace of contact across the sea",
          so: "Qoraal Saba'i ah oo ku yaal Shalcaw, Sanaag, ay diiwaangelisay Dr. Sada Mire: raad muujinaya xiriirkii badda laga gudbay"
        },
        credit: { en: "Sada Mire · Wikimedia Commons (public domain)", so: "Sada Mire · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Shalaw_Sabaean_writingn_Sanaag,_Somaliland.png"
      },
      {
        file: "media/ep04/rock-inscription-dhagax-guure.jpg",
        type: "photo",
        caption: {
          en: "Sabaean and Himyarite writings at Dhagax Kurreh, recorded by Dr. Sada Mire",
          so: "Qoraallo Saba'i iyo Ximyari ah oo ku yaal Dhagax Kurreh, ay diiwaangelisay Dr. Sada Mire"
        },
        credit: { en: "Sada Mire, Divine Fertility (Routledge, 2020), p. 192, Fig. 5.1", so: "Sada Mire, Divine Fertility (Routledge, 2020), b. 192, Sawirka 5.1" }
      },
      {
        file: "media/ep04/aden-harbour-dhow.jpg",
        type: "photo",
        caption: {
          en: "Crew on a large dhow at Ma'alla in Aden, the port where the Persian fleet landed to help Sayf ibn Dhi Yazan",
          so: "Shaqaale saaran doon weyn oo ku sugan Macalla, Cadan, dekeddii ay ku xirteen maraakiibtii Faaris ee u gurmanaysay Sayf bin Thii Yazan"
        },
        credit: { en: "Australian National Maritime Museum · Wikimedia Commons (no known copyright restrictions)", so: "Australian National Maritime Museum · Wikimedia Commons (xuquuq la yaqaan ma leh)" }
      },
      {
        file: "media/ep04/marib-ancient-dam-sluice.jpg",
        type: "photo",
        caption: {
          en: "The remains of the ancient great dam of Ma'rib, the capital of the kingdom of Saba, whose bursting is told in the Qur'an",
          so: "Haraadiga biya-xireenkii weynaa ee qadiimka ahaa ee Ma'rib, caasimaddii boqortooyada Saba, kii jabkiisa Qur'aanku ka sheekeeyay"
        },
        credit: { en: "H. Grobe, 1988 · Wikimedia Commons (CC BY-SA 3.0)", so: "H. Grobe, 1988 · Wikimedia Commons (CC BY-SA 3.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Jemen1988-022_hg.jpg"
      },
      {
        file: "media/ep04/marib-dam-modern.jpg",
        type: "photo",
        caption: {
          en: "The modern dam at Ma'rib in Yemen, built near the site of the ancient one",
          so: "Biya-xireenka casriga ah ee Ma'rib ee dalka Yaman, oo laga dhisay meel u dhow kii hore"
        },
        credit: { en: "Bernard Gagnon · Wikimedia Commons (CC BY-SA 3.0)", so: "Bernard Gagnon · Wikimedia Commons (CC BY-SA 3.0)" }
      },
      {
        file: "media/ep04/narseh-investiture-relief.jpg",
        type: "photo",
        caption: {
          en: "Rock relief at Naqsh-e Rostam in Iran showing the Sasanian king Narseh (r. 293–302 CE), said to have had relations with \"Zand Afrik Shah\"",
          so: "Sawir dhagax lagu qoray oo ku yaal Naqsh-e Rostam ee Iiraan, muujinaya boqorkii Saasaaniyiinta Narseh (293–302 NCKD), kii la sheego in uu xiriir la lahaa \"Zand Afrik Shah\""
        },
        credit: { en: "Pentocelo · Wikimedia Commons (CC BY-SA 3.0)", so: "Pentocelo · Wikimedia Commons (CC BY-SA 3.0)" }
      },
      {
        file: "media/ep04/column-of-constantine.jpg",
        type: "photo",
        caption: {
          en: "The Column of Constantine in Istanbul, raised when Constantine founded his new capital, Constantinople, in 330 CE",
          so: "Tiirka Qustantiin ee Istanbuul, oo la taagay markii Qustantiin aasaasay caasimaddiisii cusbayd ee Qusdandiiniya, 330 NCKD"
        },
        credit: { en: "SALT Research (SALTOnline) · Wikimedia Commons (no known copyright restrictions)", so: "SALT Research (SALTOnline) · Wikimedia Commons (xuquuq la yaqaan ma leh)" }
      },
      {
        file: "media/ep04/najran-al-ukhdud-wall.jpg",
        type: "photo",
        caption: {
          en: "An ancient stone wall at al-Ukhdud, Najran, the site linked with the People of the Trench (Ashab al-Ukhdud)",
          so: "Darbi dhagax ah oo qadiim ah oo ku yaal al-Ukhdud, Najraan, goobta lala xiriiriyo أصحاب الأخدود"
        },
        credit: { en: "Richard Mortel · Wikimedia Commons (CC BY 2.0)", so: "Richard Mortel · Wikimedia Commons (CC BY 2.0)" }
      }
    ]
  },
  5: {
    video: "https://www.youtube.com/watch?v=-URyfgak2CM",
    pictures: [
      {
        file: "media/ep05/jabal-nuur-xiraa.jpg",
        type: "photo",
        caption: {
          en: "Jabal al-Nour and the cave of Hira, where the first revelation came in 610 CE",
          so: "Jabal al-Nuur iyo godka Xiraa, halkii waxyigii ugu horreeyay ku soo degay 610 M."
        },
        credit: { en: "Sadath i · Wikimedia Commons (CC BY-SA 4.0)", so: "Sadath i · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Jabal_al-Nour_And_cave_Hira.jpg"
      },
      {
        file: "media/ep05/makka-1880.jpg",
        type: "photo",
        caption: {
          en: "Mecca around 1880, one of the earliest photographs of the city (Muhammad Sadiq Bey)",
          so: "Makka qiyaastii 1880, mid ka mid ah sawirradii ugu horreeyay ee magaalada (Muxammad Saadiq Bey)"
        },
        credit: { en: "Original Photograph by Muhammad Sadiq Bey; uploaded original media file by Khalili Collections · Wikimedia Commons (CC BY-SA 3.0)", so: "Original Photograph by Muhammad Sadiq Bey; uploaded original media file by Khalili Collections · Wikimedia Commons (CC BY-SA 3.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Edited_Khalili_Collection_Hajj_and_Arts_of_Pilgrimage_arc.pp_0211.02-Photo_of_Mecca_by_Muhammad_Sadiq_Bey_ca.1880-ccbysa3.0.png"
      },
      {
        file: "media/ep05/khariidad-hijrada-xabasha.jpg",
        type: "map",
        caption: {
          en: "Map of the Hijaz and the routes of the migrations to Abyssinia and to Medina",
          so: "Khariidadda Xijaas iyo waddooyinka hijrada Xabasha iyo Madiina"
        },
        credit: { en: "Original: ExploreTheMed Derivative: باسم · Wikimedia Commons (CC BY-SA 3.0)", so: "Original: ExploreTheMed Derivative: باسم · Wikimedia Commons (CC BY-SA 3.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Hejaz622-ar.png"
      },
      {
        file: "media/ep05/najaashi-iyo-qureysh-rashiid.jpg",
        type: "photo",
        caption: {
          en: "The Najashi refuses the envoys of Quraysh: a 14th-century painting from Rashid al-Din's Jami' al-Tawarikh (the Prophet is not shown)",
          so: "Najaashigu wuxuu diiday ergadii Qureysh: sawir-gacmeed qarnigii 14aad ah oo ka mid ah Jaamic al-Tawaariikh ee Rashiid al-Diin (Nabiga kuma jiro)"
        },
        credit: { en: "Rashid-al-Din Hamadani · Wikimedia Commons (public domain)", so: "Rashid-al-Din Hamadani · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Hijra_Abyssinia_%28Rashid_ad-Din%29.jpg"
      },
      {
        file: "media/ep05/najaashi-iyo-qureysh-edinburgh.jpg",
        type: "photo",
        caption: {
          en: "The same scene in the Edinburgh copy of Jami' al-Tawarikh",
          so: "Isla muuqaalka, nuqulka Edinburgh ee Jaamic al-Tawaariikh"
        },
        credit: { en: "François-Etienne · Wikimedia Commons (CC BY 4.0)", so: "François-Etienne · Wikimedia Commons (CC BY 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Migration_en_Abyssinie.jpg"
      },
      {
        file: "media/ep05/masjidka-negash.jpg",
        type: "photo",
        caption: {
          en: "The Negash mosque in Tigray, where the tomb of the Najashi is said to be",
          so: "Masjidka Negash ee Tigray, halka loo nisbeeyo qabriga Najaashiga"
        },
        credit: { en: "Evan Williams · Wikimedia Commons (CC BY-SA 4.0)", so: "Evan Williams · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:NegashMosque.jpg"
      },
      {
        file: "media/ep05/aksum-tiirarka.jpg",
        type: "photo",
        caption: {
          en: "The great stelae of Aksum, capital of the kingdom of the Najashi",
          so: "Tiirarka waaweyn ee Aksum, caasimaddii boqortooyada Najaashiga"
        },
        credit: { en: "Jnyssen · Wikimedia Commons (CC BY-SA 4.0)", so: "Jnyssen · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Aksum_main_stelae.jpg"
      },
      {
        file: "media/ep05/hiraqle-lacag.jpg",
        type: "photo",
        caption: {
          en: "Gold coin of Heraclius, emperor of Eastern Rome (610–641)",
          so: "Lacag dahab ah oo uu suubiyay Hiraqle, imbaraadoorkii Roomaanka-Bari (610–641)"
        },
        credit: { en: "Unknown author · Wikimedia Commons (CC0)", so: "Sawir-qaade/qoraa aan la aqoon · Wikimedia Commons (CC0)" },
        link: "https://commons.wikimedia.org/wiki/File:Solidus_of_Heraclius_and_Heraclius_Constantine_MET_sf04-2-821s1.jpg"
      },
      {
        file: "media/ep05/kisra-khosrow2-lacag.jpg",
        type: "photo",
        caption: {
          en: "Coin of the Persian king Khosrow II, minted in 613, the year before Persia took Jerusalem",
          so: "Lacagta boqorkii Faaris Kisra (Khusraw II), la suubiyay 613, sannad ka hor intii Faaris qabsan Qudus"
        },
        credit: { en: "Classical Numismatic Group · Wikimedia Commons (CC BY-SA 3.0)", so: "Classical Numismatic Group · Wikimedia Commons (CC BY-SA 3.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Coin_of_Khosrow_II_facing%2C_613_mint.jpg"
      },
      {
        file: "media/ep05/dagaalka-rooma-faaris-611-624.jpg",
        type: "map",
        caption: {
          en: "The wars between Rome and Persia, 611–624: the Persian advance",
          so: "Dagaalladii Rooma iyo Faaris, 611–624: horumarkii Faaris"
        },
        credit: { en: "Mohammad Adil (talk · contribs) · Wikimedia Commons (CC BY 3.0)", so: "Mohammad Adil (talk · contribs) · Wikimedia Commons (CC BY 3.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Byzantine-persian_campaigns_611-624-mohammad_adil_rais-pt.svg"
      },
      {
        file: "media/ep05/dagaalka-rooma-faaris-624-628.jpg",
        type: "map",
        caption: {
          en: "Heraclius's victories over Persia, 624–628",
          so: "Guulihii Hiraqle ee Faaris, 624–628"
        },
        credit: { en: "Mohammad Adil (talk · contribs) · Wikimedia Commons (CC BY 3.0)", so: "Mohammad Adil (talk · contribs) · Wikimedia Commons (CC BY 3.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Byzantine-persian_campaigns_624-628-mohammad_adil_rais-pt.svg"
      },
      {
        file: "media/ep05/tang-taizong.jpg",
        type: "photo",
        caption: {
          en: "Emperor Taizong of the Tang dynasty, which took power in China in 618",
          so: "Imbaraadoor Taizong ee boqortooyadii Tang, oo xukunka Shiinaha la wareegtay 618"
        },
        credit: { en: "Unknown artist · Wikimedia Commons (public domain)", so: "Sawir-qaade/qoraa aan la aqoon · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Tang_Taizong_%28cropped%29.jpg"
      },
      {
        file: "media/ep05/bab-al-mandab-nasa.jpg",
        type: "photo",
        caption: {
          en: "The strait of Bab al-Mandab between Africa and Arabia, seen from space",
          so: "Marin-cidhiidhiga Baab al-Mandab ee u dhexeeya Afrika iyo Carabta, oo hawada sare laga sawiray"
        },
        credit: { en: "NASA/METI/AIST/Japan Space Systems, and U.S./Japan ASTER Science Team · Wikimedia Commons (public domain)", so: "NASA/METI/AIST/Japan Space Systems, and U.S./Japan ASTER Science Team · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Bab-el-Mandeb_Strait%2C_Africa-Arabia_%28ASTER%29.jpg"
      },
      {
        file: "media/ep05/bab-al-mandab-badda-cas.jpg",
        type: "photo",
        caption: {
          en: "The Red Sea and Bab al-Mandab, seen by satellite",
          so: "Badda Cas iyo Baab al-Mandab, sawir dayax-gacmeed"
        },
        credit: { en: "NASA · Wikimedia Commons (public domain)", so: "NASA · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Bab-el-Mandeb_And_Red_Sea_NASA_photo.webp"
      },
      {
        file: "media/ep05/doonni-zaruuq-badda-cas.jpg",
        type: "photo",
        caption: {
          en: "A Yemeni zarug, a traditional boat of the Red Sea",
          so: "Doonni Yamani ah (zaruuq), doonyaha dhaqameed ee Badda Cas"
        },
        credit: { en: "Грищук ЮН · Wikimedia Commons (CC BY-SA 3.0)", so: "Грищук ЮН · Wikimedia Commons (CC BY-SA 3.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Yemenise_Zarug.JPG"
      },
      {
        file: "media/ep05/doonni-badda-cas-1832.jpg",
        type: "photo",
        caption: {
          en: "Boats on the Red Sea, an engraving from 1832",
          so: "Doonyo Badda Cas ku jira, sawir-xardh 1832"
        },
        credit: { en: "Edward Goodall · Wikimedia Commons (CC0)", so: "Edward Goodall · Wikimedia Commons (CC0)" },
        link: "https://commons.wikimedia.org/wiki/File:1832-40-El_Wuish%2C_Red_Sea.png"
      },
      {
        file: "media/ep05/cosmas-khariidad.jpg",
        type: "map",
        caption: {
          en: "The map of the world by Cosmas, who wrote that Himyar and Barbaria are two days apart by sea",
          so: "Khariidadda dunida ee Cosmas, kii qoray in Ximyar iyo Barbariya ay laba casho bad isu jiraan"
        },
        credit: { en: "Cosmas Indicopleustes · Wikimedia Commons (public domain)", so: "Cosmas Indicopleustes · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Kosmas_Indikopleustes%2C_Map.jpg"
      },
      {
        file: "media/ep05/cosmas-qoraal-gacmeed.jpg",
        type: "photo",
        caption: {
          en: "An 11th-century manuscript of Cosmas's Christian Topography (Florence)",
          so: "Qoraal-gacmeed qarnigii 11aad ah oo ka mid ah Christian Topography ee Cosmas (Firenze)"
        },
        credit: { en: "Sailko · Wikimedia Commons (CC BY 3.0)", so: "Sailko · Wikimedia Commons (CC BY 3.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Costantinopoli%2C_cosma_indicopleuste%2C_topographia_christiana%2C_XI_sec%2C_pluteo_9.28%2C_01.JPG"
      },
      {
        file: "media/ep05/saylac-masjid.jpg",
        type: "photo",
        caption: {
          en: "An old mosque in Zeila",
          so: "Masjid qadiim ah oo ku yaal Saylac"
        },
        credit: { en: "Walter Callens · Wikimedia Commons (CC BY 2.0)", so: "Walter Callens · Wikimedia Commons (CC BY 2.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Zeila_Mosque.jpg"
      },
      {
        file: "media/ep05/saylac-qiblatayn.jpg",
        type: "photo",
        caption: {
          en: "The Mosque of the Two Qiblas (Masjid al-Qiblatayn) in Zeila",
          so: "Masjidka Labada Qiblo (Masjid al-Qiblatayn) ee Saylac"
        },
        credit: { en: "Nabataea.net · Wikimedia Commons (CC BY 3.0)", so: "Nabataea.net · Wikimedia Commons (CC BY 3.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Qiblatayn_Zeila.jpg"
      },
      {
        file: "media/ep05/saylac-1885.jpg",
        type: "photo",
        caption: {
          en: "The waterfront of Zeila in 1885, drawn by Philipp Paulitschke",
          so: "Xeebta Saylac 1885, sidii uu u sawiray Philipp Paulitschke"
        },
        credit: { en: "Philipp Paulitschke · Wikimedia Commons (CC BY-SA 4.0)", so: "Philipp Paulitschke · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Zeila_Waterfront.png"
      },
      {
        file: "media/ep05/saylac-burbur.jpg",
        type: "photo",
        caption: {
          en: "Ruins in Zeila",
          so: "Burburka Saylac"
        },
        credit: { en: "Abdourazak Badar · Wikimedia Commons (CC BY-SA 1.0)", so: "Abdourazak Badar · Wikimedia Commons (CC BY-SA 1.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Zeila_ruins.jpeg"
      },
      {
        file: "media/ep05/saylac-sawir-2.jpg",
        type: "photo",
        caption: {
          en: "Zeila",
          so: "Saylac"
        },
        credit: { en: "Future Brothers Production · Wikimedia Commons (public domain)", so: "Future Brothers Production · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Saylac%2C_Somaliland.jpg"
      },
      {
        file: "media/ep05/madiina-qiblatayn.jpg",
        type: "photo",
        caption: {
          en: "Masjid al-Qiblatayn in Medina, for comparison: there the old qibla (Jerusalem) was north and the new one (the Kaaba) south",
          so: "Masjidka Labada Qiblo ee Madiina, isbarbardhig: halkaas qibladii hore (Qudus) waqooyi bay ahayd, tan danbena (Kacbada) koonfur"
        },
        credit: { en: "Aiman titi · Wikimedia Commons (CC BY-SA 3.0)", so: "Aiman titi · Wikimedia Commons (CC BY-SA 3.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Masjid_al-Qiblatain.jpg"
      },
      {
        file: "media/ep05/istakhri-khariidad.jpg",
        type: "map",
        caption: {
          en: "A world map of al-Istakhri (10th century), who called Zeila a port for crossing to Yemen and the Hijaz",
          so: "Khariidadda dunida ee al-Istakhri (qarnigii 10aad), kii Saylac ku tilmaamay deked looga tallaabo Yaman iyo Xijaas"
        },
        credit: { en: "Istakhri · Wikimedia Commons (public domain)", so: "Istakhri · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Al_Istakhri_map.jpg"
      },
      {
        file: "media/ep05/ibn-xawqal-khariidad.jpg",
        type: "map",
        caption: {
          en: "A world map after Ibn Hawqal, who wrote that most of Yemen's hides came from Zeila",
          so: "Khariidad dunida ah oo ku salaysan Ibnu Xawqal, kii qoray in hargaha Yaman intooda badani Saylac ka iman jireen"
        },
        credit: { en: "After Ibn Hawqal · Wikimedia Commons (public domain)", so: "After Ibn Hawqal · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:World_map_based_upon_the_Ibn_Hawqal_model.png"
      },
      {
        file: "media/ep05/idriisi-tabula-rogeriana.jpg",
        type: "map",
        caption: {
          en: "The world map of al-Idrisi (1154 CE), in Konrad Miller's copy",
          so: "Khariidadda dunida ee al-Idriisi (1154 M.), nuqulka Konrad Miller"
        },
        credit: { en: "Konrad Miller (copy and transliteration) · Wikimedia Commons (public domain)", so: "Konrad Miller (copy and transliteration) · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:TabulaRogeriana.jpg"
      },
      {
        file: "media/ep05/idriisi-qoraal-gacmeed.jpg",
        type: "photo",
        caption: {
          en: "A manuscript of al-Idrisi's Nuzhat al-Mushtaq (Bibliothèque nationale de France)",
          so: "Qoraal-gacmeed ka mid ah Nuzhat al-Mushtaaq ee al-Idriisi (Maktabadda Qaranka Faransiiska)"
        },
        credit: { en: "unknown copyist · Wikimedia Commons (public domain)", so: "unknown copyist · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:89v_90r_%D9%86%D8%B2%D9%87%D8%A9_%D8%A7%D9%84%D9%85%D8%B4%D8%AA%D8%A7%D9%82_Arabe_2221_BNF.jpg"
      },
      {
        file: "media/ep05/youyang-zazu.jpg",
        type: "photo",
        caption: {
          en: "Youyang Zazu, the book in which Duan Chengshi described the coast of Berbera in the 9th century",
          so: "Youyang Zazu, buuggii Duan Chengshi ku tilmaamay xeebta Berbera qarnigii 9aad"
        },
        credit: { en: "段成式 · Wikimedia Commons (public domain)", so: "段成式 · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:NCL-08569_%E9%85%89%E9%99%BD%E9%9B%9C%E4%BF%8E.pdf"
      },
      {
        file: "media/ep05/cerulli.jpg",
        type: "photo",
        caption: {
          en: "Enrico Cerulli, who recorded the Arabic inscriptions of Mogadishu and Benadir in the 1920s",
          so: "Enrico Cerulli, kii diiwaangeliyay qoraallada Carabiga ah ee Muqdisho iyo Banaadir 1920-meeyadii"
        },
        credit: { en: "Unknown author · Wikimedia Commons (public domain)", so: "Sawir-qaade/qoraa aan la aqoon · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Enrico_Cerulli.png"
      },
      {
        file: "media/ep05/xamar-qabri-qoraal-branly.jpg",
        type: "photo",
        caption: {
          en: "A gravestone with an Arabic inscription from Mogadishu, brought to France by Révoil in 1882 (Musée du quai Branly)",
          so: "Dhagax qabri oo Carabi ku qoran oo Muqdisho laga keenay, Révoil ayaa 1882 Faransiiska geeyay (Musée du quai Branly)"
        },
        credit: { en: "Marie-Lan Nguyen · Wikimedia Commons (public domain)", so: "Marie-Lan Nguyen · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Stele_with_Arabic_inscription_Branly_71.1886.89.2.jpg"
      },
      {
        file: "media/ep05/xamar-fakhrudiin.jpg",
        type: "photo",
        caption: {
          en: "The Fakhr al-Din mosque in Xamar Weyne, Mogadishu",
          so: "Masjidka Fakhruddiin, Xamar Weyne, Muqdisho"
        },
        credit: { en: "Unknown author · Wikimedia Commons (public domain)", so: "Sawir-qaade/qoraa aan la aqoon · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Fakr_Ud_Din_Mosque.jpg"
      },
      {
        file: "media/ep05/xamar-jaamac-minaarad.jpg",
        type: "photo",
        caption: {
          en: "The minaret of the Friday mosque (Jaamac) of Xamar Weyne, dated 636 AH (1238 CE)",
          so: "Minaaradda Masjid Jaamaca Xamar Weyne, oo la taariikhaystay 636 H. (1238 M.)"
        },
        credit: { en: "From M. La Lomia, Antiche Moschee di Mogadiscio (1982) · Wikimedia Commons (CC BY-SA 4.0)", so: "From M. La Lomia, Antiche Moschee di Mogadiscio (1982) · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Jama%27a_Xamar_Weyne.jpg"
      },
      {
        file: "media/ep05/muqdisho-1856.jpg",
        type: "photo",
        caption: {
          en: "Mogadishu in 1856",
          so: "Muqdisho 1856"
        },
        credit: { en: "Abshir55 · Wikimedia Commons (CC BY-SA 4.0)", so: "Abshir55 · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Mogadishu_in_1856.png"
      },
      {
        file: "media/ep05/muqdisho-suuq-1882.jpg",
        type: "photo",
        caption: {
          en: "The market of Mogadishu in 1882 (Révoil)",
          so: "Suuqa Muqdisho 1882 (Révoil)"
        },
        credit: { en: "Unknown author · Wikimedia Commons (public domain)", so: "Sawir-qaade/qoraa aan la aqoon · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Mogadishu_marketplace_1882.jpg"
      },
      {
        file: "media/ep05/muqdisho-1800s.jpg",
        type: "photo",
        caption: {
          en: "Mogadishu in the 19th century",
          so: "Muqdisho qarnigii 19aad"
        },
        credit: { en: "Unknown author · Wikimedia Commons (public domain)", so: "Sawir-qaade/qoraa aan la aqoon · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Somalia_o1800s.JPG"
      },
      {
        file: "media/ep05/xamar-weelka-shiinaha.jpg",
        type: "photo",
        caption: {
          en: "A Chinese celadon vase brought from Mogadishu, a sign of its trade (Musée du quai Branly)",
          so: "Weel celadon Shiinees ah oo Muqdisho laga keenay, calaamad ganacsigeeda (Musée du quai Branly)"
        },
        credit: { en: "Marie-Lan Nguyen · Wikimedia Commons (public domain)", so: "Marie-Lan Nguyen · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Chinese_celadon_vase_Branly_71.1886.89.1.jpg"
      },
      {
        file: "media/ep05/naysaabuur-weel.jpg",
        type: "photo",
        caption: {
          en: "A 10th-century bowl from Nishapur: the oldest grave in Mogadishu (614 AH) belongs to a man of Nishapur in Khurasan",
          so: "Weel qarnigii 10aad ah oo Naysaabuur laga sameeyay: qabriga ugu da'da weyn Muqdisho (614 H.) wuxuu leeyahay nin reer Naysaabuur ah oo Khuraasaan ah"
        },
        credit: { en: "Vassil · Wikimedia Commons (CC0)", so: "Vassil · Wikimedia Commons (CC0)" },
        link: "https://commons.wikimedia.org/wiki/File:British_Museum_The_Islamic_world_Bowl_Nishapur_21022019_7538.jpg"
      },
      {
        file: "media/ep05/naysaabuur-weel-2.jpg",
        type: "photo",
        caption: {
          en: "A 10th-century bowl with an Arabic inscription, from the same region (Metropolitan Museum)",
          so: "Weel qarnigii 10aad ah oo Carabi ku qoran, isla gobolkaas (Metropolitan Museum)"
        },
        credit: { en: "Unknown author · Wikimedia Commons (CC0)", so: "Sawir-qaade/qoraa aan la aqoon · Wikimedia Commons (CC0)" },
        link: "https://commons.wikimedia.org/wiki/File:Bowl_with_Arabic_Inscription_MET_DP312519.jpg"
      },
      {
        file: "media/ep05/khuraasaan-khariidad.jpg",
        type: "map",
        caption: {
          en: "Khurasan in the 10th century, home of Nishapur",
          so: "Khuraasaan qarnigii 10aad, dhulka ay Naysaabuur ku taal"
        },
        credit: { en: "Istakhri · Wikimedia Commons (public domain)", so: "Istakhri · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Map_of_Khorasan_in_tenth-century.png"
      },
      {
        file: "media/ep05/baraawe-qorshe.jpg",
        type: "map",
        caption: {
          en: "An old plan of Brava, whose Friday mosque gave an inscription dated 498 AH (1105 CE)",
          so: "Qorshe hore oo Baraawe ah; masjid Jaamaceeda waxaa laga helay qoraal la taariikhaystay 498 H. (1105 M.)"
        },
        credit: { en: "Calmar, Yves (17..-17..). Cartographe Harmer, T. (17..-18.. ; graveur). Graveur · Wikimedia Commons (public domain)", so: "Calmar, Yves (17..-17..). Cartographe Harmer, T. (17..-18.. ; graveur). Graveur · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Plan_of_Brava_on_the_coast_of_Africa_-_from_a_french_ms._by_Yvez_Calmar_%3B_writing_by_Harmar_-_btv1b85957030.jpg"
      },
      {
        file: "media/ep05/baraawe-maanta.jpg",
        type: "photo",
        caption: {
          en: "Brava today: the Chilaani lighthouse",
          so: "Baraawe maanta: munaaradda nalka ee Chilaani"
        },
        credit: { en: "FaarisAdam · Wikimedia Commons (CC BY-SA 4.0)", so: "FaarisAdam · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Chilaani_Lighthouse_in_Baraawe.jpg"
      },
      {
        file: "media/ep05/berbera-magaalo.jpg",
        type: "photo",
        caption: {
          en: "The town of Berbera (1921)",
          so: "Magaalada Berbera (1921)"
        },
        credit: { en: "Major Henry A. Rayne · Wikimedia Commons (public domain)", so: "Major Henry A. Rayne · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Berbera_town.png"
      },
      {
        file: "media/ep05/kizimkazi-qoraal.jpg",
        type: "photo",
        caption: {
          en: "Kufic inscription of 500 AH in the Kizimkazi mosque, Zanzibar, close in date to the Brava inscription (498 AH)",
          so: "Qoraalka Kufiga ah ee 500 H. ee masjidka Kizimkazi, Sinjibaar, oo taariikh ahaan u dhow qoraalka Baraawe (498 H.)"
        },
        credit: { en: "Mnazini · Wikimedia Commons (CC BY 4.0)", so: "Mnazini · Wikimedia Commons (CC BY 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Calligraphy_at_historic_Kizimkazi_Mosque%2C_Kusini_DC%2C_South_Zanzibar%2C_Tanzania.jpg"
      },
      {
        file: "media/ep05/kizimkazi-mixraab.jpg",
        type: "photo",
        caption: {
          en: "The mihrab of the old Kizimkazi mosque, Zanzibar",
          so: "Mixraabka masjidka qadiimka ah ee Kizimkazi, Sinjibaar"
        },
        credit: { en: "Mnazini · Wikimedia Commons (CC BY 4.0)", so: "Mnazini · Wikimedia Commons (CC BY 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Mihrab_of_historic_Kizimkazi_Mosque%2C_Kusini_DC%2C_South_Zanzibar%2C_Tanzania.jpg"
      },
      {
        file: "media/ep05/zabiid-yaman.jpg",
        type: "photo",
        caption: {
          en: "Zabid in Yemen, on the coast facing Zeila",
          so: "Zabiid ee Yaman, xeebta ka soo horjeedda Saylac"
        },
        credit: { en: "Ahron de Leeuw from Amsterdam, Netherlands · Wikimedia Commons (CC BY 2.0)", so: "Ahron de Leeuw from Amsterdam, Netherlands · Wikimedia Commons (CC BY 2.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Zabid%2C_Yemen.jpg"
      },
      {
        file: "media/ep05/suxaar-cumaan.jpg",
        type: "photo",
        caption: {
          en: "Sohar fort in Oman (1940): many of the first settlers of the Benadir coast came from Oman",
          so: "Qalcadda Suxaar ee Cumaan (1940): qaar badan oo ka mid ah dadkii ugu horreeyay ee xeebta Banaadir degay waxay ka yimaadeen Cumaan"
        },
        credit: { en: "East India Company, the Board of Control, the India Office, or other British Government Department · Wikimedia Commons (CC0)", so: "East India Company, the Board of Control, the India Office, or other British Government Department · Wikimedia Commons (CC0)" },
        link: "https://commons.wikimedia.org/wiki/File:Sohar_Fort_in_1940.jpg"
      },
      {
        file: "media/ep05/cabdulmalik-diinaar.jpg",
        type: "photo",
        caption: {
          en: "The first gold dinar of the Umayyad caliph 'Abd al-Malik ibn Marwan (695 CE)",
          so: "Diinaarkii dahabka ahaa ee ugu horreeyay ee khaliifkii Umawiyiinta Cabdulmalik bin Marwaan (695 M.)"
        },
        credit: { en: "PHGCOM · Wikimedia Commons (public domain)", so: "PHGCOM · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:First_Umayyad_gold_dinar%2C_Caliph_Abd_al-Malik%2C_695_CE.jpg"
      },
      {
        file: "media/ep05/qubbat-as-sakhra.jpg",
        type: "photo",
        caption: {
          en: "The Dome of the Rock in Jerusalem, built by 'Abd al-Malik (691 CE)",
          so: "Qubbat as-Sakhra ee Qudus, uu dhisay Cabdulmalik (691 M.)"
        },
        credit: { en: "Godot13 · Wikimedia Commons (CC BY-SA 4.0)", so: "Godot13 · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Jerusalem-2013%282%29-Temple_Mount-Dome_of_the_Rock_%28SE_exposure%29.jpg"
      },
      {
        file: "media/ep05/mansuur-diinaar.jpg",
        type: "photo",
        caption: {
          en: "Gold dinar of the Abbasid caliph Abu Ja'far al-Mansur (140 AH)",
          so: "Diinaarkii khaliifkii Cabbaasiga Abuu Jacfar al-Mansuur (140 H.)"
        },
        credit: { en: "DrFO.Jr.Tn · Wikimedia Commons (CC BY 3.0)", so: "DrFO.Jr.Tn · Wikimedia Commons (CC BY 3.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Abbasid_Dinar_-_Al_Mansur_-_140_AH_%28758_AD%29.JPG"
      },
      {
        file: "media/ep05/baqdaad-magaalada-wareegsan.jpg",
        type: "map",
        caption: {
          en: "The Round City of Baghdad in the time of al-Mansur (Le Strange)",
          so: "Magaaladii wareegsanayd ee Baqdaad waagii al-Mansuur (Le Strange)"
        },
        credit: { en: "Guy Le Strange (24 July 1854 – 24 December 1933) · Wikimedia Commons (public domain)", so: "Guy Le Strange (24 July 1854 – 24 December 1933) · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Round_City_in_the_Time_of_Mansur_%28Le_Strange%29.png"
      },
      {
        file: "media/ep05/khilaafada-740.jpg",
        type: "map",
        caption: {
          en: "The Umayyad caliphate around 740 CE: its conquests did not reach the Horn of Africa",
          so: "Khilaafada Umawiyiinta qiyaastii 740 M.: futuuxaadkeedu ma gaarin Geeska Afrika"
        },
        credit: { en: "Constantine Plakidas · Wikimedia Commons (CC BY-SA 4.0)", so: "Constantine Plakidas · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Caliphate_740-en.svg"
      },
      {
        file: "media/ep05/ibnu-badhuuda.jpg",
        type: "photo",
        caption: {
          en: "Ibn Battuta, who visited Zeila and Mogadishu in 1331 (a 19th-century drawing by Léon Benett)",
          so: "Ibnu Batuuta, kii booqday Saylac iyo Muqdisho 1331 (sawir qarnigii 19aad ah oo uu sameeyay Léon Benett)"
        },
        credit: { en: "Léon Benett · Wikimedia Commons (public domain)", so: "Léon Benett · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Handmade_oil_painting_reproduction_of_Ibn_Battuta_in_Egypt%2C_a_painting_by_Hippolyte_Leon_Benett..jpg"
      }
    ]
  },
  7: {
    video: "",
    pictures: [
      {"file": "media/ep07/sheikh-isaaq-tomb-maydh.jpg", "type": "photo", "caption": {"en": "The tomb of Sheikh Isaaq at Maydh", "so": "Qabriga Sheekh Isxaaq ee Maydh"}, "credit": {"en": "A.Basid ismail · CC BY-SA 1.0 · Wikimedia Commons", "so": "A.Basid ismail · CC BY-SA 1.0 · Wikimedia Commons"}, "link": "https://commons.wikimedia.org/wiki/File:Sheikhisaaqmaydh.jpg"}
    ]
  },

  6: {
    video: "https://www.youtube.com/watch?v=Cd5U1nT5amE",
    pictures: [
      {
        file: "media/ep06/muqdisho-dekedda-1925.jpg",
        type: "photo",
        caption: {
          en: "The harbour of Mogadishu in 1925",
          so: "Dekedda Muqdisho 1925"
        },
        credit: { en: "Unknown author · Wikimedia Commons (public domain)", so: "Sawir-qaade/qoraa aan la aqoon · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Somali%C3%AB,_1925_(destijds_Italiaans_Somaliland)_zicht_op_de_haven_van_hoofdstad_Mogadishu,_SFA002024899.jpg"
      },
      {
        file: "media/ep06/khariidadda-fra-mauro-c-1450-muqdisho.jpg",
        type: "map",
        caption: {
          en: "Mogadishu and its surroundings on the Fra Mauro world map, about 1450",
          so: "Muqdisho iyo hareeraheeda oo ku sawiran khariidadda dunida ee Fra Mauro, qiyaastii 1450"
        },
        credit: { en: "Fra Mauro · Wikimedia Commons (CC0)", so: "Fra Mauro · Wikimedia Commons (CC0)" },
        link: "https://commons.wikimedia.org/wiki/File:Map_of_the_Sultanate_of_Mogadishu_and_nearby_perimeter,_detail_of_the_Fra_Mauro_map.png"
      },
      {
        file: "media/ep06/tuhfat-al-nuzzaar-kitaabka-ibnu-battuuta.jpg",
        type: "photo",
        caption: {
          en: "A copy of Tuhfat al-Nuzzar, Ibn Battuta's book of his travels",
          so: "Nuqul ka mid ah Tuhfat al-Nuzzaar, kitaabkii Ibnu Batuuta ee socdaalkiisa"
        },
        credit: { en: "إيان · Wikimedia Commons (CC BY-SA 4.0)", so: "إيان · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:%D8%AA%D8%AD%D9%81%D8%A9_%D8%A7%D9%84%D9%86%D8%B8%D8%A7%D8%B1_%D9%81%D9%8A_%D8%BA%D8%B1%D8%A7%D8%A6%D8%A8_%D8%A7%D9%84%D8%A3%D9%85%D8%B5%D8%A7%D8%B1_%D9%88%D8%B9%D8%AC%D8%A7%D8%A6%D8%A8_%D8%A7%D9%84%D8%A3%D8%B3%D9%81%D8%A7%D8%B1_(cropped).jpg"
      },
      {
        file: "media/ep06/vasco-da-gama-sawir-gacmeed-c-1524.jpg",
        type: "photo",
        caption: {
          en: "Vasco da Gama, whose fleet passed Mogadishu in 1499 (portrait by Gregório Lopes, about 1524)",
          so: "Vasco da Gama, kolonyadiisu waxay Muqdisho soo martay 1499 (sawirkii Gregório Lopes, qiyaastii 1524)"
        },
        credit: { en: "Gregório Lopes · Wikimedia Commons (public domain)", so: "Gregório Lopes · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Greg%C3%B3rio_Lopes_-_Vasco_da_Gama_(ca_1524).jpg"
      },
      {
        file: "media/ep06/kolonyadii-vasco-da-gama-1497.jpg",
        type: "photo",
        caption: {
          en: "The fleet of Vasco da Gama, 1497 (Livro das Armadas)",
          so: "Kolonyadii Vasco da Gama, 1497 (Livro das Armadas)"
        },
        credit: { en: "Unknown author · Wikimedia Commons (public domain)", so: "Sawir-qaade/qoraa aan la aqoon · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Gama_armada_of_1497_(Livro_das_Armadas).jpg"
      },
      {
        file: "media/ep06/muqdisho-qarnigii-19aad-sawir-1.jpg",
        type: "photo",
        caption: {
          en: "Mogadishu in the 19th century",
          so: "Muqdisho qarnigii 19aad"
        },
        credit: { en: "Unknown author · Wikimedia Commons (public domain)", so: "Sawir-qaade/qoraa aan la aqoon · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Illustrations_of_Mogadishu_in_the_19th_century_01.jpg"
      },
      {
        file: "media/ep06/muqdisho-qarnigii-19aad-sawir-2.jpg",
        type: "photo",
        caption: {
          en: "Mogadishu in the 19th century: another view",
          so: "Muqdisho qarnigii 19aad: muuqaal kale"
        },
        credit: { en: "Unknown author · Wikimedia Commons (public domain)", so: "Sawir-qaade/qoraa aan la aqoon · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Illustrations_of_Mogadishu_in_the_19th_century_02.jpg"
      },
      {
        file: "media/ep06/muqdisho-1856.jpg",
        type: "photo",
        caption: {
          en: "Mogadishu in 1856",
          so: "Muqdisho 1856"
        },
        credit: { en: "Abshir55 · Wikimedia Commons (CC BY-SA 4.0)", so: "Abshir55 · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Mogadishu_in_1856.png"
      },
      {
        file: "media/ep06/xamar-weyne-xaafadda-maanta.jpg",
        type: "photo",
        caption: {
          en: "The Xamar Weyne quarter today, seen by satellite",
          so: "Xaafadda Xamar Weyne maanta, sawir dayax-gacmeed"
        },
        credit: { en: "Capella Space · Wikimedia Commons (CC BY 4.0)", so: "Capella Space · Wikimedia Commons (CC BY 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Mogadishu,_Hamar_Weyne_District,_Banaadir_(cropped).jpg"
      },
      {
        file: "media/ep06/shangaani-khariidadda-degmada.jpg",
        type: "map",
        caption: {
          en: "Map of the Shangaani district, one of the two quarters of old Xamar",
          so: "Khariidadda degmada Shangaani, mid ka mid ah labadii xaafadood ee Xamar hore"
        },
        credit: { en: "SandMan25 · Wikimedia Commons (CC BY-SA 4.0)", so: "SandMan25 · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Shangani_District.png"
      },
      {
        file: "media/ep06/suuqa-muqdisho-1882.jpg",
        type: "photo",
        caption: {
          en: "The market of Mogadishu in 1882 (Révoil)",
          so: "Suuqa Muqdisho 1882 (Révoil)"
        },
        credit: { en: "Unknown author · Wikimedia Commons (public domain)", so: "Sawir-qaade/qoraa aan la aqoon · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Mogadishu_marketplace_1882.jpg"
      },
      {
        file: "media/ep06/mogadishu-weaver-1882.jpg",
        type: "photo",
        caption: {
          en: "A weaver in Mogadishu, 1882",
          so: "Dhar-tole ku sugan Muqdisho, 1882"
        },
        credit: { en: "Unknown author · Public domain · Wikimedia Commons", so: "Unknown author · Hanti guud (public domain) · Wikimedia Commons" },
        link: "https://commons.wikimedia.org/wiki/File:Mogadishu_weaver_1882.jpg"
      },
      {
        file: "media/ep06/qoraal-ximyari.jpg",
        type: "photo",
        caption: {
          en: "A fragment of a Himyarite inscription in the Musnad script",
          so: "Jajab qoraal Ximyari ah oo ku qoran farta Musnad"
        },
        credit: { en: "Mohammad hajeer · Wikimedia Commons (CC BY-SA 4.0)", so: "Mohammad hajeer · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Fragment_of_himyarite_inscription.jpg"
      },
      {
        file: "media/ep06/khariidadda-cantino-1502-magadoxo.jpg",
        type: "map",
        caption: {
          en: "The Cantino world map of 1502, which marks Magadoxo (Mogadishu)",
          so: "Khariidadda dunida ee Cantino 1502, oo lagu calaamadeeyay Magadoxo (Muqdisho)"
        },
        credit: { en: "anonymous Portuguese (1502) · Wikimedia Commons (public domain)", so: "anonymous Portuguese (1502) · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Cantino_planisphere_(1502).jpg"
      },
      {
        file: "media/ep06/magadoxa-khariidad-burtuqiis.jpg",
        type: "map",
        caption: {
          en: "Magadoxa on a map by William Hacke (1690)",
          so: "Magadoxa oo ku taal khariidad uu sameeyay William Hacke (1690)"
        },
        credit: { en: "William Hacke · Wikimedia Commons (CC BY-SA 4.0)", so: "William Hacke · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Magadoxa.jpg"
      },
      {
        file: "media/ep06/khariidadda-banaadir-1909.jpg",
        type: "map",
        caption: {
          en: "An Italian map of Benadir, 1909",
          so: "Khariidad Talyaani ah oo Banaadir ah, 1909"
        },
        credit: { en: "Unknown author · Wikimedia Commons (public domain)", so: "Sawir-qaade/qoraa aan la aqoon · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Carta_magnetica_del_Benadir_-_per_l%27epoca_1909.0_-_Istituto_Geografico_de_Agostini_-_btv1b531481125.jpg"
      },
      {
        file: "media/ep06/banaadir-gumeysiga-talyaaniga-1921.jpg",
        type: "map",
        caption: {
          en: "The Italian colony of Benadir in 1921",
          so: "Gumeysigii Talyaaniga ee Banaadir 1921"
        },
        credit: { en: "Abshir55 · Wikimedia Commons (CC BY-SA 4.0)", so: "Abshir55 · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Italian_Colony_of_Benadir_(1921).jpg"
      },
      {
        file: "media/ep06/bandar-cabbaas.jpg",
        type: "photo",
        caption: {
          en: "Bandar Abbas in Iran: bandar means a port town, and Benadir is its plural",
          so: "Bandar Cabbaas ee Iiraan: bandar waa magaalo deked leh, Banaadirna waa wadarteeda"
        },
        credit: { en: "Ivan Mlinaric · Wikimedia Commons (CC BY 2.0)", so: "Ivan Mlinaric · Wikimedia Commons (CC BY 2.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Bandar_Abbas_2.jpg"
      },
      {
        file: "media/ep06/marco-polo-iyo-muqdisho-isku-dhexyaaca.jpg",
        type: "map",
        caption: {
          en: "Marco Polo's account of Mogadishu mixed it up with Madagascar: an example of the confusion between East African towns",
          so: "Warbixinta Marco Polo ee Muqdisho waxay ku dhex yaacday Madagascar: tusaale isku-dhexyaaca magaalooyinka Bariga Afrika"
        },
        credit: { en: "Marco Polo · Wikimedia Commons (CC0)", so: "Marco Polo · Wikimedia Commons (CC0)" },
        link: "https://commons.wikimedia.org/wiki/File:Marco_Polo_Mogadishu.png"
      },
      {
        file: "media/ep06/kilwa-1572.jpg",
        type: "photo",
        caption: {
          en: "Kilwa in 1572 (Braun and Hogenberg): the same migration stories are told of Kilwa",
          so: "Kilwa 1572 (Braun iyo Hogenberg): sheekooyinka muhaajiriinta oo kale ayaa laga sheegaa Kilwa"
        },
        credit: { en: "Georg Braun and Franz Hogenberg · Wikimedia Commons (public domain)", so: "Georg Braun and Franz Hogenberg · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:City_of_Kilwa,_1572.jpg"
      },
      {
        file: "media/ep06/kilwa-kisiwani-masjidka-weyn.jpg",
        type: "photo",
        caption: {
          en: "The Great Mosque of Kilwa Kisiwani, Tanzania (11th–18th centuries)",
          so: "Masjidka Weyn ee Kilwa Kisiwani, Tansaaniya (qarniyadii 11aad–18aad)"
        },
        credit: { en: "Richard Mortel from Riyadh, Saudi Arabia · Wikimedia Commons (CC BY 2.0)", so: "Richard Mortel from Riyadh, Saudi Arabia · Wikimedia Commons (CC BY 2.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Great_Mosque_of_Kilwa_Kisiwani,_11th_-_18th_cents_(18)_(28991165761).jpg"
      },
      {
        file: "media/ep06/lamu-magaalada-qadiimka-ah.jpg",
        type: "photo",
        caption: {
          en: "A street in the old town of Lamu, Kenya",
          so: "Waddo ka mid ah magaalada qadiimka ah ee Lamu, Kenya"
        },
        credit: { en: "Mzein04 · Wikimedia Commons (CC BY-SA 4.0)", so: "Mzein04 · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Lamu_old_town_street.jpg"
      },
      {
        file: "media/ep06/gede-masjidka-weyn.jpg",
        type: "photo",
        caption: {
          en: "The Great Mosque of Gede, Kenya",
          so: "Masjidka Weyn ee Gede, Kenya"
        },
        credit: { en: "Mgiganteus · Wikimedia Commons (CC BY-SA 3.0)", so: "Mgiganteus · Wikimedia Commons (CC BY-SA 3.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Great_Mosque_of_Gede.jpg"
      },
      {
        file: "media/ep06/periplus-khariidadda-ortelius-1597.jpg",
        type: "map",
        caption: {
          en: "The Periplus of the Erythraean Sea as mapped by Abraham Ortelius (1597)",
          so: "Periplus-ka Badda Erythraea sida uu u khariidadeeyay Abraham Ortelius (1597)"
        },
        credit: { en: "Ortelius, Abraham (1527-1598). Cartographe · Wikimedia Commons (public domain)", so: "Ortelius, Abraham (1527-1598). Cartographe · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Erythraei_sive_Rubri_Maris_periplus_olim_ab_Arriano_descriptus_-_nunc_vero_ab_Abrah._Ortelio_ex_eodem_delineatus_-_btv1b5964116r.jpg"
      },
      {
        file: "media/ep06/periplus-khariidadda-adduunka.jpg",
        type: "map",
        caption: {
          en: "The world of the Periplus, with Serapion on the Somali coast",
          so: "Adduunka Periplus, iyo Serapion oo ku taal xeebta Soomaaliyeed"
        },
        credit: { en: "Unknown author · Wikimedia Commons (public domain)", so: "Sawir-qaade/qoraa aan la aqoon · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Periplus_World_Map.jpg"
      },
      {
        file: "media/ep06/dhagax-qabri-carabi-ah-muqdisho.jpg",
        type: "photo",
        caption: {
          en: "A gravestone with an Arabic inscription from Mogadishu (Musée du quai Branly)",
          so: "Dhagax qabri oo Carabi ku qoran oo Muqdisho laga keenay (Musée du quai Branly)"
        },
        credit: { en: "Marie-Lan Nguyen · Wikimedia Commons (public domain)", so: "Marie-Lan Nguyen · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Stele_with_Arabic_inscription_Branly_71.1886.89.2.jpg"
      },
      {
        file: "media/ep06/weel-naysaabuur-qarnigii-10aad.jpg",
        type: "photo",
        caption: {
          en: "A 10th-century bowl from Nishapur: the oldest dated grave in Mogadishu belongs to a man of Nishapur",
          so: "Weel qarnigii 10aad ah oo Naysaabuur laga sameeyay: qabriga ugu da'da weyn ee Muqdisho wuxuu leeyahay nin reer Naysaabuur ah"
        },
        credit: { en: "Vassil · Wikimedia Commons (CC0)", so: "Vassil · Wikimedia Commons (CC0)" },
        link: "https://commons.wikimedia.org/wiki/File:British_Museum_The_Islamic_world_Bowl_Nishapur_21022019_7538.jpg"
      },
      {
        file: "media/ep06/khuraasaan-khariidad-qarnigii-10aad.jpg",
        type: "map",
        caption: {
          en: "Khurasan in the 10th century, home of Nishapur",
          so: "Khuraasaan qarnigii 10aad, dhulka ay Naysaabuur ku taal"
        },
        credit: { en: "Istakhri · Wikimedia Commons (public domain)", so: "Istakhri · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Map_of_Khorasan_in_tenth-century.png"
      },
      {
        file: "media/ep06/doon-carbeed-qarnigii-13aad.jpg",
        type: "photo",
        caption: {
          en: "An Arab ship of the Indian Ocean, from a 13th-century manuscript of the Maqamat of al-Hariri",
          so: "Doon Carbeed oo Badweynta Hindiya ah, qoraal-gacmeed qarnigii 13aad ah oo ka mid ah Maqaamaat al-Xariiri"
        },
        credit: { en: "Yaḥyā ibn Maḥmūd al-Wāsiṭī (painter), Abū Muhammad al-Qāsim ibn Alī ibn Muhammad ibn Uthmān al-Harīrī (book author) · Wikimedia Commons (public domain)", so: "Yaḥyā ibn Maḥmūd al-Wāsiṭī (painter), Abū Muhammad al-Qāsim ibn Alī ibn Muhammad ibn Uthmān al-Harīrī (book author) · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Arab_ship_or_Indian_ocean_ship_from_13th_century_Maqamat_al-Hariri,_reproduced_in_1883_French_edition_of_Ajayib_al-Hind.jpg"
      },
      {
        file: "media/ep06/khilaafada-umawiyiinta-c-740-khariidad.jpg",
        type: "map",
        caption: {
          en: "The Umayyad caliphate around 740, the year of Zayd ibn 'Ali's uprising in Kufa",
          so: "Khilaafada Umawiyiinta qiyaastii 740, sannadkii kacdoonkii Zayd bin Cali ee Kuufa"
        },
        credit: { en: "Constantine Plakidas · Wikimedia Commons (CC BY-SA 4.0)", so: "Constantine Plakidas · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Caliphate_740-en.svg"
      },
      {
        file: "media/ep06/masjidka-kuufa-1915.jpg",
        type: "photo",
        caption: {
          en: "The mosque of Kufa in 1915, the city where the Zaydi uprising began",
          so: "Masjidka Kuufa 1915, magaaladii uu ka bilaabmay kacdoonkii Saydiyiinta"
        },
        credit: { en: "Unknown author · Wikimedia Commons (public domain)", so: "Sawir-qaade/qoraa aan la aqoon · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Kufa_Mosque,_1915.jpg"
      },
      {
        file: "media/ep06/al-axsaa-qasr-ibraahiim.jpg",
        type: "photo",
        caption: {
          en: "Qasr Ibrahim in al-Hofuf, al-Ahsa, home of the seven brothers of the migration story",
          so: "Qasr Ibraahiim ee al-Hufuuf, al-Axsaa, dhulkii toddobada walaalaha ee sheekada hijrada"
        },
        credit: { en: "Richard Mortel · Wikimedia Commons (CC BY 2.0)", so: "Richard Mortel · Wikimedia Commons (CC BY 2.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Qasr_Ibrahim,_al-Hofuf.jpg"
      },
      {
        file: "media/ep06/shiiraaz-masjidka-caatiq.jpg",
        type: "photo",
        caption: {
          en: "The Atiq Friday mosque of Shiraz, Iran, home of the Shirazi migrants",
          so: "Masjid Jaamaca Caatiq ee Shiiraaz, Iiraan, dhulkii muhaajiriintii Shiiraaziyiinta"
        },
        credit: { en: "Valdemar Bednarz · Wikimedia Commons (CC BY-SA 4.0)", so: "Valdemar Bednarz · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Atiq_Jameh_Mosque_of_Shiraz,_Iran_1999_VB_02.jpg"
      },
      {
        file: "media/ep06/cummaan-qalcadda-suxaar-1940.jpg",
        type: "photo",
        caption: {
          en: "Sohar fort in Oman (1940): Omanis led by the Julanda family fled to the Zanj coast around 695",
          so: "Qalcadda Suxaar ee Cumaan (1940): Cummaaniyiin uu hoggaaminayay qoyska Julandi ayaa qiyaastii 695 u qaxay xeebta Zanji"
        },
        credit: { en: "India Office · Wikimedia Commons (CC0)", so: "India Office · Wikimedia Commons (CC0)" },
        link: "https://commons.wikimedia.org/wiki/File:Sohar_Fort_in_1940.jpg"
      },
      {
        file: "media/ep06/al-qazwiini-cajaa-ib-al-makhluuqaat.jpg",
        type: "photo",
        caption: {
          en: "A page of 'Aja'ib al-Makhluqat by Zakariya al-Qazwini, who described Mogadishu's government in the 13th century",
          so: "Bog ka mid ah Cajaa'ib al-Makhluuqaat ee Zakariyaa al-Qazwiini, kii qarnigii 13aad ka warramay maamulka Muqdisho"
        },
        credit: { en: "Zakariya al-Qazwini · Wikimedia Commons (public domain)", so: "Zakariya al-Qazwini · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Aja%27ib_al-Makhluqat_by_Zakariya_al-Qazwini.png"
      },
      {
        file: "media/ep06/khilaafada-cabbaasiyiinta-850-khariidad-carabi.jpg",
        type: "map",
        caption: {
          en: "The Abbasid caliphate around 850 (map in Arabic)",
          so: "Khilaafada Cabbaasiyiinta qiyaastii 850 (khariidad Carabi ah)"
        },
        credit: { en: "Bassem Fleifel · Wikimedia Commons (public domain)", so: "Bassem Fleifel · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Abbasid_Caliphate_850AD-ar.png"
      },
      {
        file: "media/ep06/saliibiyiinta-qabsashadii-qudus-1099.jpg",
        type: "photo",
        caption: {
          en: "The Crusaders take Jerusalem, 1099 (14th-century painting)",
          so: "Saliibiyiintii oo qabsaday Qudus, 1099 (sawir qarnigii 14aad)"
        },
        credit: { en: "Unknown author · Wikimedia Commons (public domain)", so: "Sawir-qaade/qoraa aan la aqoon · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Siege_of_Jerusalem_1099.jpg"
      },
      {
        file: "media/ep06/jinkiz-khaan-sawir-gacmeed-yuan.jpg",
        type: "photo",
        caption: {
          en: "Genghis Khan, from a Yuan-dynasty album of emperors",
          so: "Jinkiz Khaan, sawir ka mid ah albamka boqorradii Yuan"
        },
        credit: { en: "Unknown author · Wikimedia Commons (public domain)", so: "Sawir-qaade/qoraa aan la aqoon · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:YuanEmperorAlbumGenghisPortrait_(cropped).jpg"
      },
      {
        file: "media/ep06/boqortooyadii-mangooliya-1241-1260-khariidad.jpg",
        type: "map",
        caption: {
          en: "The Mongol empire at its greatest extent, 1241–1260",
          so: "Boqortooyadii Mangooliya markii ay ugu ballaarnayd, 1241–1260"
        },
        credit: { en: "Atlasabierto · Wikimedia Commons (CC BY 4.0)", so: "Atlasabierto · Wikimedia Commons (CC BY 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Atlas_Abierto_-_El_Imperio_mongol_-_1241%E2%80%931260_-_M%C3%B6ngke_y_Hulagu_la_mayor_extensi%C3%B3n.png"
      },
      {
        file: "media/ep06/bukhaara-minaaradda-kalyan.jpg",
        type: "photo",
        caption: {
          en: "The Kalyan minaret in Bukhara, one of the cities struck by the Mongols in 1219–1221",
          so: "Minaaradda Kalyan ee Bukhaara, mid ka mid ah magaalooyinkii Tataarku weeraray 1219–1221"
        },
        credit: { en: "Bgag · Wikimedia Commons (CC0)", so: "Bgag · Wikimedia Commons (CC0)" },
        link: "https://commons.wikimedia.org/wiki/File:Kalan_Minaret_01.jpg"
      },
      {
        file: "media/ep06/hoolaakoo-jaamic-al-tawaariikh.jpg",
        type: "photo",
        caption: {
          en: "Hulagu Khan, who took Baghdad in 1258 (Jami' al-Tawarikh)",
          so: "Hoolaakoo, kii qabsaday Baqdaad 1258 (Jaamic al-Tawaariikh)"
        },
        credit: { en: "Rashid-al-Din Hamadani · Wikimedia Commons (public domain)", so: "Rashid-al-Din Hamadani · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Hulagu_Khan.jpg"
      },
      {
        file: "media/ep06/qabsashadii-baqdaad-1258.jpg",
        type: "photo",
        caption: {
          en: "The Mongol siege of Baghdad, 1258 (15th-century painting)",
          so: "Hareeraynta Tataarka ee Baqdaad, 1258 (sawir qarnigii 15aad)"
        },
        credit: { en: "Sayf al-vâhidî et al. · Wikimedia Commons (public domain)", so: "Sayf al-vâhidî et al. · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Bagdad1258.jpg"
      },
      {
        file: "media/ep06/cayn-jaaluut-1260-khariidad-carabi.jpg",
        type: "map",
        caption: {
          en: "The campaign of 'Ayn Jalut, 1260, where the Mamluks of Egypt stopped the Mongols (map in Arabic)",
          so: "Duullaankii Cayn Jaaluut, 1260, halkii Mamaaliiktii Masar ay ku joojiyeen Tataarka (khariidad Carabi ah)"
        },
        credit: { en: "MapMaster; derivative by Ramsis II · Wikimedia Commons (CC BY 3.0)", so: "MapMaster; derivative by Ramsis II · Wikimedia Commons (CC BY 3.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Campaign_Ain_Galut-ar.png"
      },
      {
        file: "media/ep06/ghazan-oo-islaamay.jpg",
        type: "photo",
        caption: {
          en: "The Mongol ruler Ghazan embraces Islam (Jami' al-Tawarikh, 14th century)",
          so: "Boqorkii Tataarka Ghazan oo Islaamay (Jaamic al-Tawaariikh, qarnigii 14aad)"
        },
        credit: { en: "Rachid Ad-Din · Wikimedia Commons (public domain)", so: "Rachid Ad-Din · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:GhazanConversionToIslam.JPG"
      },
      {
        file: "media/ep06/zafaar-al-baleed.jpg",
        type: "photo",
        caption: {
          en: "Al-Baleed, the ruins of old Zafar in Oman, where the Banu Majid settled",
          so: "Al-Baleed, burburka Zafaar hore ee Cumaan, halkii ay degeen Banuu Majiid"
        },
        credit: { en: "Juozas Šalna · Wikimedia Commons (CC BY 2.0)", so: "Juozas Šalna · Wikimedia Commons (CC BY 2.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Al_Baleed_Archaeological_Park.jpg"
      },
      {
        file: "media/ep06/masjid-jaamac-xamar-weyne-minaaradda-636-h.jpg",
        type: "photo",
        caption: {
          en: "The minaret of the Friday mosque (Jaamac) of Xamar Weyne, begun in Muharram 636 AH (1238 CE)",
          so: "Minaaradda Masjid Jaamaca Xamar Weyne, oo la bilaabay Muxarram 636 H. (1238 M.)"
        },
        credit: { en: "From M. La Lomia, Antiche Moschee di Mogadiscio (1982) · Wikimedia Commons (CC BY-SA 4.0)", so: "From M. La Lomia, Antiche Moschee di Mogadiscio (1982) · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Jama%27a_Xamar_Weyne.jpg"
      },
      {
        file: "media/ep06/masjid-jaamac-sawir-kale.jpg",
        type: "photo",
        caption: {
          en: "The Friday mosque of Xamar Weyne: another view (photo by Enrico Cerulli)",
          so: "Masjid Jaamaca Xamar Weyne: muuqaal kale (sawirkii Enrico Cerulli)"
        },
        credit: { en: "Enrico Cerulli · Wikimedia Commons (public domain)", so: "Enrico Cerulli · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Jama_Mosque_photo.jpg"
      },
      {
        file: "media/ep06/masjidka-fakhruddiin-1882.jpg",
        type: "photo",
        caption: {
          en: "The Fakhr al-Din mosque in Mogadishu, 1882",
          so: "Masjidka Fakhruddiin ee Muqdisho, 1882"
        },
        credit: { en: "Unknown author · Wikimedia Commons (public domain)", so: "Sawir-qaade/qoraa aan la aqoon · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Fakr_Ud_Din_Mosque.jpg"
      },
      {
        file: "media/ep06/masjidka-fakhruddiin-qoraalka-mixraabka.jpg",
        type: "photo",
        caption: {
          en: "The inscription of the marble mihrab of the Fakhr al-Din mosque (667 AH / 1269 CE)",
          so: "Qoraalka mixraabka marmarka ah ee masjidka Fakhruddiin (667 H. / 1269 M.)"
        },
        credit: { en: "Taylor MEUNIER · Wikimedia Commons (CC BY-SA 4.0)", so: "Taylor MEUNIER · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Fakhr_Ad_Din_Mosque_Inscription.jpg"
      },
      {
        file: "media/ep06/arbac-rukun-1936-minaaradda-casriga.jpg",
        type: "photo",
        caption: {
          en: "Mogadishu in 1936, with the Arba'a Rukun mosque",
          so: "Muqdisho 1936, iyo masjidka Arbac Rukun"
        },
        credit: { en: "Unknown author · Wikimedia Commons (public domain)", so: "Sawir-qaade/qoraa aan la aqoon · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Mogadishu1936.jpg"
      },
      {
        file: "media/ep06/arbac-rukun-muqdisho-1960-meeyadii.jpg",
        type: "photo",
        caption: {
          en: "Central Mogadishu in the 1960s, with the Arba'a Rukun mosque",
          so: "Bartamaha Muqdisho 1960-meeyadii, iyo masjidka Arbac Rukun"
        },
        credit: { en: "Somaliweyn · Wikimedia Commons (CC BY-SA 3.0)", so: "Somaliweyn · Wikimedia Commons (CC BY-SA 3.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Mogadishu_city_centre_-_1960s.jpg"
      },
      {
        file: "media/ep06/tanja-qasbada.jpg",
        type: "photo",
        caption: {
          en: "The Kasbah of Tangier in Morocco, Ibn Battuta's birthplace",
          so: "Qasbada Tanja ee Marooko, magaaladii uu ku dhashay Ibnu Batuuta"
        },
        credit: { en: "Diego Delso · Wikimedia Commons (CC BY-SA 4.0)", so: "Diego Delso · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Kasbah,_T%C3%A1nger,_Marruecos,_2015-12-11,_DD_26.JPG"
      },
      {
        file: "media/ep06/boqortooyadii-marriiniyiinta-khariidad.jpg",
        type: "map",
        caption: {
          en: "The Marinid kingdom of Morocco in the 14th century, whose sultan asked Ibn Battuta to record his travels",
          so: "Boqortooyadii Marriiniyiinta ee Marooko qarnigii 14aad, suldaankeeduna wuxuu Ibnu Batuuta ka codsaday in uu qoro socdaalkiisa"
        },
        credit: { en: "Askelaadden · Wikimedia Commons (CC BY-SA 4.0)", so: "Askelaadden · Wikimedia Commons (CC BY-SA 4.0)" },
        link: "https://commons.wikimedia.org/wiki/File:Carte_Empire_M%C3%A9rinide_XIVe.jpg"
      },
      {
        file: "media/ep06/muqdisho-qarnigii-19aad-masjid-iyo-xeeb.jpg",
        type: "photo",
        caption: {
          en: "Mogadishu in the 19th century: mosque and shore",
          so: "Muqdisho qarnigii 19aad: masjid iyo xeeb"
        },
        credit: { en: "Unknown author · Wikimedia Commons (public domain)", so: "Sawir-qaade/qoraa aan la aqoon · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Somalia_o1800s.JPG"
      },
      {
        file: "media/ep06/weel-celadon-shiinees-muqdisho.jpg",
        type: "photo",
        caption: {
          en: "A Chinese celadon vase from Mogadishu, a sign of its trade with China (Musée du quai Branly)",
          so: "Weel celadon Shiinees ah oo Muqdisho laga keenay, calaamad ganacsigii Shiinaha (Musée du quai Branly)"
        },
        credit: { en: "Marie-Lan Nguyen · Wikimedia Commons (public domain)", so: "Marie-Lan Nguyen · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Chinese_celadon_vase_Branly_71.1886.89.1.jpg"
      },
      {
        file: "media/ep06/maraakiibtii-zheng-he.jpg",
        type: "photo",
        caption: {
          en: "A model of one of Zheng He's treasure ships: Ming China exchanged envoys with Mogadishu",
          so: "Model ka mid ah maraakiibtii Zheng He: Shiinihii Ming wuxuu ergooyin la kala diray Muqdisho"
        },
        credit: { en: "Gary Todd · Wikimedia Commons (CC0)", so: "Gary Todd · Wikimedia Commons (CC0)" },
        link: "https://commons.wikimedia.org/wiki/File:Zheng_He_Treasure_Ship_(15832736462).jpg"
      },
      {
        file: "media/ep06/geri-tirsiga-shiinaha-1414.jpg",
        type: "photo",
        caption: {
          en: "The tribute giraffe brought to the Ming court in 1414, painted by Shen Du",
          so: "Gerigii hadiyadda ahaa ee 1414 loo keenay boqortooyadii Ming, sawirkii Shen Du"
        },
        credit: { en: "Shen Du · Wikimedia Commons (public domain)", so: "Shen Du · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Tribute_Giraffe_with_Attendant.jpg"
      },
      {
        file: "media/ep06/calanka-muzaffar-khariidad-burtuqiis-1576.jpg",
        type: "photo",
        caption: {
          en: "The flag of the Muzaffar of Mogadishu, after a Portuguese map of 1576",
          so: "Calanka reer Muzaffar ee Muqdisho, sida ku sawiran khariidad Burtuqiis ah oo 1576 ah"
        },
        credit: { en: "AnonMoos (SVG file) · Wikimedia Commons (public domain)", so: "AnonMoos (SVG file) · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Muzzaffar_(Mogadishu_area)_flag_according_to_1576_Portuguese_map.svg"
      },
      {
        file: "media/ep06/kolonyadii-da-gama-1502.jpg",
        type: "photo",
        caption: {
          en: "Vasco da Gama's squadron of 1502 (Livro das Armadas)",
          so: "Kolonyadii da Gama ee 1502 (Livro das Armadas)"
        },
        credit: { en: "Unknown author · Wikimedia Commons (public domain)", so: "Sawir-qaade/qoraa aan la aqoon · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Gama_squadron_of_1502_Armada_(Livro_das_Armadas).jpg"
      },
      {
        file: "media/ep06/webiga-shabeelle-ajuuraan.jpg",
        type: "photo",
        caption: {
          en: "Irrigation along the Shabelle river, seen from the International Space Station: the land of the Ajuran",
          so: "Waraab ku teedsan webiga Shabeelle, oo laga sawiray Saldhigga Hawada Sare: dhulkii Ajuuraan"
        },
        credit: { en: "ISS Expedition 27 crew · Wikimedia Commons (public domain)", so: "ISS Expedition 27 crew · Wikimedia Commons (hanti guud)" },
        link: "https://commons.wikimedia.org/wiki/File:Irrigation_along_the_Shebelle_River.JPG"
      },
      {
        file: "media/ep06/banaadir-coast-map.jpg",
        type: "map",
        caption: {
          en: "The Benadir coast: from bandar, a port town, to Benadir; Mogadishu, Merca and Brava, and Warsheikh, added later",
          so: "Xeebta Banaadir: laga soo bilaabo bandar (magaalo deked leh) illaa Banaadir; Muqdisho, Marka iyo Baraawe, iyo Warsheekh oo markii danbe lagu daray"
        },
        credit: { en: "Madasha Miyir (map made for the series)", so: "Madasha Miyir (khariidad loo sameeyay taxanaha)" }
      },
      {
        file: "media/ep06/migrant-waves-map.jpg",
        type: "map",
        caption: {
          en: "The waves of migrants to the Benadir coast: the Julanda of Oman, the Zaydis of Kufa, the brothers of al-Ahsa and the Shirazis (routes are approximate)",
          so: "Mawjadihii muhaajiriinta ee xeebta Banaadir: reer Julandi ee Cumaan, Saydiyiinta Kuufa, walaalaha reer Axsaa iyo Shiiraaziyiinta (wadooyinku waa qiyaas)"
        },
        credit: { en: "Madasha Miyir (map made for the series)", so: "Madasha Miyir (khariidad loo sameeyay taxanaha)" }
      },
      {
        file: "media/ep06/ibn-battuta-journey-map.jpg",
        type: "map",
        caption: {
          en: "Ibn Battuta's journey along the coast in 1331: Aden, Zeila, Mogadishu, Mombasa and Kilwa (route approximate)",
          so: "Socdaalkii Ibnu Batuuta ee xeebta 1331: Cadan, Saylac, Muqdisho, Mombasa iyo Kilwa (waddadu waa qiyaas)"
        },
        credit: { en: "Madasha Miyir (map made for the series)", so: "Madasha Miyir (khariidad loo sameeyay taxanaha)" }
      },
      {
        file: "media/ep06/mongol-storm-map.jpg",
        type: "map",
        caption: {
          en: "The Mongol storm: from Mongolia (1206) to Baghdad (1258) and 'Ayn Jalut (1260), and the refugees who reached Benadir",
          so: "Duufaantii Tataarka: laga soo bilaabo Mangooliya (1206) illaa Baqdaad (1258) iyo Cayn Jaaluut (1260), iyo qaxootigii gaaray Banaadir"
        },
        credit: { en: "Madasha Miyir (map made for the series)", so: "Madasha Miyir (khariidad loo sameeyay taxanaha)" }
      }
    ]
  },
  9: {
    video: "",
    pictures: [
      {"file": "media/ep09/stelae-aksum.jpg", "type": "photo", "caption": {"en": "The stelae of Aksum", "so": "Taallooyinka dhagaxa ah ee Aksum"}, "credit": {"en": "Rod Waddington from Kergunyah, Australia · CC BY-SA 2.0 · Wikimedia Commons", "so": "Rod Waddington from Kergunyah, Australia · CC BY-SA 2.0 · Wikimedia Commons"}, "link": "https://commons.wikimedia.org/wiki/File:Stelae,_Aksum_(8140296506).jpg"},
      {"file": "media/ep09/lalibela-bete-giyorgis.webp", "type": "photo", "caption": {"en": "The rock-cut church of St George (Bete Giyorgis) at Lalibela", "so": "Kaniisadda dhagaxa laga qoday ee Bete Giyorgis, Lalibela"}, "credit": {"en": "Bernard Gagnon · CC BY-SA 3.0 · Wikimedia Commons", "so": "Bernard Gagnon · CC BY-SA 3.0 · Wikimedia Commons"}, "link": "https://commons.wikimedia.org/wiki/File:Bete_Giyorgis_01.jpg"}
    ]
  },

  10: {
    video: "",
    pictures: [
      {"file": "media/ep10/zeila-ruins.webp", "type": "photo", "caption": {"en": "Ruins in Zeila", "so": "Burburka Seylac"}, "credit": {"en": "Zeila Adal · CC BY 4.0 · Wikimedia Commons", "so": "Zeila Adal · CC BY 4.0 · Wikimedia Commons"}, "link": "https://commons.wikimedia.org/wiki/File:Ruins_of_Zeila.jpg"},
      {"file": "media/ep10/saad-ad-din-island.jpg", "type": "photo", "caption": {"en": "Sa'ad ad-Din island, off Zeila", "so": "Jasiiradda Sacadiin, oo u dhow Seylac"}, "credit": {"en": "Government of Somaliland · Public domain · Wikimedia Commons", "so": "Government of Somaliland · Hanti guud (public domain) · Wikimedia Commons"}, "link": "https://commons.wikimedia.org/wiki/File:Sacadin.jpg"}
    ]
  },

  11: {
    video: "",
    pictures: [
      {"file": "media/ep11/vasco-da-gama-portrait.webp", "type": "photo", "caption": {"en": "Portrait of Vasco da Gama, painted around 1525", "so": "Sawirka Vasco da Gama, oo la sawiray qiyaastii 1525"}, "credit": {"en": "Sailko · CC BY 3.0 · Wikimedia Commons", "so": "Sailko · CC BY 3.0 · Wikimedia Commons"}, "link": "https://commons.wikimedia.org/wiki/File:Ignoto_portoghese,_ritratto_di_un_cavaliere_dell%27ordine_di_cristo,_1525-50_ca._02.jpg"}
    ]
  },

  12: {
    video: "",
    pictures: [
      {"file": "media/ep12/adal-1540-map.webp", "type": "map", "caption": {"en": "The Adal Sultanate after Imam Ahmed's conquests in the 1530s (map based on Richard Pankhurst)", "so": "Saldanadda Cadal kadib qabsashadii Imaam Axmed 1530-meeyadii (khariidad ku salaysan Richard Pankhurst)"}, "credit": {"en": "محرر البوق · CC BY-SA 4.0 · Wikimedia Commons", "so": "محرر البوق · CC BY-SA 4.0 · Wikimedia Commons"}, "link": "https://commons.wikimedia.org/wiki/File:Map_of_the_Adal_Sultanate_(1540).svg"},
      {"file": "media/ep12/lake-tana.jpg", "type": "photo", "caption": {"en": "Lake Tana, which Imam Ahmed's forces reached in 1537", "so": "Harada Taana, oo ciidamada Imaam Axmed gaareen 1537"}, "credit": {"en": "Cooperazione · CC BY-SA 4.0 · Wikimedia Commons", "so": "Cooperazione · CC BY-SA 4.0 · Wikimedia Commons"}, "link": "https://commons.wikimedia.org/wiki/File:16_lago_Tana_Etiopia.JPG"}
    ]
  },

  14: {
    video: "",
    pictures: [
      {"file": "media/ep14/bardheere.webp", "type": "photo", "caption": {"en": "A street in Bardheere", "so": "Waddo ku taal Baardheere"}, "credit": {"en": "Baardheere (English Wikipedia) · Public domain · Wikimedia Commons", "so": "Baardheere (English Wikipedia) · Hanti guud (public domain) · Wikimedia Commons"}, "link": "https://commons.wikimedia.org/wiki/File:Bardera_arc.jpg"}
    ]
  },

  16: {
    video: "",
    pictures: [
      {"file": "media/ep16/sultan-barghash.jpg", "type": "photo", "caption": {"en": "Barghash bin Said, Sultan of Zanzibar", "so": "Barqash bin Saciid, Suldaanka Sinjibaar"}, "credit": {"en": "Maull & Co · Public domain · Wikimedia Commons", "so": "Maull & Co · Hanti guud (public domain) · Wikimedia Commons"}, "link": "https://commons.wikimedia.org/wiki/File:Barghash_bin_Said,_Sultan_of_Zanzibar,_1837-88_RMG_RT1385_(cropped).jpg"}
    ]
  },

  19: {
    video: "",
    pictures: [
      {"file": "media/ep19/obock-1885.webp", "type": "photo", "caption": {"en": "Obock around 1885", "so": "Obokh qiyaastii 1885"}, "credit": {"en": "Unknown photographer · Public domain · Wikimedia Commons", "so": "Unknown photographer · Hanti guud (public domain) · Wikimedia Commons"}, "link": "https://commons.wikimedia.org/wiki/File:Obock_coal_depot_mid-1880s.png"},
      {"file": "media/ep19/dire-dawa-station.jpg", "type": "photo", "caption": {"en": "A station of the Djibouti–Ethiopia railway, at Dire Dawa", "so": "Saldhig ka mid ah tareenka Jabuuti–Itoobiya, ee Dire Dawa"}, "credit": {"en": "A. Davey · CC BY 2.0 · Wikimedia Commons", "so": "A. Davey · CC BY 2.0 · Wikimedia Commons"}, "link": "https://commons.wikimedia.org/wiki/File:Djibouti_-_Ethiopia_Railway_Station,_Dire_Dawa,_Ethiopia.jpg"},
      {"file": "media/ep19/red-sea-claims-1885.jpg", "type": "map", "caption": {"en": "European territorial claims on the coasts of the Red Sea, 1885", "so": "Sheegashooyinka dhulka ee reer Yurub ee xeebaha Badda Cas, 1885"}, "credit": {"en": "Sir William Rawson (1812-1899) · Public domain · Wikimedia Commons", "so": "Sir William Rawson (1812-1899) · Hanti guud (public domain) · Wikimedia Commons"}, "link": "https://commons.wikimedia.org/wiki/File:European_territorial_claims_on_the_coasts_of_the_Red_Sea_1885.jpg"}
    ]
  },

  20: {
    video: "",
    pictures: [
      {"file": "media/ep20/adwa-painting.webp", "type": "photo", "caption": {"en": "An Ethiopian painting of the Battle of Adwa, 1896", "so": "Sawir Itoobiyaan ah oo muujinaya dagaalkii Cadwa, 1896"}, "credit": {"en": "Unknown artist · CC BY-SA 4.0 · Wikimedia Commons", "so": "Unknown artist · CC BY-SA 4.0 · Wikimedia Commons"}, "link": "https://commons.wikimedia.org/wiki/File:Ethiopian_painting,_Battle_of_Adwa,_1896.jpg"}
    ]
  },

  25: {
    video: "",
    pictures: [
      {"file": "media/ep25/de-vecchi.webp", "type": "photo", "caption": {"en": "Cesare Maria De Vecchi, Governor of Italian Somaliland", "so": "Cesare Maria De Vecchi, guddoomiyihii Soomaaliyadii Talyaaniga"}, "credit": {"en": "Unknown author · Public domain · Wikimedia Commons", "so": "Unknown author · Hanti guud (public domain) · Wikimedia Commons"}, "link": "https://commons.wikimedia.org/wiki/File:Cesare_Maria_De_Vecchi1.jpg"},
      {"file": "media/ep25/sultan-ali-yusuf-kenadid.jpg", "type": "photo", "caption": {"en": "Sultan Ali Yusuf Kenadid of Hobyo", "so": "Suldaan Cali Yuusuf Keenadiid ee Hobyo"}, "credit": {"en": "Unknown author · Public domain · Wikimedia Commons", "so": "Unknown author · Hanti guud (public domain) · Wikimedia Commons"}, "link": "https://commons.wikimedia.org/wiki/File:Sultan_Ali_Yusuf_Kenadid.jpg"}
    ]
  },

  17: {
    video: "",
    pictures: [
      {"file": "media/ep17/capture-of-aden-1839.jpg", "type": "photo", "caption": {"en": "The capture of Aden, 1839: \"The landing\", painted by Captain J. S. Rundle, who took part", "so": "Qabsashadii Cadan 1839: \"Degitaankii\", uu sawiray Kabtan J. S. Rundle oo ka qayb galay"}, "credit": {"en": "Joseph Sparkhall Rundle (postcard) · Public domain · Wikimedia Commons", "so": "Joseph Sparkhall Rundle (postcard) · Hanti guud (public domain) · Wikimedia Commons"}, "link": "https://commons.wikimedia.org/wiki/File:Capture_of_Aden_1839_%22The_landing%22.jpg"}
    ]
  },

  24: {
    video: "",
    pictures: [
      {"file": "media/ep24/oltre-giuba-stamp-1925.webp", "type": "photo", "caption": {"en": "A 1925 stamp of Oltre Giuba (Jubaland under Italy)", "so": "Shaambad 1925 ah oo ah Oltre Giuba (Jubaland markii Talyaanigu xukumay)"}, "credit": {"en": "Government of Italy · Public domain · Wikimedia Commons", "so": "Government of Italy · Hanti guud (public domain) · Wikimedia Commons"}, "link": "https://commons.wikimedia.org/wiki/File:Oltre_Giuba_1925_Sc1.jpg"}
    ]
  },

  27: {
    video: "",
    pictures: [
      {"file": "media/ep27/kar-mogadishu-1941.webp", "type": "photo", "caption": {"en": "Soldiers of the King's African Rifles parading in Mogadishu, 1941", "so": "Askar ka tirsan King's African Rifles oo dhoolatus ku samaynaya Muqdisho, 1941"}, "credit": {"en": "William Henry Rogers · Public domain · Wikimedia Commons", "so": "William Henry Rogers · Hanti guud (public domain) · Wikimedia Commons"}, "link": "https://commons.wikimedia.org/wiki/File:C_coy_7th_bn_KAR.png"}
    ]
  }

};
