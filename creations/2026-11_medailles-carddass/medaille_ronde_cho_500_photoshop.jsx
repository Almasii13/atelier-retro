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
  var SCENE = {"titre": "M\u00e9daille ronde \u8d85 or (carte 500) \u2014 11,1 mm", "fichier": "medaille_ronde_cho_500", "largeur": 143, "hauteur": 143, "reperes": {"coupe": [0.0, 142.51181102362207, 0.0, 142.51181102362207], "secu": [0.0, 142.51181102362207, 0.0, 142.51181102362207]}, "plis": [], "polices": [], "items": [{"calque": "medaille", "calqueNom": "M\u00e9daille ronde \u8d85 or (carte 500)", "groupe": "M\u00e9daille", "nom": "M\u00e9daille \u2013 d\u00e9grad\u00e9 ", "type": "degrade", "chemins": [[{"a": [137.11, 71.48]}, {"a": [136.96, 75.73]}, {"a": [136.52, 80.03]}, {"a": [135.84, 84.28]}, {"a": [134.86, 88.43]}, {"a": [133.59, 92.58]}, {"a": [132.08, 96.58]}, {"a": [130.32, 100.49]}, {"a": [128.32, 104.3]}, {"a": [126.03, 107.91]}, {"a": [123.54, 111.43]}, {"a": [120.8, 114.75]}, {"a": [117.87, 117.87]}, {"a": [114.75, 120.8]}, {"a": [111.43, 123.54]}, {"a": [107.91, 126.03]}, {"a": [104.3, 128.32]}, {"a": [100.49, 130.32]}, {"a": [96.58, 132.08]}, {"a": [92.58, 133.59]}, {"a": [88.43, 134.86]}, {"a": [84.28, 135.84]}, {"a": [80.03, 136.52]}, {"a": [75.73, 136.96]}, {"a": [71.48, 137.11]}, {"a": [67.19, 136.96]}, {"a": [62.89, 136.52]}, {"a": [58.64, 135.84]}, {"a": [54.49, 134.86]}, {"a": [50.34, 133.59]}, {"a": [46.34, 132.08]}, {"a": [42.43, 130.32]}, {"a": [38.67, 128.32]}, {"a": [35.01, 126.03]}, {"a": [31.49, 123.54]}, {"a": [28.17, 120.8]}, {"a": [25.05, 117.87]}, {"a": [22.12, 114.75]}, {"a": [19.38, 111.43]}, {"a": [16.89, 107.91]}, {"a": [14.6, 104.3]}, {"a": [12.6, 100.49]}, {"a": [10.84, 96.58]}, {"a": [9.33, 92.58]}, {"a": [8.06, 88.43]}, {"a": [7.08, 84.28]}, {"a": [6.4, 80.03]}, {"a": [5.96, 75.73]}, {"a": [5.86, 71.48]}, {"a": [5.96, 67.19]}, {"a": [6.4, 62.89]}, {"a": [7.08, 58.64]}, {"a": [8.06, 54.49]}, {"a": [9.33, 50.34]}, {"a": [10.84, 46.34]}, {"a": [12.6, 42.43]}, {"a": [14.6, 38.67]}, {"a": [16.89, 35.01]}, {"a": [19.38, 31.49]}, {"a": [22.12, 28.17]}, {"a": [25.05, 25.05]}, {"a": [28.17, 22.12]}, {"a": [31.49, 19.38]}, {"a": [35.01, 16.89]}, {"a": [38.62, 14.6]}, {"a": [42.43, 12.6]}, {"a": [46.34, 10.84]}, {"a": [50.34, 9.33]}, {"a": [54.49, 8.06]}, {"a": [58.64, 7.08]}, {"a": [62.89, 6.4]}, {"a": [67.19, 5.96]}, {"a": [71.48, 5.86]}, {"a": [75.73, 5.96]}, {"a": [80.03, 6.4]}, {"a": [84.28, 7.08]}, {"a": [88.43, 8.06]}, {"a": [92.58, 9.33]}, {"a": [96.58, 10.84]}, {"a": [100.49, 12.6]}, {"a": [104.3, 14.6]}, {"a": [107.91, 16.89]}, {"a": [111.43, 19.38]}, {"a": [114.75, 22.12]}, {"a": [117.87, 25.05]}, {"a": [120.8, 28.17]}, {"a": [123.54, 31.49]}, {"a": [126.03, 35.01]}, {"a": [128.32, 38.67]}, {"a": [130.32, 42.43]}, {"a": [132.08, 46.34]}, {"a": [133.59, 50.34]}, {"a": [134.86, 54.49]}, {"a": [135.84, 58.64]}, {"a": [136.52, 62.89]}, {"a": [136.96, 67.19]}]], "angle": -45, "stops": [{"c": [189, 150, 54], "pos": 0}, {"c": [190, 158, 63], "pos": 0.16699999999999998}, {"c": [188, 151, 59], "pos": 0.33299999999999996}, {"c": [187, 157, 80], "pos": 0.5}, {"c": [187, 156, 72], "pos": 0.667}, {"c": [190, 150, 57], "pos": 0.833}, {"c": [188, 150, 62], "pos": 1}]}, {"calque": "medaille", "calqueNom": "M\u00e9daille ronde \u8d85 or (carte 500)", "groupe": "M\u00e9daille", "nom": "\u8d85", "type": "forme", "couleur": [13, 11, 10], "chemins": [[{"a": [42.75, 20.79]}, {"a": [42.05, 21.41]}, {"a": [41.53, 22.13]}, {"a": [41.28, 22.68]}, {"a": [41.18, 23.48]}, {"a": [41.24, 23.99]}, {"a": [41.48, 24.8]}, {"a": [42.92, 27.61]}, {"a": [43.22, 28.49]}, {"a": [43.37, 29.16]}, {"a": [43.51, 30.26]}, {"a": [43.53, 31.45]}, {"a": [43.33, 32.44]}, {"a": [42.89, 33.29]}, {"a": [42.5, 33.72]}, {"a": [42.01, 34.07]}, {"a": [41.55, 34.29]}, {"a": [40.92, 34.48]}, {"a": [35.76, 35.27]}, {"a": [33.47, 35.57]}, {"a": [32.76, 35.73]}, {"a": [32.2, 35.93]}, {"a": [31.42, 36.41]}, {"a": [31.03, 36.78]}, {"a": [30.7, 37.21]}, {"a": [30.26, 38.09]}, {"a": [30.1, 38.98]}, {"a": [30.12, 39.56]}, {"a": [30.26, 40.16]}, {"a": [30.56, 40.88]}, {"a": [30.95, 41.6]}, {"a": [31.42, 42.3]}, {"a": [31.91, 42.86]}, {"a": [32.72, 43.61]}, {"a": [33.21, 43.96]}, {"a": [34.28, 44.64]}, {"a": [35.54, 45.18]}, {"a": [40.98, 46.44]}, {"a": [41.86, 46.8]}, {"a": [42.32, 47.13]}, {"a": [42.75, 47.66]}, {"a": [42.89, 47.98]}, {"a": [42.99, 48.45]}, {"a": [42.96, 49.17]}, {"a": [42.69, 50.03]}, {"a": [42.44, 50.53]}, {"a": [42.07, 51.07]}, {"a": [41.34, 51.9]}, {"a": [40.14, 52.89]}, {"a": [39.46, 53.39]}, {"a": [38.84, 53.74]}, {"a": [38.24, 53.95]}, {"a": [37.81, 54.01]}, {"a": [36.04, 53.87]}, {"a": [35.09, 53.95]}, {"a": [31.12, 54.77]}, {"a": [29.2, 55.26]}, {"a": [28.22, 55.71]}, {"a": [27.56, 56.23]}, {"a": [27.09, 56.89]}, {"a": [26.91, 57.45]}, {"a": [26.89, 57.73]}, {"a": [26.92, 58.23]}, {"a": [27.1, 58.79]}, {"a": [27.69, 59.76]}, {"a": [28.95, 61.03]}, {"a": [29.78, 61.72]}, {"a": [30.48, 62.21]}, {"a": [31.41, 62.68]}, {"a": [33.32, 63.34]}, {"a": [35.39, 64.16]}, {"a": [36.42, 64.44]}, {"a": [38.93, 64.85]}, {"a": [39.95, 65.17]}, {"a": [40.43, 65.42]}, {"a": [41.01, 65.84]}, {"a": [41.57, 66.43]}, {"a": [41.88, 66.91]}, {"a": [42.35, 67.91]}, {"a": [42.57, 68.71]}, {"a": [42.73, 69.82]}, {"a": [42.89, 72.11]}, {"a": [42.64, 78.31]}, {"a": [42.19, 84.15]}, {"a": [42.06, 85.23]}, {"a": [41.83, 86.08]}, {"a": [41.53, 86.59]}, {"a": [41.18, 86.82]}, {"a": [41.0, 86.8]}, {"a": [40.83, 86.71]}, {"a": [40.59, 86.37]}, {"a": [40.4, 85.79]}, {"a": [39.84, 81.93]}, {"a": [39.55, 80.75]}, {"a": [39.2, 79.72]}, {"a": [38.77, 78.68]}, {"a": [38.2, 77.65]}, {"a": [37.65, 76.86]}, {"a": [36.89, 75.96]}, {"a": [35.53, 74.7]}, {"a": [34.66, 74.06]}, {"a": [33.76, 73.57]}, {"a": [33.11, 73.35]}, {"a": [32.41, 73.32]}, {"a": [31.75, 73.51]}, {"a": [31.32, 73.81]}, {"a": [30.96, 74.24]}, {"a": [30.74, 74.69]}, {"a": [30.6, 75.23]}, {"a": [30.55, 75.81]}, {"a": [30.63, 76.77]}, {"a": [31.27, 80.16]}, {"a": [31.47, 81.77]}, {"a": [31.49, 82.81]}, {"a": [31.43, 83.7]}, {"a": [31.09, 85.92]}, {"a": [30.64, 87.54]}, {"a": [29.51, 90.26]}, {"a": [27.57, 95.44]}, {"a": [26.51, 98.82]}, {"a": [25.25, 101.93]}, {"a": [24.81, 103.48]}, {"a": [24.36, 105.69]}, {"a": [24.28, 106.36]}, {"a": [24.23, 107.46]}, {"a": [24.28, 108.2]}, {"a": [24.47, 109.38]}, {"a": [24.75, 110.56]}, {"a": [25.08, 111.52]}, {"a": [25.42, 112.25]}, {"a": [25.74, 112.75]}, {"a": [26.3, 113.42]}, {"a": [27.15, 114.16]}, {"a": [27.8, 114.54]}, {"a": [28.6, 114.84]}, {"a": [29.49, 114.96]}, {"a": [30.08, 114.92]}, {"a": [31.02, 114.64]}, {"a": [31.75, 114.25]}, {"a": [32.38, 113.76]}, {"a": [33.16, 113.01]}, {"a": [33.83, 112.17]}, {"a": [34.34, 111.38]}, {"a": [34.8, 110.49]}, {"a": [36.22, 107.31]}, {"a": [37.1, 104.98]}, {"a": [37.48, 104.16]}, {"a": [37.76, 103.76]}, {"a": [38.15, 103.43]}, {"a": [38.54, 103.28]}, {"a": [38.86, 103.25]}, {"a": [39.48, 103.42]}, {"a": [40.2, 103.83]}, {"a": [43.22, 106.32]}, {"a": [44.77, 107.39]}, {"a": [45.65, 107.88]}, {"a": [48.97, 109.56]}, {"a": [50.89, 110.67]}, {"a": [52.88, 111.93]}, {"a": [53.76, 112.42]}, {"a": [54.87, 112.83]}, {"a": [58.27, 113.79]}, {"a": [63.66, 114.97]}, {"a": [65.8, 115.26]}, {"a": [68.45, 115.45]}, {"a": [74.22, 116.03]}, {"a": [78.71, 116.12]}, {"a": [86.53, 116.9]}, {"a": [88.75, 116.99]}, {"a": [92.66, 117.27]}, {"a": [98.79, 117.27]}, {"a": [102.18, 117.54]}, {"a": [103.22, 117.54]}, {"a": [104.33, 117.41]}, {"a": [106.24, 117.08]}, {"a": [107.28, 116.83]}, {"a": [108.6, 116.36]}, {"a": [109.83, 115.63]}, {"a": [110.37, 115.18]}, {"a": [110.94, 114.62]}, {"a": [111.87, 113.36]}, {"a": [112.32, 112.56]}, {"a": [113.86, 109.45]}, {"a": [114.25, 108.57]}, {"a": [114.47, 107.91]}, {"a": [114.61, 107.24]}, {"a": [114.65, 106.51]}, {"a": [114.55, 105.87]}, {"a": [114.33, 105.28]}, {"a": [114.02, 104.82]}, {"a": [113.66, 104.48]}, {"a": [112.77, 104.01]}, {"a": [111.99, 103.8]}, {"a": [110.96, 103.67]}, {"a": [106.9, 103.54]}, {"a": [102.47, 103.24]}, {"a": [94.07, 103.04]}, {"a": [88.75, 102.7]}, {"a": [83.8, 102.62]}, {"a": [81.67, 102.51]}, {"a": [75.31, 102.36]}, {"a": [71.63, 102.11]}, {"a": [67.79, 101.73]}, {"a": [64.98, 101.55]}, {"a": [64.03, 101.55]}, {"a": [62.41, 101.65]}, {"a": [60.85, 101.6]}, {"a": [59.01, 101.3]}, {"a": [57.84, 101.01]}, {"a": [56.99, 100.68]}, {"a": [56.35, 100.25]}, {"a": [55.78, 99.66]}, {"a": [55.33, 98.8]}, {"a": [55.15, 97.94]}, {"a": [55.13, 97.05]}, {"a": [55.25, 95.96]}, {"a": [55.63, 93.96]}, {"a": [55.74, 93.14]}, {"a": [55.82, 91.15]}, {"a": [56.01, 89.83]}, {"a": [56.16, 89.25]}, {"a": [56.42, 88.54]}, {"a": [56.72, 88.02]}, {"a": [57.05, 87.63]}, {"a": [57.51, 87.26]}, {"a": [58.16, 86.92]}, {"a": [58.95, 86.71]}, {"a": [59.74, 86.57]}, {"a": [61.73, 86.38]}, {"a": [64.32, 86.38]}, {"a": [66.75, 86.32]}, {"a": [67.7, 86.41]}, {"a": [68.18, 86.57]}, {"a": [68.64, 86.79]}, {"a": [69.1, 87.17]}, {"a": [69.4, 87.51]}, {"a": [69.91, 88.37]}, {"a": [70.28, 89.45]}, {"a": [70.46, 90.35]}, {"a": [70.56, 91.53]}, {"a": [70.56, 93.22]}, {"a": [70.71, 94.48]}, {"a": [71.13, 95.8]}, {"a": [71.74, 96.96]}, {"a": [72.53, 97.97]}, {"a": [73.37, 98.69]}, {"a": [74.44, 99.32]}, {"a": [75.47, 99.7]}, {"a": [76.58, 99.95]}, {"a": [77.31, 100.04]}, {"a": [79.01, 100.08]}, {"a": [89.12, 99.6]}, {"a": [91.48, 99.57]}, {"a": [95.02, 99.83]}, {"a": [99.08, 99.9]}, {"a": [102.54, 100.18]}, {"a": [106.17, 100.29]}, {"a": [107.13, 100.21]}, {"a": [108.08, 100.02]}, {"a": [109.92, 99.45]}, {"a": [111.08, 98.86]}, {"a": [111.71, 98.4]}, {"a": [112.33, 97.8]}, {"a": [113.18, 96.75]}, {"a": [114.16, 95.21]}, {"a": [114.66, 94.1]}, {"a": [114.9, 93.22]}, {"a": [115.92, 85.76]}, {"a": [115.97, 81.11]}, {"a": [115.92, 80.08]}, {"a": [115.79, 78.97]}, {"a": [115.42, 77.2]}, {"a": [114.99, 75.59]}, {"a": [114.39, 74.18]}, {"a": [112.75, 71.45]}, {"a": [112.2, 70.41]}, {"a": [111.88, 69.46]}, {"a": [111.84, 68.71]}, {"a": [112.01, 67.91]}, {"a": [112.37, 67.19]}, {"a": [112.97, 66.34]}, {"a": [114.32, 64.76]}, {"a": [114.85, 63.87]}, {"a": [115.07, 63.3]}, {"a": [115.66, 61.33]}, {"a": [116.84, 58.31]}, {"a": [117.13, 57.27]}, {"a": [117.45, 54.54]}, {"a": [118.11, 50.63]}, {"a": [118.17, 49.3]}, {"a": [118.07, 47.16]}, {"a": [118.08, 45.84]}, {"a": [118.4, 42.44]}, {"a": [118.37, 41.55]}, {"a": [118.24, 40.74]}, {"a": [117.81, 39.19]}, {"a": [117.19, 37.49]}, {"a": [116.25, 35.73]}, {"a": [114.33, 32.78]}, {"a": [113.05, 31.13]}, {"a": [112.5, 30.52]}, {"a": [111.67, 29.78]}, {"a": [110.15, 28.66]}, {"a": [109.19, 28.07]}, {"a": [108.17, 27.53]}, {"a": [106.31, 26.79]}, {"a": [104.02, 26.16]}, {"a": [102.26, 25.9]}, {"a": [100.11, 25.81]}, {"a": [98.79, 25.93]}, {"a": [96.5, 26.34]}, {"a": [94.59, 26.62]}, {"a": [91.63, 27.22]}, {"a": [89.12, 27.88]}, {"a": [85.35, 29.14]}, {"a": [83.07, 29.86]}, {"a": [76.94, 31.47]}, {"a": [75.17, 31.75]}, {"a": [73.11, 31.88]}, {"a": [72.22, 32.01]}, {"a": [71.26, 32.27]}, {"a": [69.71, 32.85]}, {"a": [69.04, 33.04]}, {"a": [68.23, 33.16]}, {"a": [67.43, 33.1]}, {"a": [66.32, 32.79]}, {"a": [63.95, 31.88]}, {"a": [62.77, 31.61]}, {"a": [60.26, 31.25]}, {"a": [59.33, 30.94]}, {"a": [58.72, 30.62]}, {"a": [58.04, 30.08]}, {"a": [57.7, 29.73]}, {"a": [56.62, 28.41]}, {"a": [55.62, 26.99]}, {"a": [54.27, 24.89]}, {"a": [53.42, 23.79]}, {"a": [52.78, 23.17]}, {"a": [52.11, 22.65]}, {"a": [50.52, 21.74]}, {"a": [46.97, 20.17]}, {"a": [46.17, 19.92]}, {"a": [45.57, 19.84]}, {"a": [44.77, 19.89]}, {"a": [44.18, 20.04]}, {"a": [43.37, 20.38]}], [{"a": [99.37, 80.33]}, {"a": [99.52, 81.41]}, {"a": [99.47, 82.52]}, {"a": [99.25, 83.46]}, {"a": [98.86, 84.3]}, {"a": [98.39, 84.93]}, {"a": [97.67, 85.52]}, {"a": [96.71, 85.97]}, {"a": [95.91, 86.19]}, {"a": [94.59, 86.43]}, {"a": [93.18, 86.6]}, {"a": [88.68, 86.93]}, {"a": [84.39, 87.41]}, {"a": [82.99, 87.45]}, {"a": [82.48, 87.39]}, {"a": [81.82, 87.24]}, {"a": [81.19, 86.97]}, {"a": [80.66, 86.64]}, {"a": [80.26, 86.28]}, {"a": [79.88, 85.8]}, {"a": [79.7, 85.48]}, {"a": [79.51, 84.94]}, {"a": [79.45, 84.58]}, {"a": [79.46, 84.1]}, {"a": [79.6, 83.56]}, {"a": [79.79, 83.18]}, {"a": [80.04, 82.85]}, {"a": [80.47, 82.46]}, {"a": [81.47, 81.93]}, {"a": [82.55, 81.56]}, {"a": [88.23, 80.01]}, {"a": [90.67, 79.46]}, {"a": [93.84, 78.62]}, {"a": [94.95, 78.41]}, {"a": [96.06, 78.29]}, {"a": [96.78, 78.3]}, {"a": [97.57, 78.44]}, {"a": [98.16, 78.7]}, {"a": [98.71, 79.15]}, {"a": [99.17, 79.8]}], [{"a": [55.41, 65.67]}, {"a": [55.52, 65.04]}, {"a": [55.84, 64.57]}, {"a": [56.37, 64.17]}, {"a": [57.18, 63.86]}, {"a": [58.12, 63.67]}, {"a": [59.44, 63.52]}, {"a": [64.69, 63.32]}, {"a": [66.09, 63.18]}, {"a": [67.12, 62.97]}, {"a": [68.52, 62.62]}, {"a": [69.4, 62.3]}, {"a": [70.34, 61.83]}, {"a": [72.02, 60.73]}, {"a": [72.46, 60.55]}, {"a": [72.86, 60.51]}, {"a": [73.27, 60.65]}, {"a": [73.66, 61.07]}, {"a": [74.91, 63.92]}, {"a": [75.47, 64.78]}, {"a": [76.02, 65.48]}, {"a": [76.85, 66.3]}, {"a": [77.63, 66.88]}, {"a": [78.49, 67.36]}, {"a": [79.23, 67.64]}, {"a": [80.19, 67.82]}, {"a": [81.3, 67.82]}, {"a": [82.48, 67.59]}, {"a": [83.58, 67.18]}, {"a": [84.31, 66.79]}, {"a": [85.25, 66.13]}, {"a": [87.56, 64.0]}, {"a": [88.27, 63.43]}, {"a": [88.92, 63.06]}, {"a": [89.57, 62.88]}, {"a": [90.16, 62.92]}, {"a": [90.67, 63.06]}, {"a": [91.26, 63.35]}, {"a": [92.12, 63.93]}, {"a": [92.83, 64.53]}, {"a": [93.23, 65.02]}, {"a": [93.49, 65.5]}, {"a": [93.56, 65.96]}, {"a": [93.4, 66.4]}, {"a": [93.1, 66.76]}, {"a": [92.64, 67.06]}, {"a": [91.76, 67.4]}, {"a": [88.98, 68.09]}, {"a": [84.17, 69.39]}, {"a": [80.63, 69.98]}, {"a": [79.6, 70.07]}, {"a": [78.93, 70.06]}, {"a": [78.2, 69.94]}, {"a": [77.03, 69.54]}, {"a": [76.08, 69.0]}, {"a": [73.74, 67.33]}, {"a": [72.66, 66.8]}, {"a": [72.22, 66.65]}, {"a": [71.41, 66.48]}, {"a": [70.89, 66.47]}, {"a": [70.38, 66.55]}, {"a": [69.68, 66.81]}, {"a": [69.22, 67.11]}, {"a": [68.7, 67.6]}, {"a": [68.42, 67.98]}, {"a": [68.16, 68.45]}, {"a": [67.97, 68.95]}, {"a": [67.66, 70.52]}, {"a": [67.47, 71.11]}, {"a": [67.12, 71.67]}, {"a": [66.67, 72.04]}, {"a": [66.04, 72.34]}, {"a": [63.21, 72.98]}, {"a": [60.71, 73.73]}, {"a": [59.61, 73.98]}, {"a": [58.89, 74.0]}, {"a": [58.23, 73.86]}, {"a": [57.7, 73.57]}, {"a": [57.27, 73.13]}, {"a": [57.0, 72.63]}, {"a": [56.67, 71.65]}, {"a": [56.14, 68.64]}, {"a": [55.5, 66.36]}], [{"a": [58.22, 47.07]}, {"a": [58.65, 46.56]}, {"a": [59.21, 46.14]}, {"a": [59.9, 45.77]}, {"a": [60.41, 45.58]}, {"a": [61.89, 45.21]}, {"a": [65.64, 44.65]}, {"a": [66.61, 44.41]}, {"a": [67.57, 44.07]}, {"a": [68.43, 43.64]}, {"a": [69.19, 43.15]}, {"a": [69.71, 42.72]}, {"a": [70.9, 41.58]}, {"a": [71.45, 41.16]}, {"a": [71.97, 40.93]}, {"a": [72.61, 40.81]}, {"a": [73.26, 40.83]}, {"a": [73.77, 40.92]}, {"a": [75.83, 41.45]}, {"a": [77.17, 41.72]}, {"a": [78.42, 41.88]}, {"a": [80.85, 42.07]}, {"a": [81.79, 42.25]}, {"a": [82.56, 42.6]}, {"a": [83.04, 43.02]}, {"a": [83.4, 43.62]}, {"a": [83.52, 44.16]}, {"a": [83.46, 44.81]}, {"a": [83.3, 45.32]}, {"a": [82.95, 45.98]}, {"a": [82.47, 46.73]}, {"a": [81.5, 47.98]}, {"a": [80.37, 49.29]}, {"a": [77.96, 51.72]}, {"a": [76.78, 53.01]}, {"a": [76.19, 53.74]}, {"a": [75.51, 54.77]}, {"a": [74.27, 57.03]}, {"a": [73.96, 57.4]}, {"a": [73.58, 57.59]}, {"a": [73.21, 57.52]}, {"a": [72.86, 57.14]}, {"a": [71.68, 54.7]}, {"a": [70.69, 53.16]}, {"a": [69.68, 52.0]}, {"a": [68.51, 51.04]}, {"a": [67.64, 50.52]}, {"a": [67.12, 50.28]}, {"a": [66.32, 49.99]}, {"a": [65.43, 49.77]}, {"a": [64.17, 49.56]}, {"a": [62.62, 49.39]}, {"a": [59.76, 49.32]}, {"a": [59.14, 49.23]}, {"a": [58.7, 49.09]}, {"a": [58.25, 48.77]}, {"a": [57.96, 48.27]}, {"a": [57.94, 47.67]}], [{"a": [101.92, 38.13]}, {"a": [102.46, 38.37]}, {"a": [102.99, 38.74]}, {"a": [103.43, 39.24]}, {"a": [103.67, 39.63]}, {"a": [103.87, 40.11]}, {"a": [104.07, 40.82]}, {"a": [104.21, 42.22]}, {"a": [104.14, 43.99]}, {"a": [103.86, 45.77]}, {"a": [102.28, 52.25]}, {"a": [102.02, 53.06]}, {"a": [101.54, 54.06]}, {"a": [100.95, 54.84]}, {"a": [100.28, 55.44]}, {"a": [99.44, 55.92]}, {"a": [98.49, 56.22]}, {"a": [97.54, 56.35]}, {"a": [96.57, 56.33]}, {"a": [95.85, 56.22]}, {"a": [95.29, 56.07]}, {"a": [94.72, 55.79]}, {"a": [94.24, 55.38]}, {"a": [93.9, 54.81]}, {"a": [93.75, 54.21]}, {"a": [93.79, 53.22]}, {"a": [94.55, 49.23]}, {"a": [94.72, 47.54]}, {"a": [94.7, 46.21]}, {"a": [94.56, 44.88]}, {"a": [94.04, 42.44]}, {"a": [93.91, 41.57]}, {"a": [93.95, 40.93]}, {"a": [94.08, 40.46]}, {"a": [94.35, 39.96]}, {"a": [94.69, 39.57]}, {"a": [95.05, 39.29]}, {"a": [95.72, 38.89]}, {"a": [96.79, 38.46]}, {"a": [98.12, 38.12]}, {"a": [99.45, 37.92]}, {"a": [100.7, 37.92]}, {"a": [101.36, 38.0]}]], "xor": true}], "motifs": {}, "images": {}};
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
