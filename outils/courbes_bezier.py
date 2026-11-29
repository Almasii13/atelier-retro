"""Tracé « à la plume » : ajustement de courbes de Bézier cubiques sur un contour détouré.

Algorithme de Schneider (Graphics Gems, 1990) : le contour (points denses, lissés) est découpé aux angles vifs,
chaque morceau est approché par le moins de courbes possible sous une tolérance d'erreur ; aux jonctions lisses les
poignées sont alignées (tangente commune), comme un point lisse tracé à la plume. Résultat : peu de points
d'ancrage, de longues courbes régulières.

Sortie par contour fermé : liste de points {"a": ancre, "i": poignée entrante, "o": poignée sortante}.
"""
import math
import numpy as np


def _bez(ctrl, t):
    t = np.asarray(t)[:, None]
    p0, p1, p2, p3 = ctrl
    return ((1 - t) ** 3) * p0 + 3 * ((1 - t) ** 2) * t * p1 + 3 * (1 - t) * t * t * p2 + (t ** 3) * p3


def _bez_d(ctrl, t):
    t = np.asarray(t)[:, None]
    p0, p1, p2, p3 = ctrl
    return 3 * ((1 - t) ** 2) * (p1 - p0) + 6 * (1 - t) * t * (p2 - p1) + 3 * t * t * (p3 - p2)


def _bez_dd(ctrl, t):
    t = np.asarray(t)[:, None]
    p0, p1, p2, p3 = ctrl
    return 6 * (1 - t) * (p2 - 2 * p1 + p0) + 6 * t * (p3 - 2 * p2 + p1)


def _param(pts):
    d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(pts, axis=0), axis=1))]
    return d / d[-1] if d[-1] > 0 else d


def _generer(pts, u, t1, t2):
    p0, p3 = pts[0], pts[-1]
    A1 = (3 * (1 - u) ** 2 * u)[:, None] * t1
    A2 = (3 * (1 - u) * u ** 2)[:, None] * t2
    C = np.array([[np.sum(A1 * A1), np.sum(A1 * A2)], [np.sum(A1 * A2), np.sum(A2 * A2)]])
    tmp = pts - _bez(np.array([p0, p0, p3, p3]), u)
    X = np.array([np.sum(A1 * tmp), np.sum(A2 * tmp)])
    det = C[0, 0] * C[1, 1] - C[0, 1] ** 2
    seg = np.linalg.norm(p3 - p0)
    if abs(det) > 1e-12:
        a1 = (X[0] * C[1, 1] - X[1] * C[0, 1]) / det
        a2 = (C[0, 0] * X[1] - C[0, 1] * X[0]) / det
    else:
        a1 = a2 = seg / 3
    if a1 < 1e-6 * seg or a2 < 1e-6 * seg or a1 > 2 * seg or a2 > 2 * seg:
        a1 = a2 = seg / 3
    return np.array([p0, p0 + t1 * a1, p3 + t2 * a2, p3])


def _reparam(ctrl, pts, u):
    d = _bez(ctrl, u) - pts
    d1, d2 = _bez_d(ctrl, u), _bez_dd(ctrl, u)
    num = np.sum(d * d1, 1)
    den = np.sum(d1 * d1, 1) + np.sum(d * d2, 1)
    u2 = u - np.where(np.abs(den) > 1e-12, num / den, 0)
    return np.clip(u2, 0, 1)


def _erreur(ctrl, pts, u):
    e = np.linalg.norm(_bez(ctrl, u) - pts, axis=1)
    i = int(np.argmax(e))
    return e[i], i


def _tangente(pts, i, cote, n=6):
    """Tangente unitaire au point i, côté 'g' (vers l'avant) ou 'd' (vers l'arrière), moyennée sur n points."""
    if cote == "avant":
        v = pts[min(len(pts) - 1, i + n)] - pts[i]
    else:
        v = pts[max(0, i - n)] - pts[i]
    return v / (np.linalg.norm(v) + 1e-12)


def _ajuster(pts, t1, t2, tol, out, prof=0):
    if len(pts) == 2:
        seg = np.linalg.norm(pts[1] - pts[0]) / 3
        out.append(np.array([pts[0], pts[0] + t1 * seg, pts[1] + t2 * seg, pts[1]]))
        return
    u = _param(pts)
    ctrl = _generer(pts, u, t1, t2)
    err, i = _erreur(ctrl, pts, u)
    if err < tol:
        out.append(ctrl)
        return
    if err < tol * 4:
        for _ in range(20):
            u = _reparam(ctrl, pts, u)
            ctrl = _generer(pts, u, t1, t2)
            err, i = _erreur(ctrl, pts, u)
            if err < tol:
                out.append(ctrl)
                return
    i = max(1, min(len(pts) - 2, i))
    if prof > 40:
        out.append(ctrl)
        return
    # tangente centrale commune (point lisse)
    tc = pts[i - 1] - pts[i + 1]
    tc = tc / (np.linalg.norm(tc) + 1e-12)
    if len(pts) > 12:
        k = 3
        tc = pts[max(0, i - k)] - pts[min(len(pts) - 1, i + k)]
        tc = tc / (np.linalg.norm(tc) + 1e-12)
    _ajuster(pts[:i + 1], t1, tc, tol, out, prof + 1)
    _ajuster(pts[i:], -tc, t2, tol, out, prof + 1)


def angles_vifs(pts, fen, seuil_deg):
    """Indices des angles vifs : écart de direction entre l'arrivée et le départ (sur fen points) > seuil."""
    n = len(pts)
    ang = np.zeros(n)
    for i in range(n):
        a = pts[i] - pts[(i - fen) % n]
        b = pts[(i + fen) % n] - pts[i]
        c = np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b) + 1e-12)
        ang[i] = math.degrees(math.acos(max(-1, min(1, c))))
    idx = []
    for i in range(n):
        if ang[i] > seuil_deg and ang[i] == max(ang[(i + k) % n] for k in range(-fen, fen + 1)):
            if not idx or i - idx[-1] > fen:
                idx.append(i)
    return idx


def tracer(contour, tol=0.02, pas=0.03, fen_mm=0.12, seuil_deg=55):
    """Contour fermé (liste [x, y] en mm, dense et lissé) → points de plume {a, i, o}."""
    P = np.array(contour, float)
    # rééchantillonnage régulier
    d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(np.r_[P, P[:1]], axis=0), axis=1))]
    L = d[-1]
    n = max(16, int(L / pas))
    s = np.linspace(0, L, n, endpoint=False)
    Q = np.stack([np.interp(s, d, np.r_[P[:, 0], P[0, 0]]), np.interp(s, d, np.r_[P[:, 1], P[0, 1]])], 1)
    fen = max(2, int(round(fen_mm / (L / n))))
    coins = angles_vifs(Q, fen, seuil_deg)
    if len(coins) < 2:
        # aucun angle : on part du point le plus haut (ancre en extremum, comme à la plume) et on coupe en deux
        i0 = int(np.argmin(Q[:, 1]))
        coins = [i0, (i0 + n // 2) % n]
        lisses = set(coins)
    else:
        lisses = set()
    coins = sorted(coins)
    courbes = []
    for k, c0 in enumerate(coins):
        c1 = coins[(k + 1) % len(coins)]
        idx = [(c0 + j) % n for j in range(((c1 - c0) % n) + 1)]
        seg = Q[idx]
        if c0 in lisses:
            t1 = Q[(c0 + 2) % n] - Q[(c0 - 2) % n]; t1 /= np.linalg.norm(t1)
        else:
            t1 = _tangente(seg, 0, "avant", min(fen, len(seg) - 1))
        if c1 in lisses:
            t2 = Q[(c1 - 2) % n] - Q[(c1 + 2) % n]; t2 /= np.linalg.norm(t2)
        else:
            t2 = _tangente(seg, len(seg) - 1, "arriere", min(fen, len(seg) - 1))
        _ajuster(seg, t1, t2, tol, courbes)
    # points de plume : ancre = début de chaque courbe ; o = 1re poignée ; i = 2e poignée de la courbe précédente
    pts = []
    m = len(courbes)
    for k in range(m):
        c, prev = courbes[k], courbes[k - 1]
        pts.append({"a": [round(float(c[0][0]), 4), round(float(c[0][1]), 4)],
                    "o": [round(float(c[1][0]), 4), round(float(c[1][1]), 4)],
                    "i": [round(float(prev[2][0]), 4), round(float(prev[2][1]), 4)]})
    return pts


def chemin_svg(liste, o=(0, 0)):
    """Points de plume (plusieurs contours) → attribut d SVG absolu M … C … Z."""
    f = lambda p: f"{p[0] - o[0]:.4f} {p[1] - o[1]:.4f}"
    d = []
    for pts in liste:
        s = "M " + f(pts[0]["a"])
        for k in range(len(pts)):
            q, r = pts[k], pts[(k + 1) % len(pts)]
            s += " C " + f(q["o"]) + " " + f(r["i"]) + " " + f(r["a"])
        d.append(s + " Z")
    return " ".join(d)
