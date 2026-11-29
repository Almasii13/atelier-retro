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
  var SCENE = {"titre": "M\u00e9daille carr\u00e9 \u8d85 or \u2014 10,6 \u00d7 10,55 mm", "fichier": "medaille_carre_cho", "largeur": 137, "hauteur": 136, "reperes": {"coupe": [0.0, 137.00787401574803, 0.0, 136.4173228346457], "secu": [0.0, 137.00787401574803, 0.0, 136.4173228346457]}, "plis": [], "polices": [], "items": [{"calque": "medaille", "calqueNom": "M\u00e9daille carr\u00e9 \u8d85 or", "groupe": "M\u00e9daille", "nom": "M\u00e9daille \u2013 d\u00e9grad\u00e9 ", "type": "degrade", "chemins": [[{"a": [5.86, 15.33]}, {"a": [5.96, 13.82]}, {"a": [6.3, 12.4]}, {"a": [6.88, 11.04]}, {"a": [7.62, 9.77]}, {"a": [8.59, 8.59]}, {"a": [9.72, 7.67]}, {"a": [10.99, 6.88]}, {"a": [12.35, 6.3]}, {"a": [13.82, 5.96]}, {"a": [15.28, 5.86]}, {"a": [121.39, 5.86]}, {"a": [122.85, 5.96]}, {"a": [124.32, 6.3]}, {"a": [125.68, 6.88]}, {"a": [126.95, 7.67]}, {"a": [128.08, 8.59]}, {"a": [129.05, 9.77]}, {"a": [129.79, 11.04]}, {"a": [130.37, 12.4]}, {"a": [130.71, 13.82]}, {"a": [130.86, 15.33]}, {"a": [130.86, 121.34]}, {"a": [130.71, 122.85]}, {"a": [130.37, 124.27]}, {"a": [129.79, 125.63]}, {"a": [129.05, 126.9]}, {"a": [128.08, 128.08]}, {"a": [126.95, 129.0]}, {"a": [125.68, 129.79]}, {"a": [124.32, 130.37]}, {"a": [122.85, 130.71]}, {"a": [121.39, 130.86]}, {"a": [15.28, 130.86]}, {"a": [13.82, 130.71]}, {"a": [12.35, 130.37]}, {"a": [10.99, 129.79]}, {"a": [9.72, 129.0]}, {"a": [8.59, 128.08]}, {"a": [7.62, 126.9]}, {"a": [6.88, 125.63]}, {"a": [6.3, 124.27]}, {"a": [5.96, 122.85]}, {"a": [5.86, 121.34]}]], "angle": -45, "stops": [{"c": [199, 157, 1], "pos": 0}, {"c": [199, 165, 2], "pos": 0.16699999999999998}, {"c": [200, 164, 3], "pos": 0.33299999999999996}, {"c": [196, 166, 3], "pos": 0.5}, {"c": [200, 165, 4], "pos": 0.667}, {"c": [195, 158, 2], "pos": 0.833}, {"c": [228, 184, 4], "pos": 1}]}, {"calque": "medaille", "calqueNom": "M\u00e9daille carr\u00e9 \u8d85 or", "groupe": "M\u00e9daille", "nom": "\u8d85", "type": "forme", "couleur": [13, 11, 10], "chemins": [[{"a": [34.47, 21.21]}, {"a": [33.56, 22.44]}, {"a": [33.53, 23.55]}, {"a": [33.84, 24.28]}, {"a": [36.43, 27.52]}, {"a": [37.29, 29.07]}, {"a": [37.69, 31.81]}, {"a": [37.61, 32.4]}, {"a": [37.22, 33.13]}, {"a": [36.6, 33.68]}, {"a": [35.13, 34.29]}, {"a": [29.74, 34.83]}, {"a": [27.75, 35.18]}, {"a": [26.42, 35.7]}, {"a": [25.09, 36.43]}, {"a": [23.47, 37.86]}, {"a": [23.0, 38.67]}, {"a": [22.87, 39.4]}, {"a": [23.3, 40.29]}, {"a": [25.02, 42.44]}, {"a": [26.93, 44.08]}, {"a": [29.29, 45.55]}, {"a": [31.22, 46.29]}, {"a": [34.98, 46.7]}, {"a": [36.38, 47.43]}, {"a": [37.43, 48.64]}, {"a": [37.51, 50.03]}, {"a": [36.6, 50.89]}, {"a": [35.72, 51.39]}, {"a": [33.36, 51.72]}, {"a": [23.91, 54.86]}, {"a": [22.0, 55.33]}, {"a": [19.92, 56.49]}, {"a": [19.6, 56.97]}, {"a": [19.55, 57.56]}, {"a": [19.95, 58.38]}, {"a": [21.69, 60.29]}, {"a": [25.39, 63.17]}, {"a": [27.38, 63.62]}, {"a": [34.9, 64.41]}, {"a": [36.31, 65.06]}, {"a": [37.09, 65.9]}, {"a": [37.81, 67.15]}, {"a": [38.15, 68.55]}, {"a": [38.15, 75.2]}, {"a": [38.44, 79.11]}, {"a": [38.89, 81.99]}, {"a": [38.51, 84.94]}, {"a": [38.89, 88.04]}, {"a": [38.61, 89.08]}, {"a": [38.01, 89.61]}, {"a": [37.19, 89.54]}, {"a": [36.66, 88.92]}, {"a": [36.6, 86.86]}, {"a": [36.96, 84.94]}, {"a": [36.47, 82.2]}, {"a": [35.52, 78.74]}, {"a": [33.99, 75.64]}, {"a": [31.73, 73.53]}, {"a": [29.74, 72.3]}, {"a": [27.75, 71.54]}, {"a": [26.42, 71.93]}, {"a": [25.57, 72.98]}, {"a": [25.31, 74.98]}, {"a": [26.16, 78.52]}, {"a": [27.18, 80.95]}, {"a": [27.38, 82.65]}, {"a": [26.0, 89.0]}, {"a": [21.57, 101.25]}, {"a": [20.73, 105.38]}, {"a": [20.96, 108.19]}, {"a": [21.37, 109.74]}, {"a": [22.87, 112.02]}, {"a": [24.35, 113.4]}, {"a": [25.53, 114.11]}, {"a": [26.42, 114.39]}, {"a": [28.27, 114.13]}, {"a": [29.95, 113.13]}, {"a": [31.36, 111.8]}, {"a": [32.79, 109.67]}, {"a": [34.13, 105.09]}, {"a": [34.17, 103.68]}, {"a": [34.49, 102.06]}, {"a": [34.98, 101.39]}, {"a": [35.65, 101.09]}, {"a": [36.24, 101.14]}, {"a": [37.04, 101.59]}, {"a": [41.62, 105.5]}, {"a": [43.17, 106.67]}, {"a": [46.05, 108.36]}, {"a": [50.18, 109.61]}, {"a": [54.24, 110.23]}, {"a": [58.15, 111.14]}, {"a": [62.28, 111.58]}, {"a": [67.45, 111.65]}, {"a": [77.86, 112.24]}, {"a": [99.62, 112.39]}, {"a": [103.61, 112.02]}, {"a": [106.04, 111.6]}, {"a": [107.67, 110.86]}, {"a": [108.48, 110.25]}, {"a": [110.63, 107.81]}, {"a": [112.04, 105.31]}, {"a": [113.53, 101.91]}, {"a": [113.94, 100.07]}, {"a": [113.92, 99.18]}, {"a": [113.08, 97.56]}, {"a": [112.39, 97.02]}, {"a": [111.35, 96.89]}, {"a": [110.1, 97.19]}, {"a": [106.93, 97.48]}, {"a": [88.19, 97.87]}, {"a": [78.59, 98.52]}, {"a": [73.87, 98.52]}, {"a": [72.98, 98.66]}, {"a": [69.96, 98.3]}, {"a": [68.78, 98.3]}, {"a": [67.6, 98.66]}, {"a": [65.67, 98.52]}, {"a": [57.78, 97.34]}, {"a": [55.65, 97.19]}, {"a": [54.16, 96.76]}, {"a": [53.53, 95.94]}, {"a": [53.13, 86.71]}, {"a": [53.6, 85.53]}, {"a": [54.76, 84.69]}, {"a": [58.52, 84.38]}, {"a": [61.1, 84.49]}, {"a": [61.92, 84.32]}, {"a": [63.9, 83.44]}, {"a": [65.23, 83.51]}, {"a": [65.85, 84.06]}, {"a": [66.21, 84.86]}, {"a": [66.1, 87.81]}, {"a": [67.57, 92.1]}, {"a": [68.48, 93.5]}, {"a": [69.8, 94.7]}, {"a": [71.14, 95.44]}, {"a": [72.39, 95.71]}, {"a": [75.27, 95.86]}, {"a": [92.02, 94.91]}, {"a": [100.43, 94.83]}, {"a": [103.68, 95.12]}, {"a": [105.9, 95.12]}, {"a": [107.96, 94.48]}, {"a": [109.22, 93.67]}, {"a": [110.47, 92.46]}, {"a": [112.64, 89.81]}, {"a": [113.24, 88.11]}, {"a": [114.23, 81.25]}, {"a": [114.39, 76.75]}, {"a": [114.03, 73.35]}, {"a": [113.22, 70.62]}, {"a": [111.24, 66.94]}, {"a": [108.9, 64.2]}, {"a": [108.7, 63.24]}, {"a": [109.09, 62.51]}, {"a": [110.54, 61.47]}, {"a": [112.51, 59.11]}, {"a": [114.58, 55.13]}, {"a": [114.82, 54.09]}, {"a": [114.82, 53.13]}, {"a": [114.53, 51.66]}, {"a": [115.12, 46.64]}, {"a": [115.93, 41.92]}, {"a": [115.78, 38.6]}, {"a": [115.06, 36.31]}, {"a": [113.96, 33.88]}, {"a": [110.69, 28.63]}, {"a": [107.52, 25.39]}, {"a": [106.34, 24.48]}, {"a": [104.04, 23.23]}, {"a": [101.77, 22.32]}, {"a": [99.99, 21.92]}, {"a": [96.09, 21.85]}, {"a": [93.21, 22.14]}, {"a": [90.99, 22.62]}, {"a": [83.68, 25.05]}, {"a": [78.95, 26.82]}, {"a": [71.87, 29.04]}, {"a": [68.33, 29.82]}, {"a": [65.82, 29.64]}, {"a": [65.23, 30.04]}, {"a": [64.12, 31.52]}, {"a": [63.01, 32.11]}, {"a": [61.99, 31.82]}, {"a": [61.24, 31.2]}, {"a": [56.75, 29.2]}, {"a": [54.02, 29.37]}, {"a": [53.13, 29.05]}, {"a": [50.25, 24.21]}, {"a": [47.67, 21.98]}, {"a": [45.53, 20.72]}, {"a": [41.18, 19.32]}, {"a": [38.96, 19.12]}, {"a": [37.78, 19.39]}, {"a": [35.49, 20.5]}], [{"a": [96.2, 75.27]}, {"a": [96.37, 76.09]}, {"a": [96.25, 79.41]}, {"a": [95.84, 80.29]}, {"a": [94.53, 81.29]}, {"a": [93.35, 81.47]}, {"a": [88.03, 81.4]}, {"a": [78.74, 83.47]}, {"a": [77.93, 83.18]}, {"a": [76.59, 82.36]}, {"a": [76.22, 81.84]}, {"a": [75.91, 80.95]}, {"a": [75.99, 80.15]}, {"a": [76.68, 79.18]}, {"a": [78.88, 78.06]}, {"a": [80.43, 77.87]}, {"a": [84.13, 76.98]}, {"a": [87.23, 75.99]}, {"a": [90.92, 75.3]}, {"a": [94.23, 74.39]}, {"a": [95.48, 74.59]}], [{"a": [51.0, 63.76]}, {"a": [51.02, 63.02]}, {"a": [51.36, 62.58]}, {"a": [52.99, 61.97]}, {"a": [59.92, 61.54]}, {"a": [64.79, 60.54]}, {"a": [66.26, 59.81]}, {"a": [67.53, 58.45]}, {"a": [68.41, 57.93]}, {"a": [68.85, 57.99]}, {"a": [69.24, 58.45]}, {"a": [69.57, 60.58]}, {"a": [70.02, 61.33]}, {"a": [71.0, 62.28]}, {"a": [74.39, 64.52]}, {"a": [76.38, 65.17]}, {"a": [77.34, 65.11]}, {"a": [81.4, 62.83]}, {"a": [83.38, 61.25]}, {"a": [84.79, 59.85]}, {"a": [85.53, 59.44]}, {"a": [86.56, 59.46]}, {"a": [89.66, 60.57]}, {"a": [90.47, 61.03]}, {"a": [90.92, 61.77]}, {"a": [90.71, 62.58]}, {"a": [90.18, 62.97]}, {"a": [85.67, 64.03]}, {"a": [80.14, 66.52]}, {"a": [77.41, 67.07]}, {"a": [75.79, 67.6]}, {"a": [74.39, 67.41]}, {"a": [72.84, 66.65]}, {"a": [69.8, 63.91]}, {"a": [68.55, 63.08]}, {"a": [67.74, 62.88]}, {"a": [66.26, 63.06]}, {"a": [64.28, 64.12]}, {"a": [63.23, 65.24]}, {"a": [63.14, 66.78]}, {"a": [63.63, 67.67]}, {"a": [63.89, 68.71]}, {"a": [63.53, 69.49]}, {"a": [63.1, 69.66]}, {"a": [61.17, 69.37]}, {"a": [60.15, 69.49]}, {"a": [55.86, 71.97]}, {"a": [55.2, 72.18]}, {"a": [54.31, 72.05]}, {"a": [53.56, 71.36]}, {"a": [53.06, 69.59]}, {"a": [53.06, 68.34]}, {"a": [52.79, 67.23]}, {"a": [51.98, 65.31]}], [{"a": [79.3, 40.58]}, {"a": [79.27, 41.62]}, {"a": [78.84, 42.51]}, {"a": [75.27, 46.94]}, {"a": [72.3, 50.25]}, {"a": [71.21, 51.21]}, {"a": [69.93, 53.43]}, {"a": [69.3, 54.0]}, {"a": [68.78, 53.96]}, {"a": [68.36, 53.57]}, {"a": [67.28, 50.88]}, {"a": [64.79, 48.73]}, {"a": [63.1, 47.66]}, {"a": [61.1, 47.07]}, {"a": [60.06, 46.96]}, {"a": [53.06, 47.89]}, {"a": [52.25, 47.55]}, {"a": [51.76, 46.71]}, {"a": [52.13, 45.39]}, {"a": [53.2, 44.55]}, {"a": [55.65, 43.64]}, {"a": [60.36, 42.97]}, {"a": [62.58, 42.31]}, {"a": [64.64, 41.03]}, {"a": [66.42, 38.74]}, {"a": [67.23, 38.21]}, {"a": [68.12, 38.21]}, {"a": [70.48, 39.13]}, {"a": [72.39, 39.4]}, {"a": [77.18, 39.33]}, {"a": [78.07, 39.46]}, {"a": [78.81, 39.85]}], [{"a": [96.82, 33.99]}, {"a": [97.63, 34.42]}, {"a": [98.61, 35.42]}, {"a": [99.05, 36.16]}, {"a": [99.32, 37.27]}, {"a": [98.73, 44.21]}, {"a": [97.59, 49.23]}, {"a": [96.52, 50.91]}, {"a": [95.19, 51.82]}, {"a": [92.62, 52.39]}, {"a": [91.28, 52.27]}, {"a": [90.03, 51.59]}, {"a": [89.44, 50.41]}, {"a": [89.49, 49.73]}, {"a": [90.21, 47.96]}, {"a": [90.47, 46.64]}, {"a": [90.62, 42.58]}, {"a": [90.35, 40.81]}, {"a": [89.12, 38.15]}, {"a": [89.04, 37.12]}, {"a": [89.66, 36.16]}, {"a": [90.99, 35.33]}, {"a": [93.8, 34.7]}, {"a": [95.57, 34.05]}]], "xor": true}], "motifs": {}, "images": {}};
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
