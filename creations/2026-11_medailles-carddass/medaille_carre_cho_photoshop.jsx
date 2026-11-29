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
  var SCENE = {"titre": "M\u00e9daille carr\u00e9 \u8d85 or \u2014 10,6 \u00d7 10,55 mm", "fichier": "medaille_carre_cho", "largeur": 137, "hauteur": 136, "reperes": {"coupe": [0.0, 137.00787401574803, 0.0, 136.4173228346457], "secu": [0.0, 137.00787401574803, 0.0, 136.4173228346457]}, "plis": [], "polices": [], "items": [{"calque": "medaille", "calqueNom": "M\u00e9daille carr\u00e9 \u8d85 or", "groupe": "M\u00e9daille", "nom": "M\u00e9daille \u2013 d\u00e9grad\u00e9 ", "type": "degrade", "chemins": [[{"a": [5.86, 15.33]}, {"a": [5.96, 13.82]}, {"a": [6.3, 12.4]}, {"a": [6.88, 11.04]}, {"a": [7.62, 9.77]}, {"a": [8.59, 8.59]}, {"a": [9.72, 7.67]}, {"a": [10.99, 6.88]}, {"a": [12.35, 6.3]}, {"a": [13.82, 5.96]}, {"a": [15.28, 5.86]}, {"a": [121.39, 5.86]}, {"a": [122.85, 5.96]}, {"a": [124.32, 6.3]}, {"a": [125.68, 6.88]}, {"a": [126.95, 7.67]}, {"a": [128.08, 8.59]}, {"a": [129.05, 9.77]}, {"a": [129.79, 11.04]}, {"a": [130.37, 12.4]}, {"a": [130.71, 13.82]}, {"a": [130.86, 15.33]}, {"a": [130.86, 121.34]}, {"a": [130.71, 122.85]}, {"a": [130.37, 124.27]}, {"a": [129.79, 125.63]}, {"a": [129.05, 126.9]}, {"a": [128.08, 128.08]}, {"a": [126.95, 129.0]}, {"a": [125.68, 129.79]}, {"a": [124.32, 130.37]}, {"a": [122.85, 130.71]}, {"a": [121.39, 130.86]}, {"a": [15.28, 130.86]}, {"a": [13.82, 130.71]}, {"a": [12.35, 130.37]}, {"a": [10.99, 129.79]}, {"a": [9.72, 129.0]}, {"a": [8.59, 128.08]}, {"a": [7.62, 126.9]}, {"a": [6.88, 125.63]}, {"a": [6.3, 124.27]}, {"a": [5.96, 122.85]}, {"a": [5.86, 121.34]}]], "angle": -45, "stops": [{"c": [199, 157, 1], "pos": 0}, {"c": [199, 165, 2], "pos": 0.16699999999999998}, {"c": [200, 164, 3], "pos": 0.33299999999999996}, {"c": [196, 166, 3], "pos": 0.5}, {"c": [200, 165, 4], "pos": 0.667}, {"c": [195, 158, 2], "pos": 0.833}, {"c": [228, 184, 4], "pos": 1}]}, {"calque": "medaille", "calqueNom": "M\u00e9daille carr\u00e9 \u8d85 or", "groupe": "M\u00e9daille", "nom": "\u8d85", "type": "forme", "couleur": [13, 11, 10], "chemins": [[{"a": [35.01, 20.96]}, {"a": [34.31, 21.61]}, {"a": [33.87, 22.29]}, {"a": [33.71, 22.88]}, {"a": [33.72, 23.46]}, {"a": [33.89, 23.98]}, {"a": [34.15, 24.5]}, {"a": [36.44, 27.6]}, {"a": [36.84, 28.27]}, {"a": [37.18, 29.0]}, {"a": [37.49, 30.04]}, {"a": [37.62, 31.07]}, {"a": [37.56, 31.95]}, {"a": [37.28, 32.73]}, {"a": [36.84, 33.3]}, {"a": [36.28, 33.74]}, {"a": [35.7, 34.02]}, {"a": [35.2, 34.2]}, {"a": [34.24, 34.38]}, {"a": [30.7, 34.77]}, {"a": [28.7, 35.07]}, {"a": [27.52, 35.35]}, {"a": [26.57, 35.72]}, {"a": [25.82, 36.1]}, {"a": [25.09, 36.57]}, {"a": [24.45, 37.06]}, {"a": [23.82, 37.7]}, {"a": [23.56, 38.04]}, {"a": [23.3, 38.53]}, {"a": [23.18, 38.97]}, {"a": [23.18, 39.4]}, {"a": [23.33, 40.0]}, {"a": [23.64, 40.58]}, {"a": [24.18, 41.33]}, {"a": [24.87, 42.12]}, {"a": [25.55, 42.81]}, {"a": [26.64, 43.75]}, {"a": [28.48, 45.01]}, {"a": [29.66, 45.65]}, {"a": [30.77, 46.09]}, {"a": [32.03, 46.38]}, {"a": [34.47, 46.68]}, {"a": [35.49, 47.01]}, {"a": [36.2, 47.44]}, {"a": [36.83, 48.03]}, {"a": [37.24, 48.72]}, {"a": [37.32, 49.0]}, {"a": [37.35, 49.44]}, {"a": [37.19, 49.99]}, {"a": [36.99, 50.32]}, {"a": [36.66, 50.67]}, {"a": [36.28, 50.96]}, {"a": [35.65, 51.29]}, {"a": [34.9, 51.5]}, {"a": [32.91, 51.91]}, {"a": [30.77, 52.53]}, {"a": [24.72, 54.6]}, {"a": [22.43, 55.27]}, {"a": [21.62, 55.58]}, {"a": [20.98, 55.91]}, {"a": [20.28, 56.45]}, {"a": [19.99, 56.88]}, {"a": [19.88, 57.22]}, {"a": [19.86, 57.5]}, {"a": [20.01, 58.08]}, {"a": [20.31, 58.59]}, {"a": [20.9, 59.33]}, {"a": [21.65, 60.11]}, {"a": [23.61, 61.8]}, {"a": [25.16, 62.89]}, {"a": [25.9, 63.22]}, {"a": [27.09, 63.49]}, {"a": [32.47, 64.15]}, {"a": [33.5, 64.23]}, {"a": [34.83, 64.46]}, {"a": [35.42, 64.67]}, {"a": [36.27, 65.18]}, {"a": [36.9, 65.79]}, {"a": [37.44, 66.57]}, {"a": [37.7, 67.08]}, {"a": [38.02, 68.12]}, {"a": [38.18, 69.66]}, {"a": [38.18, 74.82]}, {"a": [38.46, 78.45]}, {"a": [38.85, 81.99]}, {"a": [38.81, 83.17]}, {"a": [38.64, 85.08]}, {"a": [38.79, 87.3]}, {"a": [38.75, 88.02]}, {"a": [38.64, 88.45]}, {"a": [38.43, 88.87]}, {"a": [38.15, 89.13]}, {"a": [37.82, 89.28]}, {"a": [37.52, 89.28]}, {"a": [37.19, 89.12]}, {"a": [36.96, 88.91]}, {"a": [36.71, 88.45]}, {"a": [36.61, 87.88]}, {"a": [36.6, 87.45]}, {"a": [36.81, 85.53]}, {"a": [36.84, 84.86]}, {"a": [36.76, 83.99]}, {"a": [36.54, 82.88]}, {"a": [35.68, 79.55]}, {"a": [35.23, 78.22]}, {"a": [34.54, 76.75]}, {"a": [33.8, 75.64]}, {"a": [32.75, 74.52]}, {"a": [31.88, 73.77]}, {"a": [30.55, 72.86]}, {"a": [29.22, 72.17]}, {"a": [28.48, 71.88]}, {"a": [27.68, 71.77]}, {"a": [26.96, 71.92]}, {"a": [26.38, 72.27]}, {"a": [25.95, 72.75]}, {"a": [25.62, 73.44]}, {"a": [25.47, 74.16]}, {"a": [25.46, 74.98]}, {"a": [25.57, 75.79]}, {"a": [26.11, 77.93]}, {"a": [26.99, 80.43]}, {"a": [27.2, 81.25]}, {"a": [27.31, 82.2]}, {"a": [27.2, 83.54]}, {"a": [26.25, 88.04]}, {"a": [25.82, 89.67]}, {"a": [25.23, 91.35]}, {"a": [24.31, 93.57]}, {"a": [23.59, 95.49]}, {"a": [21.69, 101.09]}, {"a": [21.23, 102.87]}, {"a": [20.98, 104.13]}, {"a": [20.86, 105.09]}, {"a": [20.83, 105.97]}, {"a": [20.89, 107.08]}, {"a": [21.02, 108.04]}, {"a": [21.19, 108.85]}, {"a": [21.52, 109.81]}, {"a": [21.74, 110.25]}, {"a": [22.24, 111.06]}, {"a": [22.68, 111.64]}, {"a": [23.44, 112.48]}, {"a": [24.5, 113.37]}, {"a": [25.46, 113.93]}, {"a": [26.34, 114.21]}, {"a": [27.09, 114.26]}, {"a": [27.97, 114.09]}, {"a": [29.0, 113.63]}, {"a": [30.1, 112.88]}, {"a": [30.93, 112.12]}, {"a": [31.54, 111.43]}, {"a": [32.28, 110.33]}, {"a": [32.67, 109.58]}, {"a": [33.17, 108.33]}, {"a": [33.76, 106.34]}, {"a": [34.02, 105.24]}, {"a": [34.26, 103.31]}, {"a": [34.42, 102.67]}, {"a": [34.67, 102.12]}, {"a": [34.94, 101.78]}, {"a": [35.28, 101.52]}, {"a": [35.81, 101.35]}, {"a": [36.45, 101.44]}, {"a": [37.19, 101.8]}, {"a": [37.94, 102.36]}, {"a": [40.89, 104.84]}, {"a": [43.24, 106.63]}, {"a": [44.8, 107.64]}, {"a": [46.27, 108.38]}, {"a": [47.96, 108.96]}, {"a": [50.04, 109.5]}, {"a": [54.24, 110.21]}, {"a": [57.78, 111.01]}, {"a": [59.4, 111.24]}, {"a": [63.01, 111.56]}, {"a": [67.23, 111.67]}, {"a": [69.8, 111.85]}, {"a": [72.61, 111.9]}, {"a": [82.43, 112.31]}, {"a": [88.48, 112.39]}, {"a": [99.32, 112.32]}, {"a": [102.79, 112.06]}, {"a": [104.27, 111.89]}, {"a": [105.38, 111.69]}, {"a": [106.19, 111.46]}, {"a": [106.78, 111.23]}, {"a": [107.74, 110.69]}, {"a": [108.32, 110.26]}, {"a": [109.3, 109.35]}, {"a": [109.87, 108.7]}, {"a": [110.86, 107.29]}, {"a": [112.36, 104.5]}, {"a": [113.09, 102.87]}, {"a": [113.47, 101.84]}, {"a": [113.8, 100.36]}, {"a": [113.82, 99.7]}, {"a": [113.7, 99.04]}, {"a": [113.51, 98.53]}, {"a": [113.12, 97.93]}, {"a": [112.68, 97.49]}, {"a": [112.22, 97.22]}, {"a": [111.72, 97.09]}, {"a": [111.13, 97.06]}, {"a": [108.33, 97.36]}, {"a": [105.23, 97.54]}, {"a": [101.99, 97.56]}, {"a": [97.41, 97.77]}, {"a": [87.67, 97.94]}, {"a": [76.82, 98.59]}, {"a": [72.91, 98.62]}, {"a": [69.66, 98.37]}, {"a": [67.23, 98.59]}, {"a": [65.53, 98.52]}, {"a": [63.76, 98.33]}, {"a": [58.37, 97.45]}, {"a": [55.79, 97.14]}, {"a": [55.0, 96.95]}, {"a": [54.35, 96.61]}, {"a": [53.95, 96.2]}, {"a": [53.64, 95.55]}, {"a": [53.47, 94.53]}, {"a": [53.26, 91.8]}, {"a": [53.16, 87.38]}, {"a": [53.19, 86.94]}, {"a": [53.32, 86.43]}, {"a": [53.71, 85.66]}, {"a": [53.98, 85.37]}, {"a": [54.42, 85.04]}, {"a": [55.2, 84.69]}, {"a": [56.15, 84.53]}, {"a": [57.34, 84.45]}, {"a": [60.95, 84.4]}, {"a": [61.69, 84.26]}, {"a": [63.76, 83.6]}, {"a": [64.34, 83.54]}, {"a": [64.97, 83.67]}, {"a": [65.41, 83.92]}, {"a": [65.67, 84.18]}, {"a": [66.06, 84.88]}, {"a": [66.2, 85.67]}, {"a": [66.2, 87.6]}, {"a": [66.43, 88.85]}, {"a": [67.18, 91.06]}, {"a": [67.6, 91.96]}, {"a": [68.04, 92.69]}, {"a": [68.59, 93.41]}, {"a": [69.18, 94.01]}, {"a": [69.67, 94.44]}, {"a": [70.41, 94.94]}, {"a": [70.91, 95.2]}, {"a": [71.57, 95.45]}, {"a": [72.91, 95.68]}, {"a": [74.75, 95.77]}, {"a": [76.68, 95.75]}, {"a": [82.43, 95.44]}, {"a": [86.49, 95.11]}, {"a": [91.87, 94.88]}, {"a": [96.82, 94.91]}, {"a": [99.77, 94.8]}, {"a": [103.83, 95.07]}, {"a": [105.53, 95.04]}, {"a": [106.85, 94.79]}, {"a": [107.96, 94.35]}, {"a": [109.2, 93.54]}, {"a": [110.33, 92.51]}, {"a": [111.34, 91.35]}, {"a": [112.19, 90.26]}, {"a": [112.78, 89.22]}, {"a": [113.16, 88.11]}, {"a": [113.56, 85.97]}, {"a": [114.18, 81.4]}, {"a": [114.36, 78.96]}, {"a": [114.34, 77.11]}, {"a": [114.13, 74.53]}, {"a": [114.0, 73.5]}, {"a": [113.75, 72.39]}, {"a": [113.28, 71.0]}, {"a": [112.65, 69.59]}, {"a": [111.61, 67.67]}, {"a": [111.08, 66.87]}, {"a": [109.65, 65.1]}, {"a": [109.24, 64.49]}, {"a": [109.0, 63.99]}, {"a": [108.93, 63.48]}, {"a": [109.04, 62.98]}, {"a": [109.37, 62.46]}, {"a": [111.21, 60.63]}, {"a": [112.32, 59.19]}, {"a": [114.0, 56.16]}, {"a": [114.52, 54.98]}, {"a": [114.68, 54.32]}, {"a": [114.75, 53.57]}, {"a": [114.62, 51.81]}, {"a": [114.72, 50.03]}, {"a": [115.05, 47.16]}, {"a": [115.73, 43.1]}, {"a": [115.91, 41.17]}, {"a": [115.89, 39.92]}, {"a": [115.69, 38.45]}, {"a": [115.41, 37.42]}, {"a": [114.86, 35.94]}, {"a": [114.09, 34.31]}, {"a": [112.4, 31.29]}, {"a": [111.31, 29.59]}, {"a": [110.41, 28.41]}, {"a": [108.44, 26.31]}, {"a": [107.08, 25.12]}, {"a": [106.34, 24.57]}, {"a": [105.38, 23.98]}, {"a": [103.54, 23.07]}, {"a": [101.54, 22.33]}, {"a": [99.92, 21.99]}, {"a": [98.22, 21.87]}, {"a": [95.41, 21.98]}, {"a": [92.98, 22.25]}, {"a": [90.92, 22.73]}, {"a": [87.51, 23.78]}, {"a": [79.33, 26.69]}, {"a": [76.0, 27.77]}, {"a": [71.87, 29.0]}, {"a": [68.62, 29.71]}, {"a": [66.57, 29.78]}, {"a": [66.06, 29.87]}, {"a": [65.32, 30.28]}, {"a": [64.29, 31.21]}, {"a": [63.81, 31.56]}, {"a": [63.38, 31.76]}, {"a": [62.72, 31.86]}, {"a": [62.28, 31.78]}, {"a": [61.83, 31.62]}, {"a": [58.22, 29.87]}, {"a": [57.26, 29.5]}, {"a": [56.24, 29.28]}, {"a": [54.68, 29.28]}, {"a": [54.17, 29.24]}, {"a": [53.82, 29.13]}, {"a": [53.4, 28.93]}, {"a": [52.91, 28.53]}, {"a": [52.54, 28.08]}, {"a": [50.85, 25.16]}, {"a": [50.32, 24.44]}, {"a": [49.7, 23.72]}, {"a": [48.7, 22.84]}, {"a": [47.37, 21.86]}, {"a": [46.34, 21.23]}, {"a": [45.3, 20.74]}, {"a": [41.69, 19.54]}, {"a": [40.73, 19.33]}, {"a": [39.4, 19.22]}, {"a": [38.3, 19.37]}, {"a": [37.33, 19.68]}, {"a": [36.01, 20.32]}], [{"a": [96.19, 75.89]}, {"a": [96.31, 76.75]}, {"a": [96.31, 77.93]}, {"a": [96.24, 78.89]}, {"a": [96.09, 79.46]}, {"a": [95.85, 79.96]}, {"a": [95.45, 80.47]}, {"a": [94.94, 80.88]}, {"a": [94.16, 81.25]}, {"a": [93.57, 81.39]}, {"a": [92.69, 81.47]}, {"a": [88.71, 81.45]}, {"a": [87.44, 81.55]}, {"a": [83.61, 82.46]}, {"a": [80.06, 83.21]}, {"a": [79.11, 83.31]}, {"a": [78.22, 83.18]}, {"a": [77.87, 83.05]}, {"a": [77.29, 82.72]}, {"a": [76.62, 82.12]}, {"a": [76.39, 81.8]}, {"a": [76.17, 81.32]}, {"a": [76.09, 80.81]}, {"a": [76.16, 80.3]}, {"a": [76.42, 79.75]}, {"a": [76.72, 79.36]}, {"a": [77.15, 78.97]}, {"a": [77.64, 78.65]}, {"a": [78.22, 78.37]}, {"a": [78.95, 78.11]}, {"a": [84.13, 76.9]}, {"a": [87.51, 75.95]}, {"a": [90.32, 75.38]}, {"a": [92.39, 74.82]}, {"a": [93.5, 74.58]}, {"a": [94.45, 74.52]}, {"a": [95.15, 74.67]}, {"a": [95.53, 74.88]}, {"a": [95.83, 75.18]}, {"a": [96.04, 75.49]}], [{"a": [51.23, 63.7]}, {"a": [51.29, 63.23]}, {"a": [51.56, 62.76]}, {"a": [52.01, 62.39]}, {"a": [52.55, 62.16]}, {"a": [53.06, 62.01]}, {"a": [53.95, 61.88]}, {"a": [56.9, 61.79]}, {"a": [58.74, 61.62]}, {"a": [60.81, 61.34]}, {"a": [63.62, 60.81]}, {"a": [64.5, 60.55]}, {"a": [65.46, 60.15]}, {"a": [66.39, 59.55]}, {"a": [67.49, 58.67]}, {"a": [67.96, 58.41]}, {"a": [68.36, 58.33]}, {"a": [68.76, 58.44]}, {"a": [69.08, 58.72]}, {"a": [69.31, 59.14]}, {"a": [69.7, 60.44]}, {"a": [69.96, 60.95]}, {"a": [70.49, 61.65]}, {"a": [71.16, 62.3]}, {"a": [72.61, 63.37]}, {"a": [73.87, 64.14]}, {"a": [74.82, 64.6]}, {"a": [76.0, 64.97]}, {"a": [76.68, 65.0]}, {"a": [77.41, 64.88]}, {"a": [77.86, 64.71]}, {"a": [78.74, 64.26]}, {"a": [80.65, 63.17]}, {"a": [81.54, 62.6]}, {"a": [82.28, 62.06]}, {"a": [84.72, 60.05]}, {"a": [85.31, 59.73]}, {"a": [85.76, 59.59]}, {"a": [86.33, 59.55]}, {"a": [86.92, 59.63]}, {"a": [88.12, 59.98]}, {"a": [89.36, 60.49]}, {"a": [89.96, 60.86]}, {"a": [90.23, 61.12]}, {"a": [90.5, 61.52]}, {"a": [90.6, 61.9]}, {"a": [90.53, 62.26]}, {"a": [90.28, 62.64]}, {"a": [89.89, 62.93]}, {"a": [89.5, 63.11]}, {"a": [86.85, 63.75]}, {"a": [86.04, 64.0]}, {"a": [80.65, 66.28]}, {"a": [79.85, 66.57]}, {"a": [76.45, 67.4]}, {"a": [75.71, 67.49]}, {"a": [75.05, 67.48]}, {"a": [74.39, 67.34]}, {"a": [73.79, 67.13]}, {"a": [73.13, 66.78]}, {"a": [71.95, 65.95]}, {"a": [69.86, 64.08]}, {"a": [69.28, 63.65]}, {"a": [68.78, 63.36]}, {"a": [68.33, 63.18]}, {"a": [67.67, 63.05]}, {"a": [67.15, 63.05]}, {"a": [66.49, 63.16]}, {"a": [65.67, 63.44]}, {"a": [64.67, 64.02]}, {"a": [64.01, 64.59]}, {"a": [63.57, 65.18]}, {"a": [63.33, 65.76]}, {"a": [63.27, 66.35]}, {"a": [63.35, 66.87]}, {"a": [63.63, 68.03]}, {"a": [63.65, 68.45]}, {"a": [63.53, 68.89]}, {"a": [63.27, 69.23]}, {"a": [62.94, 69.42]}, {"a": [62.63, 69.5]}, {"a": [60.81, 69.51]}, {"a": [59.92, 69.7]}, {"a": [58.96, 70.14]}, {"a": [56.31, 71.65]}, {"a": [55.79, 71.86]}, {"a": [55.21, 71.97]}, {"a": [54.57, 71.87]}, {"a": [54.12, 71.64]}, {"a": [53.75, 71.27]}, {"a": [53.46, 70.82]}, {"a": [53.17, 69.96]}, {"a": [52.91, 68.19]}, {"a": [52.67, 67.15]}, {"a": [52.23, 66.05]}, {"a": [51.42, 64.42]}], [{"a": [79.12, 40.76]}, {"a": [79.17, 41.27]}, {"a": [79.0, 41.99]}, {"a": [78.51, 42.87]}, {"a": [77.97, 43.62]}, {"a": [75.25, 46.94]}, {"a": [71.32, 51.3]}, {"a": [70.03, 53.05]}, {"a": [69.7, 53.36]}, {"a": [69.21, 53.57]}, {"a": [68.98, 53.57]}, {"a": [68.75, 53.49]}, {"a": [68.36, 53.16]}, {"a": [67.32, 51.26]}, {"a": [66.77, 50.58]}, {"a": [66.04, 49.88]}, {"a": [65.16, 49.12]}, {"a": [64.35, 48.52]}, {"a": [63.53, 48.01]}, {"a": [62.8, 47.66]}, {"a": [61.92, 47.34]}, {"a": [61.17, 47.17]}, {"a": [59.77, 47.05]}, {"a": [58.6, 47.14]}, {"a": [56.9, 47.35]}, {"a": [54.16, 47.8]}, {"a": [53.44, 47.81]}, {"a": [52.94, 47.7]}, {"a": [52.47, 47.42]}, {"a": [52.15, 47.05]}, {"a": [52.01, 46.68]}, {"a": [52.0, 46.13]}, {"a": [52.25, 45.52]}, {"a": [52.71, 44.99]}, {"a": [53.3, 44.57]}, {"a": [54.16, 44.16]}, {"a": [55.49, 43.71]}, {"a": [57.19, 43.33]}, {"a": [60.58, 42.85]}, {"a": [61.76, 42.52]}, {"a": [62.58, 42.19]}, {"a": [63.39, 41.76]}, {"a": [64.11, 41.28]}, {"a": [65.06, 40.42]}, {"a": [66.36, 38.99]}, {"a": [66.96, 38.56]}, {"a": [67.45, 38.38]}, {"a": [67.96, 38.33]}, {"a": [68.48, 38.4]}, {"a": [70.55, 39.04]}, {"a": [71.66, 39.24]}, {"a": [73.2, 39.33]}, {"a": [76.59, 39.36]}, {"a": [77.48, 39.44]}, {"a": [78.12, 39.63]}, {"a": [78.54, 39.9]}, {"a": [78.88, 40.25]}], [{"a": [96.75, 34.16]}, {"a": [97.24, 34.35]}, {"a": [97.66, 34.61]}, {"a": [97.99, 34.88]}, {"a": [98.51, 35.45]}, {"a": [98.99, 36.31]}, {"a": [99.19, 36.97]}, {"a": [99.24, 37.42]}, {"a": [99.23, 38.53]}, {"a": [98.68, 44.43]}, {"a": [98.25, 46.78]}, {"a": [97.82, 48.41]}, {"a": [97.4, 49.52]}, {"a": [96.92, 50.31]}, {"a": [96.29, 51.02]}, {"a": [95.48, 51.61]}, {"a": [94.75, 51.93]}, {"a": [93.5, 52.24]}, {"a": [92.32, 52.33]}, {"a": [91.73, 52.27]}, {"a": [91.29, 52.17]}, {"a": [90.67, 51.87]}, {"a": [90.12, 51.41]}, {"a": [89.76, 50.82]}, {"a": [89.6, 50.25]}, {"a": [89.59, 49.89]}, {"a": [89.69, 49.3]}, {"a": [90.15, 47.82]}, {"a": [90.43, 46.49]}, {"a": [90.58, 45.16]}, {"a": [90.61, 43.62]}, {"a": [90.51, 42.21]}, {"a": [90.36, 41.26]}, {"a": [90.14, 40.44]}, {"a": [89.46, 38.81]}, {"a": [89.23, 38.08]}, {"a": [89.18, 37.63]}, {"a": [89.29, 37.06]}, {"a": [89.49, 36.64]}, {"a": [90.02, 36.03]}, {"a": [90.7, 35.55]}, {"a": [91.21, 35.32]}, {"a": [95.27, 34.2]}, {"a": [96.0, 34.09]}]], "xor": true}], "motifs": {}, "images": {}};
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
