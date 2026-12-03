importScripts("https://storage.googleapis.com/workbox-cdn/releases/6.2.0/workbox-sw.js");

const {registerRoute, setCatchHandler} = workbox.routing;
const {CacheFirst, NetworkFirst, StaleWhileRevalidate} = workbox.strategies;
const {CacheableResponsePlugin} = workbox.cacheableResponse;
const {ExpirationPlugin} = workbox.expiration;
const {PrecacheController, PrecacheRoute, cleanupOutdatedCaches} = workbox.precaching;

self.skipWaiting();
workbox.core.clientsClaim();

const DAY = 24 * 60 * 60; // in seconds
const precache = new PrecacheController();
precache.addToCacheList([{"url":"Advanced-options-DxeUOEDW.js","revision":"c690a202"},{"url":"Assistant-EyBgn0Wh.js","revision":"0718772c"},{"url":"Battle-Simulator-i-FHamqd.js","revision":"91b73757"},{"url":"Changelog-ik3ZbwQL.js","revision":"48805add"},{"url":"Chronicle-BvRaB1Iz.js","revision":"65377401"},{"url":"Coastline-Editor-Bm7KFlWw.js","revision":"974602d0"},{"url":"Culture-sets-oduH_LM7.js","revision":"064f8faa"},{"url":"Culture-types-7rOSwQCu.js","revision":"9e7c81d9"},{"url":"Data-import-BS4L0z5R.js","revision":"42b1cf01"},{"url":"Dependencies-CNvYzxcl.js","revision":"b42a8bc5"},{"url":"Development-BN-b-y2l.js","revision":"ee55bc15"},{"url":"Dropbox-sdk.min-UGaBgXJl.js","revision":"662a9b2a"},{"url":"Economy-CnoDJDYl.js","revision":"19d89eda"},{"url":"Emblems-CwG4W3zg.js","revision":"d09743e1"},{"url":"GIS-data-export-BC98XCp8.js","revision":"a0decc22"},{"url":"Geographical-Features-Overview-CdHvki_h.js","revision":"81fba08e"},{"url":"Goods-spread-functions-CsPG_hhz.js","revision":"264f297b"},{"url":"Heightmap-customization-B6sq7zDt.js","revision":"4e70e91b"},{"url":"Heightmap-image-overlay-DrFCjdsw.js","revision":"7d01eb38"},{"url":"Heightmap-template-editor-Dy3ZRcdZ.js","revision":"1fd8642f"},{"url":"Home-BX1PZHZx.js","revision":"b0d00169"},{"url":"Hotkeys-ZR8e0fzd.js","revision":"fce4bb43"},{"url":"Icons-BkM6eRZn.js","revision":"bf9cb478"},{"url":"Install-with-Nix-DyyKMmMl.js","revision":"2a9164a2"},{"url":"Journeys-CYRbQVdj.js","revision":"623b0f17"},{"url":"Knowledge Base-T-d7XikP.js","revision":"7666572d"},{"url":"Map-embellishments-Ds6n3Van.js","revision":"fa7c2f5e"},{"url":"Markers-PNqdas2L.js","revision":"bbb34abc"},{"url":"Military-Forces-DaSHZxiS.js","revision":"24d067d1"},{"url":"Names-D300BMUI.js","revision":"8369baaa"},{"url":"Ollama-text-generation-DP-WeU7w.js","revision":"b66b6c62"},{"url":"Omnibar-xZanHWOb.js","revision":"66fbe327"},{"url":"Performance-settings-DguNxvMG.js","revision":"5190a498"},{"url":"Policy-CQh8hApH.js","revision":"370f3c8f"},{"url":"Q_A-cMf8M3Gq.js","revision":"3edca12e"},{"url":"Quick-Start-Tutorial-BrewJwqQ.js","revision":"6a4e65e8"},{"url":"Reporting-bugs-and-ideas-CJDEmQvV.js","revision":"205507ae"},{"url":"River-Editor-DOlQCgfO.js","revision":"668a799d"},{"url":"Run-FMG-locally-DCjn9mNi.js","revision":"0677e9d0"},{"url":"Scale-and-distance-asbAKBP5.js","revision":"bd902a4f"},{"url":"URL-parameters-Bbj7Po6E.js","revision":"69bcd904"},{"url":"User-Interface-BBvNuQjL.js","revision":"adde9fe4"},{"url":"Working-offline-BjcPaP9y.js","revision":"0f8eb060"},{"url":"Wrap-Tool-CvixOv1C.js","revision":"db37eaea"},{"url":"_Footer-CoCNk46l.js","revision":"6bcf9a6f"},{"url":"added-labels-YaN-H7xo.js","revision":"56cf2576"},{"url":"af-BrZW_gpV.js","revision":"e27d6cb7"},{"url":"ai-generator-BL1VyTgm.js","revision":"edb0aacd"},{"url":"amazigh-c2ePpwi2.js","revision":"b91f4956"},{"url":"annex-mode-B5VVkXKB.js","revision":"1fa45c6f"},{"url":"app-DRbdg5Qe.js","revision":"2bc55cfc"},{"url":"app-offer-SmEjeZxe.js","revision":"bf96f70b"},{"url":"arabic-_qk2vfJW.js","revision":"5559882f"},{"url":"arachnid-CH_Qq1Ln.js","revision":"f75501b9"},{"url":"armenian-DAihfwDo.js","revision":"3ce336c1"},{"url":"assistant-BWtHDxcJ.js","revision":"f249421c"},{"url":"auto-update-CEwAHRiI.js","revision":"eb48754e"},{"url":"axis-ChvWZg1j.js","revision":"6100f9ad"},{"url":"basque-BL33kQf_.js","revision":"665b12c5"},{"url":"battle-screen-CMIME_au.js","revision":"da973741"},{"url":"battle-site-DCslqXt_.js","revision":"45f302f1"},{"url":"be-COvHPsKM.js","revision":"a76b3f5a"},{"url":"bg-DLxUP6Ne.js","revision":"fbc2cd9e"},{"url":"biomes-editor-Cgf3nO55.js","revision":"a22d6026"},{"url":"biomes-generator-N9IGW6pt.js","revision":"283d6d0e"},{"url":"bn-6NWjld2U.js","revision":"71319f4c"},{"url":"browser-saves-BTPJiafo.js","revision":"01890381"},{"url":"brush-circle-CqYv3chH.js","revision":"3c6b3431"},{"url":"brush-utils-B5xtY9tr.js","revision":"da893237"},{"url":"burg-creator-BhgISc_j.js","revision":"405d3eaf"},{"url":"burg-economy-overview-5PrysAjn.js","revision":"e8fb63c4"},{"url":"burg-editor-CmhweZEn.js","revision":"907cbdd3"},{"url":"burg-group-editor-CDE7wqU0.js","revision":"a139c545"},{"url":"burgs-overview-waMByfZc.js","revision":"0492a909"},{"url":"cantonese-Bq1aM6JU.js","revision":"920bb49b"},{"url":"canvas-B9T9kq8N.js","revision":"86eb9592"},{"url":"castillian-BwhjOxFc.js","revision":"f2551a83"},{"url":"celestial-t8rfiTuy.js","revision":"86222fa7"},{"url":"cell-info-CDwLxCpt.js","revision":"fc786157"},{"url":"charges-XaoNl-VI.js","revision":"70b970c3"},{"url":"charts-overview-C0NiNRHf.js","revision":"1915f929"},{"url":"chinese-DocAyhvZ.js","revision":"f4c2fc20"},{"url":"chronicle-D3Ro05Ih.js","revision":"396dd44d"},{"url":"chronicle-record-editor-ZechVXXz.js","revision":"bdaa28f4"},{"url":"cloud-BSf2zb3L.js","revision":"e8876fda"},{"url":"coastline-editor-CXjf-3Ad.js","revision":"e60efbb9"},{"url":"color-picker-D3h2UsCV.js","revision":"e9fd9483"},{"url":"color-utils-WXTirorG.js","revision":"639aa3ae"},{"url":"compare-prices-TlR_7F5A.js","revision":"5061f679"},{"url":"configuration-B0gI0wBd.js","revision":"b6d39c04"},{"url":"connection-c9eB6fhm.js","revision":"0c0d02e0"},{"url":"constant-CUk6ox2a.js","revision":"1abf13b6"},{"url":"context-menu-BI_vG8bQ.js","revision":"cd8b8c16"},{"url":"controllers-NJDjIYWt.js","revision":"4114dde8"},{"url":"controls-Dk7iOozk.js","revision":"1ee08ff8"},{"url":"cs-BeTj9CWJ.js","revision":"00712622"},{"url":"csv-BIk37V5S.js","revision":"9fdc1837"},{"url":"csv-upload-DImrDaDB.js","revision":"538d29a9"},{"url":"cultures-editor-PECKY4bw.js","revision":"a5751f20"},{"url":"da-2Xzuq3fL.js","revision":"c8e53702"},{"url":"dark-elven-C8CIGdUc.js","revision":"f2a097c7"},{"url":"data-model-BpENbEbv.js","revision":"1458dc29"},{"url":"de-DilTa2nf.js","revision":"fd14da3a"},{"url":"development-editor-C0AGjoi5.js","revision":"e4ffc4d9"},{"url":"development-overlay-CPN837yq.js","revision":"9e590566"},{"url":"development-view-Cz-bWGsV.js","revision":"140d2a20"},{"url":"dialog-BN3orRyU.js","revision":"4b0d6e61"},{"url":"diplomacy-BcODlefG.js","revision":"3df8b98a"},{"url":"diplomacy-editor-CbLKyQud.js","revision":"889a7073"},{"url":"diplomacy-overview-CqwuQgqg.js","revision":"3fda5ba7"},{"url":"divisions-yddbEqou.js","revision":"c211cf51"},{"url":"dothraki-DXp_MqGh.js","revision":"68158dd5"},{"url":"dovahzul-ZZRJF9Jb.js","revision":"d450175a"},{"url":"drag-BXCN7TKi.js","revision":"d3046063"},{"url":"draw-heightmap-DCg0BCmL.js","revision":"a4551704"},{"url":"drawability-DB-r3Q1K.js","revision":"9b2bd638"},{"url":"dropbox.html","revision":"f77bfd7c"},{"url":"dutch-CT0ZZ0qs.js","revision":"36653e6b"},{"url":"dwarven-BT3kr8Tc.js","revision":"695ed1a0"},{"url":"economy-overview-BD7AZkn3.js","revision":"ef0f0c28"},{"url":"economy-view-B9Kkw_Wu.js","revision":"7193f614"},{"url":"effects-D5R6ka1Z.js","revision":"0e4c3a53"},{"url":"egyptian-DmQGSTN6.js","revision":"ffaa3229"},{"url":"el-B4wesza8.js","revision":"fc2b08ad"},{"url":"elevation-profile-CoCKbg9y.js","revision":"36d649f9"},{"url":"emblem-image-DgLoclGO.js","revision":"a794c2f9"},{"url":"emblems-editor-DGofBewp.js","revision":"4ea343cc"},{"url":"english-am4XVhGu.js","revision":"dab1b4fd"},{"url":"environment-BDBII_BV.js","revision":"b689f5f0"},{"url":"eras-editor-BInj_u4V.js","revision":"578d5e96"},{"url":"es-CGfuH41v.js","revision":"af3d0621"},{"url":"ethiopic-BOKJr-7v.js","revision":"2649aec7"},{"url":"export-DYr4vb1m.js","revision":"1e810149"},{"url":"export-json-DAu6GJ2w.js","revision":"4381cbae"},{"url":"features-overview-N92uImAZ.js","revision":"c3ed12bc"},{"url":"file-name-B95gRTjS.js","revision":"b656d430"},{"url":"finnic-DEqUWNyf.js","revision":"8a759fe2"},{"url":"fonts-CLJiPjxi.js","revision":"d8b28ccd"},{"url":"fr-BGRJUpac.js","revision":"fa873860"},{"url":"french-uYnEWd5J.js","revision":"df9d538b"},{"url":"gaelic-xbI4A4HB.js","revision":"411717b2"},{"url":"gaulish-CVAUI7B9.js","revision":"d311797c"},{"url":"georgian-nqDdSGPc.js","revision":"653396a5"},{"url":"german-DqXUUn2s.js","revision":"30651d9b"},{"url":"giant-DqZg2H_y.js","revision":"270403fe"},{"url":"gifenc-DhA5Jr1n.js","revision":"63236564"},{"url":"gnome-ChitPYo2.js","revision":"3b9fde00"},{"url":"goblin-Or2MnIUt.js","revision":"13b400a2"},{"url":"good-editor-DA8RukuE.js","revision":"a2dbe3a9"},{"url":"goods-distribution-editor-CzPW6Oyw.js","revision":"88a7cd12"},{"url":"goods-editor-D7XQes8b.js","revision":"3f389a3a"},{"url":"gothic-xWttlWi0.js","revision":"95a2c0d6"},{"url":"graph-override-Wwq8NkAd.js","revision":"3e158de8"},{"url":"greek-9WjB2XFM.js","revision":"e336521f"},{"url":"halfling-C3kHGh9U.js","revision":"2d137b42"},{"url":"hawaiian-C6BMCrKP.js","revision":"47c43ebe"},{"url":"header-BbMfhoGr.jpg","revision":"d1d09829"},{"url":"heightmap-editor-CN1iJ_3U.js","revision":"0b527787"},{"url":"heightmap-generator-CXMxQZZq.js","revision":"86684825"},{"url":"heightmap-selection-k4PqCT-Y.js","revision":"ad2d0eb1"},{"url":"heightmaps/africa-centric.png","revision":"5983b84f"},{"url":"heightmaps/arabia.png","revision":"60e4b200"},{"url":"heightmaps/atlantics.png","revision":"297ee191"},{"url":"heightmaps/britain.png","revision":"184d3e92"},{"url":"heightmaps/caribbean.png","revision":"e3a7f190"},{"url":"heightmaps/east-asia.png","revision":"7a7cc7e1"},{"url":"heightmaps/eurasia.png","revision":"b39d203b"},{"url":"heightmaps/europe-accented.png","revision":"e83ef22a"},{"url":"heightmaps/europe-and-central-asia.png","revision":"a78319b6"},{"url":"heightmaps/europe-central.png","revision":"28f7f5f5"},{"url":"heightmaps/europe-north.png","revision":"5c75687a"},{"url":"heightmaps/europe.png","revision":"7f7debbe"},{"url":"heightmaps/greenland.png","revision":"403c79ec"},{"url":"heightmaps/hellenica.png","revision":"a26c47fe"},{"url":"heightmaps/iceland.png","revision":"9e6b3932"},{"url":"heightmaps/import-rules.txt","revision":"717d7d5b"},{"url":"heightmaps/indian-ocean.png","revision":"0fde55cb"},{"url":"heightmaps/mediterranean-sea.png","revision":"da56ae5f"},{"url":"heightmaps/middle-east.png","revision":"f7764042"},{"url":"heightmaps/north-america.png","revision":"a34787a2"},{"url":"heightmaps/us-centric.png","revision":"8f491da6"},{"url":"heightmaps/us-mainland.png","revision":"4d5b9521"},{"url":"heightmaps/world-from-pacific.png","revision":"64a9b798"},{"url":"heightmaps/world.png","revision":"71e82ef4"},{"url":"hi-Dv89ZKxb.js","revision":"9250c9f1"},{"url":"hierarchy-tree-DmxOVxj2.js","revision":"dabca8ba"},{"url":"highlight-DyxbT3Zr.js","revision":"db2cf9fe"},{"url":"highlighting-CdyF2EFP.js","revision":"267a74ae"},{"url":"hindustani-DLk4vBWU.js","revision":"71945cb9"},{"url":"hu-Aucnq6BM.js","revision":"e60fa790"},{"url":"human-generic-BsLZEjTk.js","revision":"46e3e810"},{"url":"hungarian-BbhjvegS.js","revision":"588cffdf"},{"url":"ice-editor-kybLQfFu.js","revision":"115d6128"},{"url":"ice-generator-B_-qCp06.js","revision":"1c30b091"},{"url":"icon-picker-WwZu0L16.js","revision":"d0e7d247"},{"url":"icons-archive-DR9gM26f.js","revision":"0957d325"},{"url":"icons-burgs-ReBU_fvu.js","revision":"092a3ad5"},{"url":"icons-charges-agriculture-BkSBg_f6.js","revision":"19f0d99f"},{"url":"icons-charges-architecture-B6c1gnbZ.js","revision":"0777f472"},{"url":"icons-charges-arms-MHy39wx7.js","revision":"f08258d1"},{"url":"icons-charges-beastHeads-nljepei1.js","revision":"0ea79c2c"},{"url":"icons-charges-beasts-BJIBbmh6.js","revision":"dd66b3a1"},{"url":"icons-charges-birds-BR1O6XNf.js","revision":"2d1a4c38"},{"url":"icons-charges-bodyparts-Bek01AVe.js","revision":"904e8f73"},{"url":"icons-charges-bugs-wwzDs9Zt.js","revision":"10044536"},{"url":"icons-charges-conventional-B1h0IKUV.js","revision":"4f7f02bd"},{"url":"icons-charges-crosses-DvoLrs4k.js","revision":"74995521"},{"url":"icons-charges-fantastic-CPjyu_wB.js","revision":"977b3991"},{"url":"icons-charges-fishes-i_9RlJZd.js","revision":"93f208a7"},{"url":"icons-charges-miscellaneous-aiWaz9Fc.js","revision":"0f6c6f47"},{"url":"icons-charges-molluscs-C1P6pZ7O.js","revision":"eb03a9e9"},{"url":"icons-charges-ornaments-BIVHdTrq.js","revision":"a0b6e89f"},{"url":"icons-charges-people-CCNS8tEr.js","revision":"2a6917cf"},{"url":"icons-charges-plants-COpZoa6_.js","revision":"69a07de3"},{"url":"icons-charges-reptiles-BuoBB69G.js","revision":"dbb20fff"},{"url":"icons-charges-seafaring-BeYFjgok.js","revision":"ee8f3c0f"},{"url":"icons-charges-tools-D6ZR0Kb1.js","revision":"5e3b0920"},{"url":"icons-goods-BaT7RnvY.js","revision":"8859bbc5"},{"url":"icons-ports-C3vqFXcU.js","revision":"5e981a40"},{"url":"icons-relief-colored-Buf_LRYD.js","revision":"26502bc4"},{"url":"icons-relief-gray-DOBSOXRD.js","revision":"bb498b0d"},{"url":"icons-relief-illustrated-Cgy8warU.js","revision":"87f49af5"},{"url":"icons-relief-simple-Z6-zpwYe.js","revision":"fc9df39d"},{"url":"icons-relief-stickers-DJ9Ev8_D.js","revision":"97c104c2"},{"url":"id-DIkfDtxN.js","revision":"aae85f69"},{"url":"images/Discord.png","revision":"c286fac8"},{"url":"images/Facebook.png","revision":"d8f6fd63"},{"url":"images/Pinterest.png","revision":"8180482a"},{"url":"images/Reddit.png","revision":"1d9fb4c9"},{"url":"images/Twitter.png","revision":"3d4be405"},{"url":"images/icons/favicon-16x16.png","revision":"ef1dc52c"},{"url":"images/icons/favicon-32x32.png","revision":"85b2ed24"},{"url":"images/icons/icon_x512.png","revision":"96db41ec"},{"url":"images/icons/maskable_icon_x128.png","revision":"43deca06"},{"url":"images/icons/maskable_icon_x192.png","revision":"8df7457d"},{"url":"images/icons/maskable_icon_x384.png","revision":"29269c99"},{"url":"images/icons/maskable_icon_x512.png","revision":"a4549048"},{"url":"images/kiwiroo.png","revision":"61f54115"},{"url":"images/markers/ship.svg","revision":"2ab0488f"},{"url":"images/markers/wagon.svg","revision":"b886e64e"},{"url":"images/pattern1.png","revision":"5bed361c"},{"url":"images/pattern2.png","revision":"f0940ccd"},{"url":"images/pattern3.png","revision":"e17a59c5"},{"url":"images/pattern4.png","revision":"4c29905f"},{"url":"images/pattern5.png","revision":"27767e4b"},{"url":"images/pattern6.png","revision":"54e9be30"},{"url":"images/preview.png","revision":"d30e01fe"},{"url":"images/style-presets/ancient.avif","revision":"1f8ce67c"},{"url":"images/style-presets/atlas.avif","revision":"8c4871c4"},{"url":"images/style-presets/cinderwood.avif","revision":"c24dd37c"},{"url":"images/style-presets/clean.avif","revision":"c4cccc45"},{"url":"images/style-presets/cyberpunk.avif","revision":"48b0c56e"},{"url":"images/style-presets/darkSeas.avif","revision":"44b7954c"},{"url":"images/style-presets/default.avif","revision":"347a7e43"},{"url":"images/style-presets/frostbite.avif","revision":"bbbbaeef"},{"url":"images/style-presets/gloom.avif","revision":"0ab45eb3"},{"url":"images/style-presets/ink.avif","revision":"b622b205"},{"url":"images/style-presets/light.avif","revision":"7196d45a"},{"url":"images/style-presets/monochrome.avif","revision":"39b3cdd1"},{"url":"images/style-presets/night.avif","revision":"8d13e517"},{"url":"images/style-presets/pale.avif","revision":"6827632a"},{"url":"images/style-presets/watercolor.avif","revision":"e0c90db2"},{"url":"images/textures/antique-big.jpg","revision":"e018ce4b"},{"url":"images/textures/antique-small.jpg","revision":"18ebde80"},{"url":"images/textures/folded-paper-big.jpg","revision":"eb156d1b"},{"url":"images/textures/folded-paper-small.jpg","revision":"d4588330"},{"url":"images/textures/gray-paper.jpg","revision":"79d3e355"},{"url":"images/textures/iran-small.jpg","revision":"7a2c9c37"},{"url":"images/textures/marble-big.jpg","revision":"264f0ff8"},{"url":"images/textures/marble-blue-big.jpg","revision":"85017608"},{"url":"images/textures/marble-blue-small.jpg","revision":"7aa3717b"},{"url":"images/textures/marble-small.jpg","revision":"062aabd9"},{"url":"images/textures/mars-big.jpg","revision":"e835a07b"},{"url":"images/textures/mars-small.jpg","revision":"6cefbda7"},{"url":"images/textures/mauritania-small.jpg","revision":"8886930b"},{"url":"images/textures/mercury-big.jpg","revision":"1603b5c7"},{"url":"images/textures/mercury-small.jpg","revision":"334fbff6"},{"url":"images/textures/ocean.jpg","revision":"4fc82bfc"},{"url":"images/textures/pergamena-small.jpg","revision":"eeb50ab4"},{"url":"images/textures/plaster.jpg","revision":"0094ce95"},{"url":"images/textures/soiled-paper-vertical.png","revision":"0b33f76d"},{"url":"images/textures/soiled-paper.jpg","revision":"af3e72ba"},{"url":"images/textures/spain-small.jpg","revision":"c7fdf23d"},{"url":"images/textures/timbercut-big.jpg","revision":"1f009d0e"},{"url":"images/textures/timbercut-small.jpg","revision":"93c12f56"},{"url":"images/waves.png","revision":"d6665b72"},{"url":"images/whitecaps.png","revision":"02c85e61"},{"url":"index-B8E37wA2.js","revision":"60799958"},{"url":"index-DVyMuw5p.css","revision":"543d903b"},{"url":"index.html","revision":"3d36b28f"},{"url":"infernal-CpzGnCWh.js","revision":"c950c5d2"},{"url":"inuit-DtIBOKHY.js","revision":"c3e75f2a"},{"url":"iranian-Bftupqx9.js","revision":"134a33a8"},{"url":"iroquoian-CRb5Guy3.js","revision":"684ad703"},{"url":"isoline-fills-DwzSIerx.js","revision":"0ba114cf"},{"url":"it-hKkW2b9H.js","revision":"32a6e209"},{"url":"italian-DEAMQ2JN.js","revision":"7ca30f08"},{"url":"ja-5PoOSg-9.js","revision":"2a287ed5"},{"url":"japanese-VHLA14JE.js","revision":"a7db3588"},{"url":"journey-editor-fK-1OXQb.js","revision":"c8f2439c"},{"url":"journey-travel-Dq603Z-N.js","revision":"b6c1cb9c"},{"url":"journeys-generator-DX6OncLF.js","revision":"d39c288b"},{"url":"journeys-overview-M74xOepu.js","revision":"21b6adb8"},{"url":"jszip.min-DHI56sS5.js","revision":"550a01ac"},{"url":"karnataka-B98TjwrK.js","revision":"274962f5"},{"url":"khmer-B8PQvpAA.js","revision":"146d5303"},{"url":"ko-DIBv-H-y.js","revision":"10d5abb8"},{"url":"korean-D8bg2oPh.js","revision":"d43b6860"},{"url":"label-creator-BXQIUfKc.js","revision":"ccd8640b"},{"url":"labels-editor-l8TAnbmd.js","revision":"f6600f32"},{"url":"labels-group-editor-Chg6BXuq.js","revision":"33dd9fcc"},{"url":"labels-overview-N-tcHCEy.js","revision":"05f4b230"},{"url":"lakes-editor-CZeBz_Gq.js","revision":"5c3188d2"},{"url":"layers-XYyzdWve.js","revision":"34731108"},{"url":"layers-order-DxBGlrft.js","revision":"9ad1c097"},{"url":"levantine-Eg_kP9p9.js","revision":"e7e8c283"},{"url":"limitation-picker-Bi5qea5T.js","revision":"5057d8db"},{"url":"line-weights-DMXPYRDE.js","revision":"3eb2ea6e"},{"url":"linear-BU6AaHno.js","revision":"de25558c"},{"url":"lithuanian-UkEOwt_y.js","revision":"2bc17b60"},{"url":"load-Df9TK6a-.js","revision":"ec8ffcae"},{"url":"local-db-TeeI9UQv.js","revision":"63228df1"},{"url":"logger-mqc6L8RD.js","revision":"5e13678c"},{"url":"lore-editor-DfV-rHlQ.js","revision":"a1ecc13e"},{"url":"malay-Bes2ueEU.js","revision":"f54b9b27"},{"url":"manifest.webmanifest","revision":"b989c1f5"},{"url":"maori-Cr3MFa_F.js","revision":"ba0b56fa"},{"url":"map-brush-BWQZ3WcT.js","revision":"8bfd6acb"},{"url":"map-history-D7pG1XbF.js","revision":"225ec5f8"},{"url":"map-placement-4SNEap_C.js","revision":"f45c5cd0"},{"url":"map-restoration-C3hQKnWU.js","revision":"6017a583"},{"url":"markdown-CKLBkj6p.js","revision":"d0c2a7d9"},{"url":"marker-creator-Li45g6dR.js","revision":"ba3fe694"},{"url":"markers-editor-Dv-0Fo9Y.js","revision":"f21268fa"},{"url":"markers-in-radius-CJ6eVEMx.js","revision":"347333d7"},{"url":"markers-overview-k1qNRKC4.js","revision":"5cce8dd2"},{"url":"markers-settings-CmTiXMKa.js","revision":"27cbeb9e"},{"url":"market-deals-overview-DfTTCGnl.js","revision":"82785f16"},{"url":"market-overview-PesbM4zj.js","revision":"bb3da52a"},{"url":"markets-overview-CZ0TUSiL.js","revision":"e033a606"},{"url":"maya-DFS4x615.js","revision":"87f144f6"},{"url":"measurers-editor-DRxYtxaI.js","revision":"ffc7ad95"},{"url":"measurers-generator-DazKvylb.js","revision":"b5a6a570"},{"url":"mesopotamian-BtU0q4MZ.js","revision":"4d14ac1a"},{"url":"military-generator-C-a2n4sV.js","revision":"18e7c3d3"},{"url":"military-overview-C8VyteAS.js","revision":"f95aa16e"},{"url":"minimap-B6P8QjZU.js","revision":"71d036e8"},{"url":"mongolian-Db_uD1Pd.js","revision":"a196b9fc"},{"url":"nahuatl-NRIhwGpE.js","revision":"1c72bc22"},{"url":"name-concepts-B6wqJbI6.js","revision":"daa44d67"},{"url":"name-editor-BT_iAWzP.js","revision":"7286e3ab"},{"url":"name-patterns-DkQyZUMm.js","revision":"ded1f557"},{"url":"named-places-CVqXiBWC.js","revision":"44e3d291"},{"url":"namesbase-editor--dgqAhbf.js","revision":"1d29acf0"},{"url":"namesbase-file-_qG6exao.js","revision":"82223277"},{"url":"namesbases-overview-DqKgNItz.js","revision":"86f62aa0"},{"url":"navajo-DvMswPZa.js","revision":"58a0b5cf"},{"url":"nigerian-Cxf9C-7C.js","revision":"287a9c60"},{"url":"nl-BRloBvgB.js","revision":"0caeb190"},{"url":"node-utils-B_ltDMkX.js","revision":"2a13b18c"},{"url":"nordic-DMryaDVM.js","revision":"1caae068"},{"url":"notes-Db3JCS75.js","revision":"9d71c951"},{"url":"notes-editor-CbCQ-ndx.js","revision":"4d0ada56"},{"url":"notes-editor-DVB7LGv8.css","revision":"f77202e3"},{"url":"notices-D7fQ2RK_.js","revision":"5ea799d0"},{"url":"ojibwe-DX5MwWxl.js","revision":"4dc85898"},{"url":"omnibar-CtJdlOrB.js","revision":"71009e4c"},{"url":"options-model-5xFa6JmK.js","revision":"c923737f"},{"url":"orc-B0wHelOd.js","revision":"3d865146"},{"url":"ordinaries-DXI0TOB4.js","revision":"79525c24"},{"url":"pack-CyBKcrr4.js","revision":"f082fa13"},{"url":"pack-generator-3uC3ZCaw.js","revision":"81f95596"},{"url":"packed-graph-CEB7xWqO.js","revision":"6e85a573"},{"url":"paint-editor-BwqMzLQe.js","revision":"09582a6c"},{"url":"phoenician-DFN-7zyl.js","revision":"a23e3dce"},{"url":"pictures-co8f5qpO.js","revision":"2c3bb2a4"},{"url":"pl-vzerUwvc.js","revision":"f5f478a2"},{"url":"platform-eWfcd8Uw.js","revision":"373d9f69"},{"url":"polish-BjFGMoBO.js","revision":"a19b064c"},{"url":"portuguese-CdQaDd0V.js","revision":"e972ca8f"},{"url":"production-chains-CKxTv9Ke.js","revision":"cd8cda1b"},{"url":"production-generator-TDy2O3Ax.js","revision":"1bcd2bec"},{"url":"prosperity-CB44SBAb.js","revision":"6f3e26c3"},{"url":"provinces-editor-B2ydFrcV.js","revision":"24cd5d66"},{"url":"provinces-regeneration-K4NKrq5I.js","revision":"f5425ed2"},{"url":"pt-BR-D_ANixbL.js","revision":"2cc36e2e"},{"url":"pt-VaVadKUN.js","revision":"19f7bf55"},{"url":"quechua-DU_q_pfM.js","revision":"f8271c51"},{"url":"quenya-Cm50K4zR.js","revision":"db5db41c"},{"url":"regiment-editor-VYpztZQs.js","revision":"e81de296"},{"url":"regiments-overview-BsnaURgM.js","revision":"6be34f89"},{"url":"registry-CwrTqJ86.js","revision":"f6d60ff3"},{"url":"release-notes-Bw3iuF0o.js","revision":"1f745d7e"},{"url":"relief-editor-Df_AE-ak.js","revision":"7dc94951"},{"url":"relief-pool-editor-DXKsd92U.js","revision":"382a8c1e"},{"url":"relief-previews-BU85TU4q.js","revision":"b31aa997"},{"url":"relief-rules-editor-BVVeSHmF.js","revision":"eafed147"},{"url":"religions-editor-BjY4m88o.js","revision":"86706597"},{"url":"reveal-Ygu3VutS.js","revision":"c5f20d82"},{"url":"river-auto-creator-BemY5RyG.js","revision":"2bf2a953"},{"url":"river-creator-CTTUITOV.js","revision":"dd1a51bb"},{"url":"river-editor-DMd6kgMA.js","revision":"7f19ae09"},{"url":"river-groups-editor-CQVcAn5-.js","revision":"5ff018b9"},{"url":"rivers-overview-Dwa71u_S.js","revision":"b377a028"},{"url":"ro-rajMUAXt.js","revision":"7865f314"},{"url":"robotic-SFESCask.js","revision":"77ebcdf0"},{"url":"rolldown-runtime-COiEfhsA.js","revision":"174e7e98"},{"url":"roman-Dl3-qdct.js","revision":"b2ef66a3"},{"url":"romanian-CvyQx7M5.js","revision":"dd7e7801"},{"url":"route-creator-DgW8OJo7.js","revision":"12b907c8"},{"url":"route-editor-CcYfVlVm.js","revision":"40ffd15e"},{"url":"route-groups-editor-EWGXI72_.js","revision":"02e6be89"},{"url":"routes-overview-Bk17EZQ4.js","revision":"ee051beb"},{"url":"ru-SzaxrGTx.js","revision":"23bfa06f"},{"url":"ruthenian-DVbEpwbm.js","revision":"3c8999f4"},{"url":"sanskrit-D6AhU7Je.js","revision":"720b45d7"},{"url":"schema-form-CUg8O1r-.js","revision":"156cdefe"},{"url":"serbian-CPBxnQuS.js","revision":"12627353"},{"url":"serpents-CUe5QSHC.js","revision":"5e62deed"},{"url":"services-CV4qO28u.js","revision":"79295f30"},{"url":"shields-QQIBRbRT.js","revision":"20fc9de2"},{"url":"sindarin-CerLJCxp.js","revision":"9839abd6"},{"url":"siouan-cLBytvFv.js","revision":"3a82eed9"},{"url":"songhai-BMXsMwc3.js","revision":"f90c5359"},{"url":"sortable-list-D5nAnPg8.js","revision":"f86062e0"},{"url":"sortable-list-z9wS_2BE.css","revision":"597f47cc"},{"url":"stability-DWf864uY.js","revision":"7f596d77"},{"url":"stability-overview-DMt0wDZ6.js","revision":"62f10418"},{"url":"state-B2hBYDzv.js","revision":"566a1269"},{"url":"state-budget-editor-BdPL6qo6.js","revision":"65bd1745"},{"url":"states-editor-D8mE39Fg.js","revision":"0411355e"},{"url":"stratify-CGdiYggi.js","revision":"171bdc70"},{"url":"style-BWlepTfK.js","revision":"287d3443"},{"url":"style-preset-Ch9dDzhn.js","revision":"b1892716"},{"url":"style-presets-wClsysI7.js","revision":"019a5b69"},{"url":"style-reference-BvuPqJEj.js","revision":"35fe3455"},{"url":"styles-C8X8y3js.js","revision":"64afcfce"},{"url":"styles/ancient.json","revision":"d7665409"},{"url":"styles/atlas.json","revision":"96de5274"},{"url":"styles/cinderwood.json","revision":"93dc4b67"},{"url":"styles/clean.json","revision":"ad65ab22"},{"url":"styles/cyberpunk.json","revision":"95917ea3"},{"url":"styles/darkSeas.json","revision":"bc50288a"},{"url":"styles/frostbite.json","revision":"18bc213e"},{"url":"styles/gloom.json","revision":"373b3ad4"},{"url":"styles/ink.json","revision":"5549e625"},{"url":"styles/light.json","revision":"9ba5cb9f"},{"url":"styles/monochrome.json","revision":"724d3ede"},{"url":"styles/night.json","revision":"e9310c6b"},{"url":"styles/pale.json","revision":"fa2fc1b8"},{"url":"styles/watercolor.json","revision":"b68f22fb"},{"url":"submap-tool-DTrQzhj4.js","revision":"1e14120d"},{"url":"sv-Bq_bMfmG.js","revision":"125364ed"},{"url":"swahili-CMkjf-iY.js","revision":"19267117"},{"url":"table-DyDeYpbw.js","revision":"47ee3160"},{"url":"tagalog-BQYEhpnz.js","revision":"10f68ef8"},{"url":"temperature-generator-4yXIHUW1.js","revision":"686cb07a"},{"url":"temperature-graph-CpsfErS6.js","revision":"622bcee1"},{"url":"textures-YafcWe1j.js","revision":"9676af5b"},{"url":"th-BnSS8zXc.js","revision":"b961f54a"},{"url":"thai-Dc-MInHt.js","revision":"3d2c92b6"},{"url":"tibetan-Y7wmsvJA.js","revision":"e3b316e5"},{"url":"tinctures-CsgIeV6I.js","revision":"f7c1cb15"},{"url":"tooltips-i3Zr-sKu.js","revision":"2f60d333"},{"url":"tr-DPzcKSZv.js","revision":"85de2820"},{"url":"trade-animation-editor-B0yq4gQb.js","revision":"9b849e2a"},{"url":"trade-details-BhmArHCq.js","revision":"ba04229f"},{"url":"transform-tool-DyFWfcQG.js","revision":"a0d8b7d9"},{"url":"transport-editor-CoqEYUSL.js","revision":"4d8e8458"},{"url":"turkic-Dt2A9waJ.js","revision":"980fb6ac"},{"url":"turkish-BTPbpNHY.js","revision":"e974aaca"},{"url":"ui-tour-BE4o85a7.js","revision":"563fbb71"},{"url":"ui-tour-CWXCubYt.css","revision":"ff1934a5"},{"url":"uk-DuPognAX.js","revision":"50aa6d9c"},{"url":"units-CvfTCmFj.js","revision":"39652cb8"},{"url":"units-editor-DY0t_zOH.js","revision":"e58fb87b"},{"url":"valyrian-D9M0lmSE.js","revision":"85652a95"},{"url":"vi-Bxhe8h3t.js","revision":"767b1f19"},{"url":"vietnamese-AS0L6Pup.js","revision":"28dbd7c2"},{"url":"view-3d-nbFlT18O.js","revision":"d438d22d"},{"url":"view-3d-renderer-DiaM_aB4.js","revision":"b3f5d0e2"},{"url":"viewport-DOuzjlWk.js","revision":"b54c0417"},{"url":"welsh-pd-h2EuP.js","revision":"20987e72"},{"url":"world-DzKSAMff.js","revision":"f84ddec6"},{"url":"world-configurator-DrarE3HM.js","revision":"64f15864"},{"url":"wrap-tool-Bq_HyAfX.js","revision":"38ce088b"},{"url":"zh-C1iZ4v4L.js","revision":"0b43e9ef"},{"url":"zh-TW-DK5O52XU.js","revision":"34c7319d"},{"url":"zones-editor-CruemvCq.js","revision":"39837cd5"},{"url":"zoom-Bs2pVsgk.js","revision":"6cd3c439"},{"url":"zulu-B88gNMnP.js","revision":"3fcc2824"}] || []);
const assets = new CacheFirst({
  cacheName: precache.strategy.cacheName,
  plugins: [...precache.strategy.plugins, new CacheableResponsePlugin({statuses: [200]})]
});
const runtimeAssets = new CacheFirst({
  cacheName: "fmg-assets",
  plugins: [...assets.plugins, new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 30 * DAY})]
});
const indexURL = new URL("index.html", self.location.href).href;
const offlineCacheName = `fmg-offline-${self.registration.scope}`;
let offlineDownload;

registerRoute(
  ({request}) => request.mode === "navigate",
  new NetworkFirst({
    networkTimeoutSeconds: 15,
    cacheName: "fmg-html",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      {cachedResponseWillBeUsed: async ({cachedResponse}) => (await offlinePage()) || cachedResponse}
    ]
  })
);

cleanupOutdatedCaches();
const assetRoute = new PrecacheRoute(precache, {ignoreURLParametersMatching: [/.*/]});
registerRoute(assetRoute.match, async options => {
  const stamp = options.url.searchParams.get("v");
  if (/^[a-f0-9]{8}$/.test(stamp)) {
    // Keep content-hash stamps from stamp-assets.js tied to their original revision.
    const key = new URL(options.params.cacheKey);
    key.searchParams.set("__WB_REVISION__", stamp);
    options.params.cacheKey = key.href;
  }
  return (await caches.match(options.params.cacheKey, {cacheName: assets.cacheName})) || runtimeAssets.handle(options);
});

self.addEventListener("message", event => {
  if (event.data?.type !== "CACHE_OFFLINE") return;
  offlineDownload ||= cacheOffline(event).finally(() => { offlineDownload = undefined; });
  event.waitUntil(offlineDownload.then(
    () => event.ports[0]?.postMessage({type: "CACHE_OFFLINE", ok: true}),
    error => {
      console.warn("Offline caching failed: ", error);
      event.ports[0]?.postMessage({type: "CACHE_OFFLINE", ok: false});
    }
  ));
});

async function cacheOffline(event) {
  const offlineCache = await caches.open(offlineCacheName);
  const previous = await offlinePage();
  if (previous) await offlineCache.put(indexURL, previous);

  // Commit the offline page and remove old assets only after the whole download succeeds.
  const urls = precache.getCachedURLs().filter(url => url !== indexURL);
  urls.push(indexURL);
  for (const url of urls) {
    const request = new Request(url, {cache: "reload", credentials: "same-origin"});
    const [response] = await Promise.all(assets.handleAll({event, request}));
    if (response.status !== 200) throw new Error(`Cannot cache ${url}: ${response.status}`);
  }
  await offlineCache.put(indexURL, await precache.matchPrecache(indexURL));
  await precache.activate(event);
}

async function offlinePage() {
  const offlineCache = await caches.open(offlineCacheName);
  const cache = await caches.open(assets.cacheName);
  return (await offlineCache.match(indexURL)) || cache.match(indexURL, {ignoreSearch: true});
}

setCatchHandler(async ({request}) => {
  if (request.mode === "navigate") return (await offlinePage()) || Response.error();
  const cache = await caches.open(assets.cacheName);
  return (await cache.match(request, {ignoreSearch: true})) || Response.error();
});

const retainedAssets = {
  cachedResponseWillBeUsed: async ({request, cachedResponse}) =>
    cachedResponse || caches.match(request, {cacheName: assets.cacheName, ignoreSearch: true})
};

// Google-hosted scripts (analytics) are left to the browser: with a blocker installed the
// request never gets a response, and a worker strategy would surface that as an uncaught error
registerRoute(
  ({request, url}) =>
    request.destination === "script" &&
    !url.pathname.endsWith("min.js") &&
    !url.hostname.includes("google"),
  new StaleWhileRevalidate({
    cacheName: "fmg-scripts",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 30 * DAY}),
      retainedAssets
    ]
  })
);

registerRoute(
  ({request}) => request.destination === "style",
  new CacheFirst({
    cacheName: "fmg-stylesheets",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 30 * DAY}),
      retainedAssets
    ]
  })
);

registerRoute(
  ({request, url}) => request.destination === "script" && url.pathname.endsWith("min.js"),
  new CacheFirst({
    cacheName: "fmg-libs",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 30 * DAY}),
      retainedAssets
    ]
  })
);

registerRoute(
  new RegExp(".json$"),
  new CacheFirst({
    cacheName: "fmg-json",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 30 * DAY}),
      retainedAssets
    ]
  })
);

registerRoute(
  ({request}) => request.destination === "image",
  new CacheFirst({
    cacheName: "fmg-images",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 60 * DAY}),
      retainedAssets
    ]
  })
);

registerRoute(
  ({request}) => request.destination === "font",
  new CacheFirst({
    cacheName: "fmg-fonts",
    plugins: [
      new CacheableResponsePlugin({statuses: [0, 200]}),
      new ExpirationPlugin({maxEntries: 100, maxAgeSeconds: 60 * DAY}),
      retainedAssets
    ]
  })
);
