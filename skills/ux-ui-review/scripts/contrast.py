#!/usr/bin/env python3
"""Tương phản WCAG giữa hai màu hex: contrast.py "#777" "#fff" """
import sys


def rgb(value):
    h = value.strip().lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    if len(h) != 6:
        raise ValueError("Màu phải là #rgb hoặc #rrggbb: " + value)
    return [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]


def luminance(value):
    r, g, b = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb(value)]
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def ratio(a, b):
    hi, lo = sorted((luminance(a), luminance(b)), reverse=True)
    return (hi + 0.05) / (lo + 0.05)


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    r = ratio(sys.argv[1], sys.argv[2])
    # Cắt bớt, không làm tròn lên: 4.499 không được thành 4.50
    print("%.2f:1" % (int(r * 100) / 100))
    print("Chữ thường (4.5:1):", "đạt" if r >= 4.5 else "không đạt")
    print("Chữ lớn / thành phần UI (3:1):", "đạt" if r >= 3 else "không đạt")
