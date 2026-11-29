#target photoshop
/*  ATELIER RETRO \u2014 construction automatique du document dans Photoshop
    ---------------------------------------------------------------------
    Utilisation : Photoshop > Fichier > Scripts > Parcourir\u2026 > choisir ce fichier.
    Le script cr\u00e9e le document au format final (fond perdu compris, 300 ppi) avec :
      - de vrais calques de texte modifiables (polices, tailles, approches, interlignages, couleurs, rotations) ;
      - des calques de forme vectoriels ;
      - pour chaque image : une forme + un calque vide \u00e9cr\u00eat\u00e9 au-dessus (colle ton image dedans) ;
      - les zones r\u00e9serv\u00e9es (VHS 3D, TV\u2026) dans un groupe masqu\u00e9 ;
      - les rep\u00e8res : coupe, s\u00e9curit\u00e9, plis.
    Polices : installe celles du dossier lib/fonts de l'atelier avant de lancer le script.
    Le PSD est enregistr\u00e9 \u00e0 c\u00f4t\u00e9 de ce script.
*/
(function () {
 try {
  var SCENE = {"titre": "M\u00e9daille ronde \u8d85 or (carte 500) \u2014 11,1 mm", "fichier": "medaille_ronde_cho_500", "largeur": 143, "hauteur": 143, "reperes": {"coupe": [0.0, 142.51181102362207, 0.0, 142.51181102362207], "secu": [0.0, 142.51181102362207, 0.0, 142.51181102362207]}, "plis": [], "polices": [], "items": [{"calque": "medaille", "calqueNom": "M\u00e9daille ronde \u8d85 or (carte 500)", "groupe": "M\u00e9daille", "nom": "M\u00e9daille \u2013 d\u00e9grad\u00e9 ", "type": "degrade", "chemins": [[{"a": [137.11, 71.48]}, {"a": [136.96, 75.73]}, {"a": [136.52, 80.03]}, {"a": [135.84, 84.28]}, {"a": [134.86, 88.43]}, {"a": [133.59, 92.58]}, {"a": [132.08, 96.58]}, {"a": [130.32, 100.49]}, {"a": [128.32, 104.3]}, {"a": [126.03, 107.91]}, {"a": [123.54, 111.43]}, {"a": [120.8, 114.75]}, {"a": [117.87, 117.87]}, {"a": [114.75, 120.8]}, {"a": [111.43, 123.54]}, {"a": [107.91, 126.03]}, {"a": [104.3, 128.32]}, {"a": [100.49, 130.32]}, {"a": [96.58, 132.08]}, {"a": [92.58, 133.59]}, {"a": [88.43, 134.86]}, {"a": [84.28, 135.84]}, {"a": [80.03, 136.52]}, {"a": [75.73, 136.96]}, {"a": [71.48, 137.11]}, {"a": [67.19, 136.96]}, {"a": [62.89, 136.52]}, {"a": [58.64, 135.84]}, {"a": [54.49, 134.86]}, {"a": [50.34, 133.59]}, {"a": [46.34, 132.08]}, {"a": [42.43, 130.32]}, {"a": [38.67, 128.32]}, {"a": [35.01, 126.03]}, {"a": [31.49, 123.54]}, {"a": [28.17, 120.8]}, {"a": [25.05, 117.87]}, {"a": [22.12, 114.75]}, {"a": [19.38, 111.43]}, {"a": [16.89, 107.91]}, {"a": [14.6, 104.3]}, {"a": [12.6, 100.49]}, {"a": [10.84, 96.58]}, {"a": [9.33, 92.58]}, {"a": [8.06, 88.43]}, {"a": [7.08, 84.28]}, {"a": [6.4, 80.03]}, {"a": [5.96, 75.73]}, {"a": [5.86, 71.48]}, {"a": [5.96, 67.19]}, {"a": [6.4, 62.89]}, {"a": [7.08, 58.64]}, {"a": [8.06, 54.49]}, {"a": [9.33, 50.34]}, {"a": [10.84, 46.34]}, {"a": [12.6, 42.43]}, {"a": [14.6, 38.67]}, {"a": [16.89, 35.01]}, {"a": [19.38, 31.49]}, {"a": [22.12, 28.17]}, {"a": [25.05, 25.05]}, {"a": [28.17, 22.12]}, {"a": [31.49, 19.38]}, {"a": [35.01, 16.89]}, {"a": [38.62, 14.6]}, {"a": [42.43, 12.6]}, {"a": [46.34, 10.84]}, {"a": [50.34, 9.33]}, {"a": [54.49, 8.06]}, {"a": [58.64, 7.08]}, {"a": [62.89, 6.4]}, {"a": [67.19, 5.96]}, {"a": [71.48, 5.86]}, {"a": [75.73, 5.96]}, {"a": [80.03, 6.4]}, {"a": [84.28, 7.08]}, {"a": [88.43, 8.06]}, {"a": [92.58, 9.33]}, {"a": [96.58, 10.84]}, {"a": [100.49, 12.6]}, {"a": [104.3, 14.6]}, {"a": [107.91, 16.89]}, {"a": [111.43, 19.38]}, {"a": [114.75, 22.12]}, {"a": [117.87, 25.05]}, {"a": [120.8, 28.17]}, {"a": [123.54, 31.49]}, {"a": [126.03, 35.01]}, {"a": [128.32, 38.67]}, {"a": [130.32, 42.43]}, {"a": [132.08, 46.34]}, {"a": [133.59, 50.34]}, {"a": [134.86, 54.49]}, {"a": [135.84, 58.64]}, {"a": [136.52, 62.89]}, {"a": [136.96, 67.19]}]], "angle": -45, "stops": [{"c": [189, 150, 54], "pos": 0}, {"c": [190, 158, 63], "pos": 0.16699999999999998}, {"c": [188, 151, 59], "pos": 0.33299999999999996}, {"c": [187, 157, 80], "pos": 0.5}, {"c": [187, 156, 72], "pos": 0.667}, {"c": [190, 150, 57], "pos": 0.833}, {"c": [188, 150, 62], "pos": 1}]}, {"calque": "medaille", "calqueNom": "M\u00e9daille ronde \u8d85 or (carte 500)", "groupe": "M\u00e9daille", "nom": "\u8d85", "type": "forme", "couleur": [13, 11, 10], "chemins": [[{"a": [42.84, 20.49]}, {"a": [41.2, 21.93]}, {"a": [40.86, 23.11]}, {"a": [41.33, 25.02]}, {"a": [42.81, 26.88]}, {"a": [43.23, 27.83]}, {"a": [43.66, 31.3]}, {"a": [43.09, 33.65]}, {"a": [42.4, 34.23]}, {"a": [41.66, 34.47]}, {"a": [31.71, 35.81]}, {"a": [31.1, 36.25]}, {"a": [30.22, 37.72]}, {"a": [29.72, 39.35]}, {"a": [29.91, 40.01]}, {"a": [31.68, 42.95]}, {"a": [34.21, 44.71]}, {"a": [36.05, 45.56]}, {"a": [37.75, 45.64]}, {"a": [40.27, 46.44]}, {"a": [41.81, 46.45]}, {"a": [42.83, 47.12]}, {"a": [43.25, 47.68]}, {"a": [43.34, 48.27]}, {"a": [42.52, 50.63]}, {"a": [41.74, 51.73]}, {"a": [39.66, 53.06]}, {"a": [38.27, 54.71]}, {"a": [37.69, 54.57]}, {"a": [36.71, 53.49]}, {"a": [36.05, 53.39]}, {"a": [34.28, 54.15]}, {"a": [31.78, 54.5]}, {"a": [28.23, 55.33]}, {"a": [26.85, 56.54]}, {"a": [26.47, 57.35]}, {"a": [27.05, 59.49]}, {"a": [30.51, 62.57]}, {"a": [33.98, 63.48]}, {"a": [35.54, 64.57]}, {"a": [37.09, 64.53]}, {"a": [40.04, 64.95]}, {"a": [40.93, 65.49]}, {"a": [41.94, 66.73]}, {"a": [42.63, 68.57]}, {"a": [42.98, 72.48]}, {"a": [42.71, 73.96]}, {"a": [42.7, 78.02]}, {"a": [42.06, 84.36]}, {"a": [42.12, 86.06]}, {"a": [41.42, 87.52]}, {"a": [40.93, 87.81]}, {"a": [40.62, 87.7]}, {"a": [40.42, 87.24]}, {"a": [40.01, 81.93]}, {"a": [39.02, 78.75]}, {"a": [37.41, 76.21]}, {"a": [33.76, 73.24]}, {"a": [32.3, 72.92]}, {"a": [31.14, 73.39]}, {"a": [30.55, 74.32]}, {"a": [30.25, 75.5]}, {"a": [31.32, 80.08]}, {"a": [31.55, 82.36]}, {"a": [30.94, 86.79]}, {"a": [29.3, 90.49]}, {"a": [29.03, 92.03]}, {"a": [27.57, 95.35]}, {"a": [26.42, 99.49]}, {"a": [25.25, 101.55]}, {"a": [24.2, 106.06]}, {"a": [24.3, 109.02]}, {"a": [25.44, 112.7]}, {"a": [27.12, 114.42]}, {"a": [27.94, 114.93]}, {"a": [30.3, 115.19]}, {"a": [31.48, 114.66]}, {"a": [33.13, 113.15]}, {"a": [34.11, 111.88]}, {"a": [36.55, 106.72]}, {"a": [37.49, 103.48]}, {"a": [37.99, 102.79]}, {"a": [38.71, 102.56]}, {"a": [39.44, 102.91]}, {"a": [43.43, 106.63]}, {"a": [45.36, 107.89]}, {"a": [51.47, 110.94]}, {"a": [53.85, 112.78]}, {"a": [55.39, 112.9]}, {"a": [57.09, 113.31]}, {"a": [58.49, 114.05]}, {"a": [60.12, 114.1]}, {"a": [63.07, 114.96]}, {"a": [67.27, 115.42]}, {"a": [68.97, 115.38]}, {"a": [70.52, 115.79]}, {"a": [72.14, 115.57]}, {"a": [73.54, 116.11]}, {"a": [78.27, 116.02]}, {"a": [80.49, 116.37]}, {"a": [82.19, 116.32]}, {"a": [83.44, 116.7]}, {"a": [84.76, 116.56]}, {"a": [87.05, 117.02]}, {"a": [89.19, 116.92]}, {"a": [90.82, 117.27]}, {"a": [93.62, 117.4]}, {"a": [98.86, 117.2]}, {"a": [103.36, 117.62]}, {"a": [108.31, 116.66]}, {"a": [110.08, 115.63]}, {"a": [111.53, 114.1]}, {"a": [114.61, 108.13]}, {"a": [114.71, 105.39]}, {"a": [114.38, 104.6]}, {"a": [113.69, 104.14]}, {"a": [111.03, 103.55]}, {"a": [93.4, 103.1]}, {"a": [88.09, 102.59]}, {"a": [75.98, 102.44]}, {"a": [65.57, 101.62]}, {"a": [64.25, 101.35]}, {"a": [61.3, 101.67]}, {"a": [58.05, 101.13]}, {"a": [56.05, 100.38]}, {"a": [55.32, 99.34]}, {"a": [55.04, 97.43]}, {"a": [55.38, 94.99]}, {"a": [55.96, 93.3]}, {"a": [55.72, 91.08]}, {"a": [56.39, 88.06]}, {"a": [56.95, 87.23]}, {"a": [57.9, 86.79]}, {"a": [59.74, 86.71]}, {"a": [61.3, 86.3]}, {"a": [63.88, 86.54]}, {"a": [67.86, 86.17]}, {"a": [69.1, 86.74]}, {"a": [69.93, 88.13]}, {"a": [70.58, 91.08]}, {"a": [70.43, 94.17]}, {"a": [71.69, 97.28]}, {"a": [73.25, 98.88]}, {"a": [75.31, 99.76]}, {"a": [77.83, 100.18]}, {"a": [92.21, 99.5]}, {"a": [93.69, 99.91]}, {"a": [98.49, 99.78]}, {"a": [106.76, 100.45]}, {"a": [110.74, 99.34]}, {"a": [112.42, 97.94]}, {"a": [114.26, 95.35]}, {"a": [114.88, 93.96]}, {"a": [115.49, 89.74]}, {"a": [115.5, 88.06]}, {"a": [116.1, 85.84]}, {"a": [115.91, 83.92]}, {"a": [116.05, 81.41]}, {"a": [115.95, 78.97]}, {"a": [115.45, 77.5]}, {"a": [115.06, 75.14]}, {"a": [111.83, 70.05]}, {"a": [111.58, 68.71]}, {"a": [111.87, 67.76]}, {"a": [112.61, 66.65]}, {"a": [115.04, 64.36]}, {"a": [115.37, 61.92]}, {"a": [117.38, 57.5]}, {"a": [117.33, 55.2]}, {"a": [118.32, 50.41]}, {"a": [118.12, 45.69]}, {"a": [118.59, 42.51]}, {"a": [118.24, 40.3]}, {"a": [117.13, 37.05]}, {"a": [113.36, 31.37]}, {"a": [111.12, 29.23]}, {"a": [107.42, 27.12]}, {"a": [103.74, 26.03]}, {"a": [99.01, 25.77]}, {"a": [96.86, 26.43]}, {"a": [92.66, 26.94]}, {"a": [88.89, 27.89]}, {"a": [83.07, 29.93]}, {"a": [77.01, 31.58]}, {"a": [71.85, 31.88]}, {"a": [69.49, 33.11]}, {"a": [68.02, 33.41]}, {"a": [66.46, 32.98]}, {"a": [64.91, 32.07]}, {"a": [63.8, 31.71]}, {"a": [60.78, 31.46]}, {"a": [58.27, 30.69]}, {"a": [57.7, 30.12]}, {"a": [57.03, 28.65]}, {"a": [55.82, 27.54]}, {"a": [55.07, 25.84]}, {"a": [53.49, 23.48]}, {"a": [52.81, 22.84]}, {"a": [50.89, 21.76]}, {"a": [46.02, 19.55]}, {"a": [43.95, 19.89]}], [{"a": [99.42, 79.57]}, {"a": [99.59, 82.15]}, {"a": [99.39, 83.54]}, {"a": [98.52, 85.17]}, {"a": [97.45, 85.92]}, {"a": [93.69, 86.63]}, {"a": [87.78, 86.98]}, {"a": [82.55, 87.67]}, {"a": [80.33, 86.71]}, {"a": [79.68, 86.06]}, {"a": [79.32, 85.32]}, {"a": [79.18, 83.99]}, {"a": [79.65, 82.62]}, {"a": [80.33, 82.22]}, {"a": [87.35, 80.34]}, {"a": [88.53, 79.85]}, {"a": [91.93, 79.25]}, {"a": [93.62, 78.57]}, {"a": [96.57, 78.18]}, {"a": [98.34, 78.49]}, {"a": [99.06, 78.99]}], [{"a": [54.9, 65.25]}, {"a": [55.33, 64.39]}, {"a": [56.49, 63.86]}, {"a": [59.53, 63.48]}, {"a": [66.02, 63.3]}, {"a": [70.07, 62.28]}, {"a": [72.46, 59.95]}, {"a": [73.02, 59.7]}, {"a": [73.81, 60.38]}, {"a": [74.03, 62.01]}, {"a": [74.68, 63.78]}, {"a": [75.8, 65.4]}, {"a": [77.6, 67.08]}, {"a": [79.08, 67.79]}, {"a": [80.19, 67.98]}, {"a": [82.03, 67.84]}, {"a": [84.62, 66.78]}, {"a": [85.35, 66.26]}, {"a": [88.53, 62.97]}, {"a": [89.64, 62.36]}, {"a": [90.45, 62.61]}, {"a": [93.55, 64.95]}, {"a": [94.29, 65.99]}, {"a": [93.84, 66.74]}, {"a": [92.89, 67.18]}, {"a": [88.68, 68.09]}, {"a": [84.32, 69.47]}, {"a": [82.48, 69.59]}, {"a": [79.31, 70.26]}, {"a": [77.97, 70.05]}, {"a": [76.2, 69.29]}, {"a": [73.84, 67.2]}, {"a": [71.41, 66.23]}, {"a": [70.22, 66.2]}, {"a": [68.82, 67.11]}, {"a": [67.97, 68.12]}, {"a": [67.67, 69.46]}, {"a": [67.83, 71.37]}, {"a": [67.26, 72.24]}, {"a": [64.54, 72.57]}, {"a": [59.53, 74.15]}, {"a": [58.35, 74.25]}, {"a": [57.54, 74.02]}, {"a": [57.03, 73.37]}, {"a": [56.04, 67.53]}, {"a": [55.1, 65.99]}], [{"a": [57.71, 47.09]}, {"a": [58.49, 46.35]}, {"a": [60.05, 45.58]}, {"a": [63.07, 44.94]}, {"a": [66.75, 44.49]}, {"a": [68.82, 43.6]}, {"a": [69.99, 42.81]}, {"a": [71.12, 40.92]}, {"a": [72.07, 40.47]}, {"a": [77.17, 41.79]}, {"a": [82.48, 42.11]}, {"a": [83.47, 42.96]}, {"a": [83.96, 44.14]}, {"a": [83.75, 45.1]}, {"a": [80.01, 49.82]}, {"a": [77.79, 51.84]}, {"a": [75.85, 54.02]}, {"a": [74.69, 56.24]}, {"a": [74.12, 58.01]}, {"a": [73.47, 58.55]}, {"a": [72.87, 58.01]}, {"a": [72.42, 55.88]}, {"a": [70.19, 52.33]}, {"a": [68.82, 51.12]}, {"a": [66.32, 49.82]}, {"a": [63.07, 49.38]}, {"a": [58.19, 49.35]}, {"a": [57.66, 48.98]}, {"a": [57.38, 48.41]}, {"a": [57.38, 47.84]}], [{"a": [102.47, 38.02]}, {"a": [103.35, 38.61]}, {"a": [103.83, 39.42]}, {"a": [104.3, 42.82]}, {"a": [103.67, 46.8]}, {"a": [101.73, 54.18]}, {"a": [100.78, 55.26]}, {"a": [99.08, 56.28]}, {"a": [96.43, 56.4]}, {"a": [94.5, 56.1]}, {"a": [93.82, 55.58]}, {"a": [93.42, 54.54]}, {"a": [94.21, 51.82]}, {"a": [94.8, 48.12]}, {"a": [94.7, 45.17]}, {"a": [93.61, 41.19]}, {"a": [93.65, 40.16]}, {"a": [94.21, 39.57]}, {"a": [96.36, 38.42]}, {"a": [97.61, 38.32]}, {"a": [99.23, 37.78]}]], "xor": true}], "motifs": {}, "images": {}};
  if (!confirm("Atelier Retro\n\nConstruire le document \u00ab " + SCENE.titre + " \u00bb ?\n(1 a 2 minutes)")) return;

  function cTID(s) { return charIDToTypeID(s); }
  function sTID(s) { return stringIDToTypeID(s); }
  var erreurs = [];

  // ---------- V\u00e9rification des polices ----------
  var installees = {};
  for (var f = 0; f < app.fonts.length; f++) { installees[app.fonts[f].postScriptName] = true; }
  var manquantes = [];
  for (var i = 0; i < SCENE.polices.length; i++) { if (!installees[SCENE.polices[i]]) manquantes.push(SCENE.polices[i]); }
  if (manquantes.length) {
    if (!confirm("Polices non install\u00e9es (Photoshop les remplacera) :\n\n  " + manquantes.join("\n  ") +
                 "\n\nInstalle-les depuis lib/fonts puis relance, ou clique OK pour continuer quand m\u00eame.")) return;
  }

  var prefsRU = app.preferences.rulerUnits, prefsTU = app.preferences.typeUnits, dlg = app.displayDialogs;
  app.preferences.rulerUnits = Units.PIXELS;
  app.preferences.typeUnits = TypeUnits.POINTS;
  app.displayDialogs = DialogModes.NO;

  // Construction \u00e0 72 ppi (1 pt = 1 px : textes et trac\u00e9s exacts), passage \u00e0 300 ppi sans r\u00e9\u00e9chantillonnage \u00e0 la fin.
  // Nom de document sans caract\u00e8res interdits (\u00ab : \u00bb, \u00ab \u2014 \u00bb\u2026) : cause d'\u00e9chec de la commande \u00ab Cr\u00e9er \u00bb sous Windows
  var nomDoc = SCENE.fichier;
  var doc;
  try {
    doc = app.documents.add(new UnitValue(SCENE.largeur, "px"), new UnitValue(SCENE.hauteur, "px"), 72, nomDoc,
                            NewDocumentMode.RGB, DocumentFill.WHITE);
  } catch (e1) {
    doc = app.documents.add(new UnitValue(SCENE.largeur, "px"), new UnitValue(SCENE.hauteur, "px"), 72);
  }

  // ---------- Utilitaires ----------
  function couleurRGB(rgb) { var c = new SolidColor(); c.rgb.red = rgb[0]; c.rgb.green = rgb[1]; c.rgb.blue = rgb[2]; return c; }
  function descCouleur(rgb) {
    var c = new ActionDescriptor();
    c.putDouble(cTID("Rd  "), rgb[0]); c.putDouble(cTID("Grn "), rgb[1]); c.putDouble(cTID("Bl  "), rgb[2]);
    return c;
  }
  function px(u) { return (typeof u === "number") ? u : u.as("px"); }
  function centreEncre(l) { var b = l.bounds; return [(px(b[0]) + px(b[2])) / 2, (px(b[1]) + px(b[3])) / 2]; }
  function largeurEncre(l) { var b = l.bounds; return px(b[2]) - px(b[0]); }

  function ranger(calque, conteneur) {
    try { calque.move(conteneur, ElementPlacement.PLACEATBEGINNING); }
    catch (e) { try { calque.move(conteneur, ElementPlacement.INSIDE); } catch (e2) {} }
  }

  // Groupes : un groupe par calque logique, sous-groupes par zone de la mise en page
  var groupes = {};
  function groupeDe(it) {
    var cle = it.calque;
    var parent = groupes[cle];
    if (!parent) {
      parent = doc.layerSets.add();
      parent.name = it.calqueNom;
      ranger(parent, doc);
      groupes[cle] = parent;
      if (cle.indexOf("zone:") === 0) parent.visible = false;
    }
    if (!it.groupe) return parent;
    var cle2 = cle + "/" + it.groupe;
    var g = groupes[cle2];
    if (!g) { g = doc.layerSets.add(); g.name = it.groupe; ranger(g, parent); groupes[cle2] = g; }
    return g;
  }

  // ---------- Formes vectorielles ----------
  var nChemin = 0;
  // remplissage : null (couleur unie rgb) ou {angle, stops} (d\u00e9grad\u00e9 lin\u00e9aire)
  function forme(chemins, rgb, nom, remplissage, xor) {
    var subs = [];
    for (var c = 0; c < chemins.length; c++) {
      var pts = [];
      for (var p = 0; p < chemins[c].length; p++) {
        var a = chemins[c][p].a, pp = new PathPointInfo();
        pp.kind = PointKind.CORNERPOINT; pp.anchor = a; pp.leftDirection = a; pp.rightDirection = a;
        pts.push(pp);
      }
      var sp = new SubPathInfo();
      sp.operation = (xor && c > 0) ? ShapeOperation.SHAPEXOR : ShapeOperation.SHAPEADD; sp.closed = true; sp.entireSubPath = pts;
      subs.push(sp);
    }
    var chemin = doc.pathItems.add("atelier_tmp_" + (nChemin++), subs);
    var d = new ActionDescriptor(), r = new ActionReference();
    r.putClass(sTID("contentLayer")); d.putReference(cTID("null"), r);
    var d2 = new ActionDescriptor(), d3 = new ActionDescriptor();
    if (remplissage) {
      d3.putObject(cTID("Grad"), cTID("Grdn"), descDegrade(remplissage.stops));
      d3.putUnitDouble(cTID("Angl"), cTID("#Ang"), remplissage.angle);
      d3.putEnumerated(cTID("Type"), cTID("GrdT"), cTID("Lnr "));
      d3.putBoolean(cTID("Algn"), true);
      d2.putObject(cTID("Type"), sTID("gradientLayer"), d3);
    } else {
      d3.putObject(cTID("Clr "), cTID("RGBC"), descCouleur(rgb));
      d2.putObject(cTID("Type"), sTID("solidColorLayer"), d3);
    }
    d.putObject(cTID("Usng"), sTID("contentLayer"), d2);
    try {
      try { chemin.select(); executeAction(cTID("Mk  "), d, DialogModes.NO); }
      catch (e) {  // repli : s\u00e9lection + calque de remplissage masqu\u00e9
        chemin.makeSelection(0, true, SelectionType.REPLACE);
        executeAction(cTID("Mk  "), d, DialogModes.NO);
        doc.selection.deselect();
      }
    } finally {
      try { chemin.remove(); } catch (e3) {}
    }
    var l = doc.activeLayer; l.name = nom;
    return l;
  }

  // ---------- D\u00e9grad\u00e9s ----------
  function descDegrade(stops) {
    var g = new ActionDescriptor();
    g.putString(cTID("Nm  "), "Atelier");
    g.putEnumerated(cTID("GrdF"), cTID("GrdF"), cTID("CstS"));
    g.putDouble(cTID("Intr"), 4096);
    var cl = new ActionList();
    for (var i = 0; i < stops.length; i++) {
      var st = new ActionDescriptor();
      st.putObject(cTID("Clr "), cTID("RGBC"), descCouleur(stops[i].c));
      st.putEnumerated(cTID("Type"), cTID("Clry"), cTID("UsrS"));
      st.putInteger(cTID("Lctn"), Math.round(Math.max(0, Math.min(1, stops[i].pos)) * 4096));
      st.putInteger(cTID("Mdpn"), 50);
      cl.putObject(cTID("Clrt"), st);
    }
    g.putList(cTID("Clrs"), cl);
    var tl = new ActionList(), avecAlpha = false;
    for (var q = 0; q < stops.length; q++) if (stops[q].a !== undefined) avecAlpha = true;
    var nT = avecAlpha ? stops.length : 2;
    for (var k = 0; k < nT; k++) {
      var t = new ActionDescriptor();
      t.putUnitDouble(cTID("Opct"), cTID("#Prc"), avecAlpha ? Math.round((stops[k].a === undefined ? 1 : stops[k].a) * 100) : 100);
      t.putInteger(cTID("Lctn"), avecAlpha ? Math.round(Math.max(0, Math.min(1, stops[k].pos)) * 4096) : k * 4096);
      t.putInteger(cTID("Mdpn"), 50);
      tl.putObject(cTID("TrnS"), t);
    }
    g.putList(cTID("Trns"), tl);
    return g;
  }
  function couleurMoyenne(stops) { return stops[Math.floor(stops.length / 2)].c; }

  function formeDegradee(it) {
    // calque de remplissage d\u00e9grad\u00e9 avec masque vectoriel ; repli : couleur m\u00e9diane
    try { return forme(it.chemins, null, it.nom, { angle: it.angle, stops: it.stops }); }
    catch (e) {
      erreurs.push(it.nom + " (d\u00e9grad\u00e9 remplac\u00e9 par une couleur unie) : " + e.message);
      return forme(it.chemins, couleurMoyenne(it.stops), it.nom);
    }
  }

  function incrustationDegrade(dg) {
    var d = new ActionDescriptor(), r = new ActionReference();
    r.putProperty(cTID("Prpr"), cTID("Lefx")); r.putEnumerated(cTID("Lyr "), cTID("Ordn"), cTID("Trgt"));
    d.putReference(cTID("null"), r);
    var fx = new ActionDescriptor(), g = new ActionDescriptor();
    fx.putUnitDouble(cTID("Scl "), cTID("#Prc"), 100);
    g.putBoolean(cTID("enab"), true);
    g.putEnumerated(cTID("Md  "), cTID("BlnM"), cTID("Nrml"));
    g.putUnitDouble(cTID("Opct"), cTID("#Prc"), 100);
    g.putObject(cTID("Grad"), cTID("Grdn"), descDegrade(dg.stops));
    g.putUnitDouble(cTID("Angl"), cTID("#Ang"), dg.angle);
    g.putEnumerated(cTID("Type"), cTID("GrdT"), cTID("Lnr "));
    g.putBoolean(cTID("Algn"), true);
    g.putUnitDouble(cTID("Scl "), cTID("#Prc"), 100);
    fx.putObject(cTID("GrFl"), cTID("GrFl"), g);
    d.putObject(cTID("T   "), cTID("Lefx"), fx);
    executeAction(cTID("setd"), d, DialogModes.NO);
  }

  // ---------- Textes ----------
  function creerTexte(texte, runs, paras, boite, vertical) {
    var d = new ActionDescriptor(), r = new ActionReference();
    r.putClass(sTID("textLayer")); d.putReference(cTID("null"), r);
    var t = new ActionDescriptor();
    t.putString(sTID("textKey"), texte);
    var clic = new ActionDescriptor();
    clic.putUnitDouble(sTID("horizontal"), sTID("percentUnit"), 10);
    clic.putUnitDouble(sTID("vertical"), sTID("percentUnit"), 10);
    t.putObject(sTID("textClickPoint"), sTID("paint"), clic);
    var formes = new ActionList(), f = new ActionDescriptor();
    f.putEnumerated(sTID("char"), sTID("char"), sTID(boite ? "box" : "paint"));
    f.putEnumerated(sTID("orientation"), sTID("orientation"), sTID(vertical ? "vertical" : "horizontal"));
    if (boite) {
      var b = new ActionDescriptor();
      b.putUnitDouble(sTID("top"), sTID("pointsUnit"), 0);
      b.putUnitDouble(sTID("left"), sTID("pointsUnit"), 0);
      b.putUnitDouble(sTID("bottom"), sTID("pointsUnit"), boite.h);
      b.putUnitDouble(sTID("right"), sTID("pointsUnit"), boite.l);
      f.putObject(sTID("bounds"), sTID("rectangle"), b);
    }
    formes.putObject(sTID("textShape"), f);
    t.putList(sTID("textShape"), formes);

    var styles = new ActionList();
    for (var i = 0; i < runs.length; i++) {
      var ru = runs[i], rd = new ActionDescriptor(), st = new ActionDescriptor();
      rd.putInteger(sTID("from"), ru.de); rd.putInteger(sTID("to"), ru.a);
      st.putString(sTID("fontPostScriptName"), ru.police);
      st.putUnitDouble(sTID("size"), sTID("pointsUnit"), ru.taille);
      st.putInteger(sTID("tracking"), ru.approche);
      st.putDouble(sTID("horizontalScale"), ru.echelleH);
      if (ru.echelleV && Math.abs(ru.echelleV - 100) > 0.5) st.putDouble(sTID("verticalScale"), ru.echelleV);
      if (ru.decalage && Math.abs(ru.decalage) > 0.05) st.putUnitDouble(sTID("baselineShift"), sTID("pointsUnit"), ru.decalage);
      st.putBoolean(sTID("syntheticItalic"), ru.italique);
      st.putBoolean(sTID("syntheticBold"), ru.gras);
      if (ru.interligne) { st.putBoolean(sTID("autoLeading"), false); st.putUnitDouble(sTID("leading"), sTID("pointsUnit"), ru.interligne); }
      else { st.putBoolean(sTID("autoLeading"), true); }
      st.putObject(sTID("color"), cTID("RGBC"), descCouleur(ru.couleur));
      rd.putObject(sTID("textStyle"), sTID("textStyle"), st);
      styles.putObject(sTID("textStyleRange"), rd);
    }
    t.putList(sTID("textStyleRange"), styles);

    var pl = new ActionList();
    for (var j = 0; j < paras.length; j++) {
      var pa = paras[j], pd = new ActionDescriptor(), ps = new ActionDescriptor();
      pd.putInteger(sTID("from"), pa.de); pd.putInteger(sTID("to"), Math.max(pa.a, pa.de + 1));
      ps.putEnumerated(sTID("align"), sTID("alignmentType"), sTID(pa.align));
      ps.putUnitDouble(sTID("firstLineIndent"), sTID("pointsUnit"), pa.retrait1);
      ps.putUnitDouble(sTID("startIndent"), sTID("pointsUnit"), pa.retraitG);
      pd.putObject(sTID("paragraphStyle"), sTID("paragraphStyle"), ps);
      pl.putObject(sTID("paragraphStyleRange"), pd);
    }
    t.putList(sTID("paragraphStyleRange"), pl);
    d.putObject(cTID("Usng"), sTID("textLayer"), t);
    executeAction(cTID("Mk  "), d, DialogModes.NO);
    return doc.activeLayer;
  }

  // Place l'encre du calque sur le centre voulu puis tourne autour de ce centre
  function placer(l, centre, angle) {
    var c = centreEncre(l);
    l.translate(centre[0] - c[0], centre[1] - c[1]);
    if (Math.abs(angle) > 0.01) l.rotate(angle, AnchorPosition.MIDDLECENTER);
  }

  // Masque vectoriel (polygone, px document) sur le calque actif
  function masqueVectoriel(points) {
    var pts = [];
    for (var i = 0; i < points.length; i++) {
      var pp = new PathPointInfo();
      pp.kind = PointKind.CORNERPOINT; pp.anchor = points[i]; pp.leftDirection = points[i]; pp.rightDirection = points[i];
      pts.push(pp);
    }
    var sp = new SubPathInfo(); sp.operation = ShapeOperation.SHAPEADD; sp.closed = true; sp.entireSubPath = pts;
    var cible = doc.activeLayer;
    var chemin = doc.pathItems.add("atelier_masque_" + (nChemin++), [sp]);
    try {
      doc.activeLayer = cible;
      chemin.select();
      var d = new ActionDescriptor(), r = new ActionReference();
      r.putClass(cTID("Path")); d.putReference(cTID("null"), r);
      var r2 = new ActionReference(); r2.putEnumerated(cTID("Path"), cTID("Path"), sTID("vectorMask"));
      d.putReference(cTID("At  "), r2);
      var r3 = new ActionReference(); r3.putEnumerated(cTID("Path"), cTID("Ordn"), cTID("Trgt"));
      d.putReference(cTID("Usng"), r3);
      executeAction(cTID("Mk  "), d, DialogModes.NO);
    } finally { try { chemin.remove(); } catch (e) {} }
  }

  function contour(taille, rgb, centre) {
    var d = new ActionDescriptor(), r = new ActionReference();
    r.putProperty(cTID("Prpr"), cTID("Lefx")); r.putEnumerated(cTID("Lyr "), cTID("Ordn"), cTID("Trgt"));
    d.putReference(cTID("null"), r);
    var fx = new ActionDescriptor(), s = new ActionDescriptor();
    fx.putUnitDouble(cTID("Scl "), cTID("#Prc"), 100);
    s.putBoolean(cTID("enab"), true);
    s.putEnumerated(cTID("Styl"), cTID("FStl"), cTID(centre ? "CtrF" : "OutF"));
    s.putEnumerated(cTID("PntT"), cTID("FrFl"), cTID("SClr"));
    s.putEnumerated(cTID("Md  "), cTID("BlnM"), cTID("Nrml"));
    s.putUnitDouble(cTID("Opct"), cTID("#Prc"), 100);
    s.putUnitDouble(cTID("Sz  "), cTID("#Pxl"), Math.max(1, Math.round(taille)));
    s.putObject(cTID("Clr "), cTID("RGBC"), descCouleur(rgb));
    fx.putObject(cTID("FrFX"), cTID("FrFX"), s);
    d.putObject(cTID("T   "), cTID("Lefx"), fx);
    executeAction(cTID("setd"), d, DialogModes.NO);
  }

  function texte(it) {
    var l = creerTexte(it.texte, it.runs, it.paras, it.boite, it.vertical);
    l.name = it.nom;
    // Ajustement fin de l'approche des lignes simples pour retrouver la largeur exacte de la maquette
    if (!it.vertical && !it.boite && it.runs.length === 1 && it.texte.indexOf("\r") < 0 && it.texte.length > 2) {
      var w = largeurEncre(l), cible = it.encre[0];
      if (w > 0 && Math.abs(w - cible) / cible > 0.01) {
        var delta = (cible - w) / (it.texte.length - 1) / it.runs[0].taille * 1000;
        try { l.textItem.tracking = it.runs[0].approche + Math.round(delta); } catch (e) {}
      }
    }
    placer(l, it.centre, it.angle);
    if (it.contour) contour(it.contour.taille, it.contour.couleur, it.contour.centre);
    if (it.contourSeul) { try { l.fillOpacity = 0; } catch (e) {} }
    if (it.masque) { try { masqueVectoriel(it.masque); } catch (e) { erreurs.push(it.nom + " (masque) : " + e.message); } }
    if (it.opacite) { try { l.opacity = it.opacite; } catch (e) {} }
    if (it.degradeTexte) { try { incrustationDegrade(it.degradeTexte); } catch (e) { erreurs.push(it.nom + " (d\u00e9grad\u00e9 du texte) : " + e.message); } }
    return l;
  }

  // ---------- Textures incrust\u00e9es (motif bois\u2026) ----------
  // Le PNG est embarqu\u00e9 en base64 dans le script : \u00e9crit dans le dossier temporaire, ouvert, copi\u00e9,
  // puis coll\u00e9 juste au-dessus du texte en calque \u00e9cr\u00eat\u00e9 (masque d'\u00e9cr\u00eatage) : le texte reste modifiable.
  function b64bin(s) {
    // d\u00e9codage par blocs (table de correspondance, morceaux de 4096 octets) : rapide m\u00eame pour un gros fichier
    var t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", T = {}, morceaux = [], o = [];
    for (var k = 0; k < 64; k++) T[t.charAt(k)] = k;
    var b = 0, n = 0;
    for (var i = 0; i < s.length; i++) {
      var c = T[s.charAt(i)];
      if (c === undefined) continue;
      b = ((b << 6) | c) & 0xFFFFFF; n += 6;
      if (n >= 8) { n -= 8; o.push((b >> n) & 255); if (o.length >= 4096) { morceaux.push(String.fromCharCode.apply(null, o)); o = []; } }
    }
    if (o.length) morceaux.push(String.fromCharCode.apply(null, o));
    return morceaux.join("");
  }
  var fichiersMotifs = {};
  function fichierMotif(cle) {
    if (fichiersMotifs[cle]) return fichiersMotifs[cle];
    var f = new File(Folder.temp.fsName + "/atelier_motif_" + cle + ".png");
    f.encoding = "BINARY"; f.open("w"); f.write(b64bin(SCENE.motifs[cle].b64)); f.close();
    fichiersMotifs[cle] = f;
    return f;
  }
  // Texture plac\u00e9e (Fichier > Importer incorpor\u00e9) dans le document lui-m\u00eame : aucun changement de document,
  // compatible avec l'historique suspendu ; repli : ouverture + copier-coller.
  function poserMotif(texteCalque, it) {
    var f = fichierMotif(it.motif), m = SCENE.motifs[it.motif], l = null;
    doc.activeLayer = texteCalque;
    try {
      var d = new ActionDescriptor();
      d.putPath(cTID("null"), f);
      d.putEnumerated(cTID("FTcs"), cTID("QCSt"), cTID("Qcsa"));
      executeAction(cTID("Plc "), d, DialogModes.NO);
      l = doc.activeLayer;
      if (l === texteCalque) throw new Error("import incorpor\u00e9 refus\u00e9");
    } catch (e1) {
      var tex = app.open(f);
      tex.selection.selectAll(); tex.selection.copy();
      tex.close(SaveOptions.DONOTSAVECHANGES);
      app.activeDocument = doc; doc.activeLayer = texteCalque;
      l = doc.paste(); if (!l || l === texteCalque) l = doc.activeLayer;
    }
    l.name = "Motif " + it.motif + " (incrust\u00e9 dans \u00ab " + it.nom + " \u00bb)";
    // taille exacte de la texture (l'import peut la redimensionner selon les pr\u00e9f\u00e9rences)
    var b = l.bounds, w = px(b[2]) - px(b[0]), h = px(b[3]) - px(b[1]);
    if (w > 0 && h > 0 && (Math.abs(w - m.l) > 1 || Math.abs(h - m.h) > 1)) l.resize(m.l / w * 100, m.h / h * 100, AnchorPosition.MIDDLECENTER);
    var c = centreEncre(l);
    l.translate(it.centre[0] - c[0], it.centre[1] - c[1]);
    l.grouped = true;  // masque d'\u00e9cr\u00eatage sur le texte
    return l;
  }
  var motifsAPoser = [], imagesAPoser = [];

  // ---------- Images des emplacements (logos, photos) ----------
  var fichiersImages = {};
  function fichierImage(cle) {
    if (fichiersImages[cle]) return fichiersImages[cle];
    if (SCENE.images[cle].fichier) {
      // image livr\u00e9e \u00e0 c\u00f4t\u00e9 du script (dossier <nom>_images) : ouverte directement, sans d\u00e9codage
      var g = new File(File($.fileName).parent.fsName + "/" + SCENE.images[cle].fichier);
      if (!g.exists) throw new Error("fichier introuvable : " + SCENE.images[cle].fichier + " (\u00e0 laisser \u00e0 c\u00f4t\u00e9 du script)");
      fichiersImages[cle] = g;
      return g;
    }
    var f = new File(Folder.temp.fsName + "/atelier_image_" + cle + ".png");
    f.encoding = "BINARY"; f.open("w"); f.write(b64bin(SCENE.images[cle].b64)); f.close();
    fichiersImages[cle] = f;
    return f;
  }
  // base : calque forme sur lequel l'image est \u00e9cr\u00eat\u00e9e (null = image pos\u00e9e librement, PNG d\u00e9tour\u00e9)
  function poserImage(base, it) {
    var src = app.open(fichierImage(it.image));
    src.selection.selectAll(); src.selection.copy();
    src.close(SaveOptions.DONOTSAVECHANGES);
    app.activeDocument = doc;
    if (base) doc.activeLayer = base;
    var l = doc.paste();
    if (!l || l === base) l = doc.activeLayer;
    l.name = it.calqueNom;
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (var c = 0; c < it.chemins.length; c++) for (var p = 0; p < it.chemins[c].length; p++) {
      var a = it.chemins[c][p].a;
      x0 = Math.min(x0, a[0]); x1 = Math.max(x1, a[0]); y0 = Math.min(y0, a[1]); y1 = Math.max(y1, a[1]);
    }
    var b = l.bounds, w = px(b[2]) - px(b[0]), h = px(b[3]) - px(b[1]);
    var s = it.detoure ? Math.min((x1 - x0) / w, (y1 - y0) / h) : Math.max((x1 - x0) / w, (y1 - y0) / h);
    if (Math.abs(s - 1) > 0.002) l.resize(s * 100, s * 100, AnchorPosition.MIDDLECENTER);
    var c2 = centreEncre(l);
    l.translate((x0 + x1) / 2 - c2[0], (y0 + y1) / 2 - c2[1]);
    if (base) l.grouped = true;
    return l;
  }

  function arc(it, conteneur) {
    var g = doc.layerSets.add(); g.name = it.nom; ranger(g, conteneur);
    for (var i = 0; i < it.car.length; i++) {
      var c = it.car[i];
      if (c.c === " ") continue;
      var l = creerTexte(c.c, [{ de: 0, a: 1, police: it.police, taille: it.taille, approche: 0, echelleH: 100,
                                  italique: it.italique, gras: false, interligne: null, couleur: it.couleur }],
                         [{ de: 0, a: 1, align: "left", retrait1: 0, retraitG: 0 }], null);
      l.name = c.c;
      ranger(l, g);
      placer(l, c.centre, c.angle);
    }
  }

  // ---------- Construction ----------
  $.global.__atelierConstruire = function () {
    for (var n = 0; n < SCENE.items.length; n++) {
      var it = SCENE.items[n];
      try {
        var cont = groupeDe(it), l;
        if (it.type === "forme") {
          l = forme(it.chemins, it.couleur, it.nom, null, it.xor); ranger(l, cont);
          if (it.opacite) { try { l.opacity = it.opacite; } catch (e) {} }
        }
        else if (it.type === "degrade") { l = formeDegradee(it); ranger(l, cont); }
        else if (it.type === "texte") {
          l = texte(it); ranger(l, cont);
          if (it.motif && SCENE.motifs && SCENE.motifs[it.motif]) {
            motifsAPoser.push({ l: l, it: it });  // pos\u00e9s apr\u00e8s la construction (hors historique suspendu)
          }
        }
        else if (it.type === "arc") { arc(it, cont); }
        else if (it.type === "image") {
          var avecImage = !!(it.image && SCENE.images && SCENE.images[it.image]);
          if (avecImage && it.detoure) {
            // logo / personnage d\u00e9tour\u00e9 : calque rep\u00e8re \u00e0 sa place, l'image est pos\u00e9e apr\u00e8s la construction
            l = doc.artLayers.add(); l.name = it.calqueNom; ranger(l, cont);
            imagesAPoser.push({ repere: l, it: it });
          } else if (avecImage) {
            // photo / texture : forme maintenant, image \u00e9cr\u00eat\u00e9e dessus apr\u00e8s la construction
            l = forme(it.chemins, [128, 128, 128], "Forme \u2013 " + it.calqueNom); ranger(l, cont);
            imagesAPoser.push({ base: l, it: it });
          }
          if (!avecImage) {
            l = forme(it.chemins, [128, 128, 128], "Forme \u2013 " + it.calqueNom); ranger(l, cont);
            if (it.detoure) { try { l.fillOpacity = 0; } catch (e) {} }  // image d\u00e9tour\u00e9e : la forme d\u00e9coupe sans se voir
            var img = doc.artLayers.add(); img.name = ">> " + it.calqueNom + " : colle ton image ici";
            ranger(img, cont); img.grouped = true;
          }
        }
        else if (it.type === "zone") {
          l = forme(it.chemins, [0, 160, 233], "Zone \u2013 " + it.label); ranger(l, cont); l.opacity = 30;
        }
      } catch (e) { erreurs.push((it.nom || it.type) + " : " + e.message); }
    }
    // Rep\u00e8res
    var R = SCENE.reperes;
    var v = [R.coupe[0], R.coupe[1], R.secu[0], R.secu[1]].concat(SCENE.plis), h = [R.coupe[2], R.coupe[3], R.secu[2], R.secu[3]];
    for (var a = 0; a < v.length; a++) { try { doc.guides.add(Direction.VERTICAL, v[a]); } catch (e) {} }
    for (var b = 0; b < h.length; b++) { try { doc.guides.add(Direction.HORIZONTAL, h[b]); } catch (e) {} }
  };

  try { doc.suspendHistory("Atelier Retro", "__atelierConstruire()"); }
  catch (e) { erreurs.push("Construction : " + e.message); }
  // Images : ouvertes et coll\u00e9es hors de l'historique suspendu (ouvrir un autre document pendant
  // suspendHistory peut bloquer Photoshop)
  for (var im = 0; im < imagesAPoser.length; im++) {
    var P = imagesAPoser[im];
    try {
      if (P.base) { poserImage(P.base, P.it); }
      else { doc.activeLayer = P.repere; poserImage(null, P.it); P.repere.remove(); }
    } catch (e) {
      erreurs.push(P.it.calqueNom + " (image) : " + e.message);
      try {
        var vide = doc.artLayers.add(); vide.name = ">> " + P.it.calqueNom + " : colle ton image ici";
        if (P.base) { vide.move(P.base, ElementPlacement.PLACEBEFORE); vide.grouped = true; }
        else { vide.move(P.repere, ElementPlacement.PLACEBEFORE); P.repere.remove(); }
      } catch (e2) {}
    }
  }
  for (var mo = 0; mo < motifsAPoser.length; mo++) {
    try { poserMotif(motifsAPoser[mo].l, motifsAPoser[mo].it); }
    catch (e) { erreurs.push(motifsAPoser[mo].it.nom + " (motif " + motifsAPoser[mo].it.motif + ") : " + e.message); }
  }

  doc.resizeImage(undefined, undefined, 300, ResampleMethod.NONE);
  app.preferences.rulerUnits = prefsRU; app.preferences.typeUnits = prefsTU; app.displayDialogs = dlg;

  var fichier = new File(File($.fileName).parent.fsName + "/" + File($.fileName).name.replace(/\.jsx$/i, "").replace(/_photoshop$/i, "") + ".psd");
  try { var o = new PhotoshopSaveOptions(); o.layers = true; doc.saveAs(fichier, o, false, Extension.LOWERCASE); }
  catch (e) { erreurs.push("Enregistrement : " + e.message); }

  alert("Atelier Retro \u2014 document construit.\n\n" +
        "Fichier : " + fichier.fsName + "\n" +
        "Rep\u00e8res : coupe (fond perdu " + "3 mm), s\u00e9curit\u00e9, plis.\n" +
        (manquantes.length ? "\nPolices remplac\u00e9es : " + manquantes.join(", ") + "\n" : "") +
        (erreurs.length ? "\n\u00c9l\u00e9ments non cr\u00e9\u00e9s (" + erreurs.length + ") :\n- " + erreurs.slice(0, 12).join("\n- ") : "\nAucune erreur."));

 } catch (err) {
  alert("Atelier Retro \u2014 erreur\n\nLigne " + err.line + " : " + err.message +
        "\n\nEnvoie une capture de ce message a Claude.");
 }
})();
