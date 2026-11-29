"""Détourage vectoriel d'un motif sombre (caractère, lettre) sur une photo redressée à 40 px/mm.

contours() : sur-échantillonnage ×4, flou léger, seuil, contours avec trous (RETR_CCOMP), lissage des contours
(moyenne glissante circulaire) puis simplification. Les trous ressortent comme des contours séparés : à tracer
dans un seul chemin en fill-rule evenodd.
"""
import cv2
import numpy as np

K = 40


def lisser(c, n, gauss=False):
    if n <= 1:
        return c
    if gauss:  # noyau gaussien d'écart-type n/3 (lissage sans aplatir les arrondis)
        x = np.arange(-n, n + 1)
        k = np.exp(-0.5 * (x / (n / 3)) ** 2); k /= k.sum()
        x = np.convolve(np.r_[c[-n:, 0], c[:, 0], c[:n, 0]], k, "same")[n:-n]
        y = np.convolve(np.r_[c[-n:, 1], c[:, 1], c[:n, 1]], k, "same")[n:-n]
        return np.stack([x, y], 1)
    k = np.ones(n) / n
    x = np.convolve(np.r_[c[-n:, 0], c[:, 0], c[:n, 0]], k, "same")[n:-n]
    y = np.convolve(np.r_[c[-n:, 1], c[:, 1], c[:n, 1]], k, "same")[n:-n]
    return np.stack([x, y], 1)


def contours(img, box, thr, blur=1.0, eps=0.012, up=4, clip=None, minarea=0.05, dark=True, liss=0, lisse_mm=0.0):
    x0, y0, x1, y1 = box
    sub = img[int(y0 * K):int(y1 * K), int(x0 * K):int(x1 * K)]
    g = cv2.cvtColor(sub, cv2.COLOR_BGR2GRAY).astype(np.float32)
    g = cv2.resize(g, None, fx=up, fy=up, interpolation=cv2.INTER_CUBIC)
    g = cv2.GaussianBlur(g, (0, 0), blur * up)
    m = ((g < thr) if dark else (g > thr)).astype(np.uint8)
    if clip is not None:
        cm = np.zeros_like(m)
        clip(cm, int(x0 * K) / K, int(y0 * K) / K, K * up)
        m &= cm
    cs, _ = cv2.findContours(m, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    S = K * up
    out = []
    for c in cs:
        if cv2.contourArea(c) / S ** 2 < minarea:
            continue
        p = lisser(c[:, 0, :].astype(float), liss)
        if lisse_mm:
            p = lisser(p, max(2, int(lisse_mm * S)), gauss=True)
        a = cv2.approxPolyDP(np.round(p * 8).astype(np.int32).reshape(-1, 1, 2), eps * S * 8, True)[:, 0, :] / 8.0
        a = a / S + [int(x0 * K) / K, int(y0 * K) / K]
        out.append([[round(float(x), 3), round(float(y), 3)] for x, y in a])
    return out


def overlay(img, box, polys, name, z=3):
    x0, y0, x1, y1 = box
    c = cv2.resize(img[int(y0 * K):int(y1 * K), int(x0 * K):int(x1 * K)], None, fx=z, fy=z, interpolation=cv2.INTER_CUBIC)
    for p in polys:
        q = np.round((np.array(p) - [int(x0 * K) / K, int(y0 * K) / K]) * K * z).astype(np.int32)
        cv2.polylines(c, [q], True, (255, 0, 255), 1, cv2.LINE_AA)
    cv2.imwrite(name, c)
