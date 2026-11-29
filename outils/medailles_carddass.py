#!/usr/bin/env python3
"""Médailles de coin des cartes Carddass custom (boule à 4 étoiles, carré Z argent, carré 超 or, médaille ronde 超
de la carte n° 500). Une fiche par médaille (modèle carte-carddass-or, page = médaille + 0,5 mm).

  python3 outils/medailles_carddass.py

Mesures sur les maquettes redressées à 40 px/mm (ref/, carte 65 × 90 calée sur ses bords) :
 - formes (disque, carrés arrondis) ajustées par moindres carrés ;
 - étoiles : centre, rayon de pointe et rayon de creux mesurés, étoiles régulières droites ;
 - Z et 超 : détourage vectoriel du motif noir (outils/detourage_glyphe.py), trous en evenodd.
Pas de prisme : fond doré / argenté en dégradé lisse, couleurs relevées sous le prisme.
"""
import json, math, pathlib, sys
import numpy as np
import cv2

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from detourage_glyphe import contours, overlay, K  # noqa: E402
from or_carddass import rrect, hexa  # noqa: E402
from courbes_bezier import tracer, chemin_svg  # noqa: E402

D = pathlib.Path(__file__).resolve().parent.parent / "creations" / "2026-11_medailles-carddass"
REF = D / "ref"
MARGE = 0.5
NOIR = "#0d0b0a"


def etoile(c, R, r, rot=-90):
    return [[round(c[0] + (R if k % 2 == 0 else r) * math.cos(math.radians(rot + 36 * k)), 3),
             round(c[1] + (R if k % 2 == 0 else r) * math.sin(math.radians(rot + 36 * k)), 3)] for k in range(10)]


def cercle(c, r, n=96):
    return [[round(c[0] + r * math.cos(2 * math.pi * k / n), 3), round(c[1] + r * math.sin(2 * math.pi * k / n), 3)] for k in range(n)]


def degrade(img, forme_pts, exclus_noir=True, n=7, angle=135, eclair=1.0):
    """Dégradé lisse sous le prisme : médianes de couleur par bandes perpendiculaires à l'angle (sans le noir)."""
    m = np.zeros(img.shape[:2], np.uint8)
    cv2.fillPoly(m, [np.round(np.array(forme_pts) * K).astype(np.int32)], 1)
    m = cv2.erode(m, np.ones((9, 9), np.uint8)) > 0
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    if exclus_noir:
        m &= g > 110
    ys, xs = np.where(m)
    t = math.radians(angle)
    d = np.array([math.sin(t), -math.cos(t)])
    pr = np.stack([xs, ys], 1) @ d
    a, b = pr.min(), pr.max()
    col = img[ys, xs][:, ::-1].astype(float)
    stops = []
    for k in range(n):
        s = np.abs((pr - a) / (b - a) - k / (n - 1)) < 0.6 / (n - 1)
        stops.append([round(100 * k / (n - 1), 1), hexa(np.median(col[s], 0) * eclair)])
    return stops


def decaler(pts, o):
    return [[round(x - o[0], 3), round(y - o[1], 3)] for x, y in pts]


def boite(pts):
    a = np.array(pts)
    return [round(float(v), 3) for v in (*a.min(0), *a.max(0))]


def fiche(nom, titre, forme, stops, angle, motifs, libelle_motif, ref_img, ref_box, plume=False):
    b = boite(forme)
    o = (b[0] - MARGE, b[1] - MARGE)
    L, H = round(b[2] - b[0] + 2 * MARGE, 3), round(b[3] - b[1] + 2 * MARGE, 3)
    f = decaler(forme, o)
    el = [{"k": "deg", "g": "Médaille", "n": "Médaille – fond " + ("or" if "argent" not in titre else "argent"),
           "b": boite(f), "p": f, "a": angle, "s": stops},
          ({"k": "bez", "g": "Médaille", "n": libelle_motif, "c": NOIR, "d": chemin_svg(motifs, o)} if plume else
           {"k": "polys", "g": "Médaille", "n": libelle_motif, "c": NOIR, "eo": True, "p": [decaler(p, o) for p in motifs]})]
    F = {"modele": "carte-carddass-or", "titre_fichier": titre, "format": {"largeur": L, "hauteur": H},
         "fond_perdu": 0, "securite": 0, "rayon": 0,
         "geo": {"repere": [0, 0, 0], "calques": [{"id": "medaille", "el": el}], "styles": {}},
         "images": {}, "libelles_calques": {"medaille": titre.split(" — ")[0]}, "cibles": {}, "calage": {}}
    (D / f"{nom}.json").write_text(json.dumps(F, ensure_ascii=False, indent=1), encoding="utf-8")
    # contrôle : contours posés sur la maquette
    overlay(ref_img, ref_box, [forme] + ([[q['a'] for q in m] for m in motifs] if plume else motifs), str(D / f"{nom}_controle.png"), z=3)
    print("ok", nom, L, "×", H, "mm")


def main():
    # 1) boule à 4 étoiles — disque centre (9,850 ; 7,973) r 5,58 ; étoiles R 1,555 / r 0,66, centrées sur le disque
    img = cv2.imread(str(REF / "boule_4_etoiles_redressee.png"))
    C, R = (9.850, 7.973), 5.582
    stars = [etoile((C[0] + dx, C[1] + dy), 1.555, 0.66) for dy in (-2.02, 2.02) for dx in (-2.105, 2.105)]
    disque = cercle(C, R)
    fiche("medaille_boule_4_etoiles", "Médaille boule 4 étoiles — 11,2 mm", disque,
          degrade(img, disque, angle=135), 135, stars, "4 étoiles", img, [C[0] - R - .4, C[1] - R - .4, C[0] + R + .4, C[1] + R + .4])

    # 2) carré Z argent — [3,975 ; 2,575 ; 14,575 ; 13,125] rayon 0,8 ; Z détouré (contour droit, simplifié)
    img = cv2.imread(str(REF / "z_redressee.png"))
    SQ = [3.975, 2.575, 14.575, 13.125]
    carre = [[round(x, 3), round(y, 3)] for x, y in rrect(SQ, 0.8, 10)]
    # Z : détourage simplifié (23 sommets, tolérance 0,08 mm) puis horizontales recalées (lettre à arêtes droites)
    Z = [[[13.5, 3.76], [6.05, 3.76], [5.419, 8.037], [5.681, 8.0], [7.544, 5.603], [9.525, 5.603], [9.6, 5.694],
          [8.694, 6.872], [7.231, 6.872], [7.744, 8.031], [5.081, 11.325], [5.006, 11.735], [11.881, 11.735],
          [12.719, 7.613], [12.562, 7.625], [10.531, 9.65], [9.106, 9.65], [9.037, 9.588], [9.694, 8.76],
          [10.694, 8.76], [10.819, 8.694], [10.444, 7.725], [13.506, 3.975]]]
    fiche("medaille_carre_z", "Médaille carré Z argent — 10,6 × 10,55 mm", carre,
          degrade(img, carre, angle=135), 135, Z, "Z", img, [SQ[0] - .4, SQ[1] - .4, SQ[2] + .4, SQ[3] + .4])

    # 3) carré 超 or — même carré ; 超 détouré
    img = cv2.imread(str(REF / "cho_carre_redressee.png"))
    carre = [[round(x, 3), round(y, 3)] for x, y in rrect(SQ, 0.8, 10)]
    CH = contours(img, [4.3, 2.9, 14.25, 12.8], 60, blur=1.2, eps=0.002, lisse_mm=0.22)
    fiche("medaille_carre_cho", "Médaille carré 超 or — 10,6 × 10,55 mm", carre,
          degrade(img, carre, angle=135), 135, [tracer(c, tol=0.025) for c in CH], "超", img, [SQ[0] - .4, SQ[1] - .4, SQ[2] + .4, SQ[3] + .4], plume=True)

    # 4) médaille ronde 超 (carte 500, sens de lecture paysage) — disque (8,986 ; 56,420) r 5,53 ; 超 détouré (photo :
    #    lissage plus fort)
    img = cv2.imread(str(REF / "cho_rond_500_redressee.png"))
    C, R = (8.986, 56.420), 5.533

    def clip(cm, X0, Y0, S):
        cv2.circle(cm, (int((C[0] - X0) * S), int((C[1] - Y0) * S)), int((R - 0.25) * S), 1, -1)
    G = contours(img, [C[0] - R, C[1] - R, C[0] + R, C[1] + R], 85, blur=2.0, eps=0.002, clip=clip, lisse_mm=0.32)
    disque = cercle(C, R)
    fiche("medaille_ronde_cho_500", "Médaille ronde 超 or (carte 500) — 11,1 mm", disque,
          degrade(img, disque, angle=135, eclair=1.08), 135, [tracer(c, tol=0.03) for c in G], "超", img, [C[0] - R - .4, C[1] - R - .4, C[0] + R + .4, C[1] + R + .4], plume=True)


if __name__ == "__main__":
    main()
