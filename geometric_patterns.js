// =========================================================================
// 📐 [مكتبة الأنماط الهندسية المتناظرة - GEOMETRIC_PATTERNS]
// ملف منفصل يحتوي على معادلات التوزيع الهندسي للاستيكرز على سطح الجهاز
// يتم استدعاؤه تلقائياً داخل ملف HTML الرئيسي
// =========================================================================

const GEOMETRIC_PATTERNS = [
    {
        name: 'إطار الزوايا المتناظر', fn: (i, n) => {
            const corners = [[0.18, 0.25], [0.82, 0.25], [0.18, 0.84], [0.82, 0.84], [0.5, 0.22], [0.5, 0.86], [0.18, 0.54], [0.82, 0.54]];
            const p = corners[i % corners.length];
            return { rx: p[0], ry: p[1], rot: (i % 2 === 0 ? -8 : 8) };
        }
    },
    {
        name: 'دائرة متناظرة حول الشعار', fn: (i, n) => {
            const angle = (i / Math.max(1, n)) * Math.PI * 2 - Math.PI / 2;
            return { rx: 0.5 + Math.cos(angle) * 0.34, ry: 0.54 + Math.sin(angle) * 0.32, rot: Math.round((angle * 180 / Math.PI) + 90) };
        }
    },
    {
        name: 'توزيع قطري مزدوج (X)', fn: (i, n) => {
            const t = n <= 1 ? 0.5 : i / (n - 1);
            const isFirstDiag = i % 2 === 0;
            return { rx: 0.2 + t * 0.6, ry: isFirstDiag ? (0.26 + t * 0.58) : (0.84 - t * 0.58), rot: isFirstDiag ? -12 : 12 };
        }
    },
    {
        name: 'صف علوي وسفلي متوازن', fn: (i, n) => {
            const isTop = i % 2 === 0;
            const col = Math.floor(i / 2);
            const cols = Math.ceil(n / 2);
            const rx = cols <= 1 ? 0.5 : 0.2 + (col / (cols - 1)) * 0.6;
            return { rx, ry: isTop ? 0.28 : 0.8, rot: (col % 2 === 0 ? -6 : 6) };
        }
    },
    {
        name: 'شكل معين هندسي (Diamond)', fn: (i, n) => {
            const angle = (i / Math.max(1, n)) * Math.PI * 2;
            const r = 0.34 / (Math.abs(Math.cos(angle)) + Math.abs(Math.sin(angle)));
            return { rx: 0.5 + Math.cos(angle) * r, ry: 0.54 + Math.sin(angle) * r, rot: 0 };
        }
    },
    {
        name: 'شبكة مربعات متوازنة', fn: (i, n, dw, dh) => {
            const cols = Math.max(1, Math.ceil(Math.sqrt(n * (dw / Math.max(dh, 0.1)))));
            const rows = Math.max(1, Math.ceil(n / cols));
            const col = i % cols;
            const row = Math.floor(i / cols);
            return { rx: cols === 1 ? 0.5 : 0.13 + col / (cols - 1) * 0.74, ry: rows === 1 ? 0.5 : 0.16 + row / (rows - 1) * 0.68, rot: 0 };
        }
    },
    {
        name: 'شبكة متداخلة (Brick Grid)', fn: (i, n, dw, dh) => {
            const cols = Math.max(2, Math.ceil(Math.sqrt(n * (dw / Math.max(dh, 0.1)))));
            const rows = Math.ceil(n / cols);
            const row = Math.floor(i / cols);
            const col = i % cols;
            const offset = row % 2 ? 0.5 : 0;
            return { rx: 0.12 + ((col + offset) / Math.max(1, cols - 0.5)) * 0.76, ry: rows === 1 ? 0.5 : 0.16 + row / (rows - 1) * 0.68, rot: (row % 2 ? 3 : -3) };
        }
    },
    {
        name: 'شبكة سداسية (Honeycomb)', fn: (i, n, dw, dh) => {
            const cols = Math.max(2, Math.ceil(Math.sqrt(n * (dw / Math.max(dh, 0.1)) * 1.15)));
            const rows = Math.ceil(n / cols);
            const row = Math.floor(i / cols);
            const col = i % cols;
            return { rx: 0.12 + ((col + (row % 2) * 0.5) / Math.max(1, cols - 0.5)) * 0.76, ry: rows === 1 ? 0.5 : 0.16 + row / (rows - 1) * 0.68, rot: (i % 2 ? 4 : -4) };
        }
    },
    {
        name: 'شبكة أعمدة رأسية', fn: (i, n) => {
            const cols = Math.max(2, Math.ceil(Math.sqrt(n * 1.8)));
            const rows = Math.ceil(n / cols);
            const col = i % cols;
            const row = Math.floor(i / cols);
            return { rx: 0.16 + col / Math.max(1, cols - 1) * 0.68, ry: rows === 1 ? 0.5 : 0.15 + row / (rows - 1) * 0.7, rot: (col % 2 ? 5 : -5) };
        }
    },
    {
        name: 'شرائط أفقية متوازنة', fn: (i, n) => {
            const rows = Math.max(2, Math.ceil(Math.sqrt(n / 1.7)));
            const cols = Math.ceil(n / rows);
            const row = i % rows;
            const col = Math.floor(i / rows);
            return { rx: cols === 1 ? 0.5 : 0.15 + col / (cols - 1) * 0.7, ry: 0.18 + row / (rows - 1) * 0.64, rot: 0 };
        }
    },
    {
        name: 'شبكة مثلثية متدرجة', fn: (i, n) => {
            const rows = Math.max(1, Math.ceil((Math.sqrt(8 * n + 1) - 1) / 2));
            const row = Math.floor((Math.sqrt(8 * i + 1) - 1) / 2);
            const col = i - row * (row + 1) / 2;
            const maxRow = Math.max(1, rows - 1);
            return { rx: 0.5 + ((col - row / 2) / maxRow) * 0.72, ry: rows === 1 ? 0.5 : 0.16 + row / maxRow * 0.68, rot: 0 };
        }
    },
    {
        name: 'شبكة معينات متكررة', fn: (i, n, dw, dh) => {
            const cols = Math.max(2, Math.ceil(Math.sqrt(n * (dw / Math.max(dh, 0.1)))));
            const rows = Math.ceil(n / cols);
            const row = Math.floor(i / cols);
            const col = i % cols;
            const shift = row % 2 ? 0.5 : 0;
            return { rx: 0.13 + ((col + shift) / Math.max(1, cols - 0.5)) * 0.74, ry: rows === 1 ? 0.5 : 0.15 + row / (rows - 1) * 0.7, rot: 45 };
        }
    },
    {
        name: 'شبكة مربعات مع فراغ مركزي', fn: (i, n) => {
            const cols = Math.max(3, Math.ceil(Math.sqrt(n * 1.7)));
            const rows = Math.ceil(n / cols);
            let col = i % cols;
            let row = Math.floor(i / cols);
            let rx = 0.13 + col / Math.max(1, cols - 1) * 0.74;
            let ry = rows === 1 ? 0.5 : 0.15 + row / (rows - 1) * 0.7;
            if (Math.abs(rx - 0.5) < 0.13 && Math.abs(ry - 0.5) < 0.16) {
                rx = rx < 0.5 ? 0.28 : 0.72;
            }
            return { rx, ry, rot: 0 };
        }
    },
    {
        name: 'إطار سداسي', fn: (i, n) => {
            const a = (i / Math.max(1, n)) * Math.PI * 2 - Math.PI / 2;
            const r = 0.36;
            return { rx: 0.5 + Math.cos(a) * r, ry: 0.5 + Math.sin(a) * r * 0.88, rot: a * 180 / Math.PI + 90 };
        }
    },
    {
        name: 'إطار ثماني', fn: (i, n) => {
            const vertices = [[0.5, 0.12], [0.77, 0.23], [0.88, 0.5], [0.77, 0.77], [0.5, 0.88], [0.23, 0.77], [0.12, 0.5], [0.23, 0.23]];
            const p = (i / Math.max(1, n)) * vertices.length;
            const k = Math.floor(p) % vertices.length;
            const t = p - Math.floor(p);
            const a = vertices[k];
            const b = vertices[(k + 1) % vertices.length];
            return { rx: a[0] + (b[0] - a[0]) * t, ry: a[1] + (b[1] - a[1]) * t, rot: 0 };
        }
    },
    {
        name: 'إطار خماسي', fn: (i, n) => {
            const a = (i / Math.max(1, n)) * Math.PI * 2 - Math.PI / 2;
            return { rx: 0.5 + Math.cos(a) * 0.36, ry: 0.5 + Math.sin(a) * 0.36 * 0.9, rot: 0 };
        }
    },
    {
        name: 'إطار مثلثي', fn: (i, n) => {
            const vertices = [[0.5, 0.13], [0.86, 0.82], [0.14, 0.82]];
            const p = (i / Math.max(1, n)) * 3;
            const k = Math.floor(p) % 3;
            const t = p - Math.floor(p);
            const a = vertices[k];
            const b = vertices[(k + 1) % 3];
            return { rx: a[0] + (b[0] - a[0]) * t, ry: a[1] + (b[1] - a[1]) * t, rot: 0 };
        }
    },
    {
        name: 'محيط مستطيل ناعم', fn: (i, n) => {
            const vertices = [[0.16, 0.16], [0.84, 0.16], [0.84, 0.84], [0.16, 0.84]];
            const p = (i / Math.max(1, n)) * 4;
            const k = Math.floor(p) % 4;
            const t = p - Math.floor(p);
            const a = vertices[k];
            const b = vertices[(k + 1) % 4];
            return { rx: a[0] + (b[0] - a[0]) * t, ry: a[1] + (b[1] - a[1]) * t, rot: 0 };
        }
    },
    {
        name: 'مدار بيضاوي', fn: (i, n) => {
            const a = (i / Math.max(1, n)) * Math.PI * 2 - Math.PI / 2;
            return { rx: 0.5 + Math.cos(a) * 0.38, ry: 0.5 + Math.sin(a) * 0.3, rot: a * 180 / Math.PI + 90 };
        }
    },
    {
        name: 'قوس علوي (Arch)', fn: (i, n) => {
            const t = n <= 1 ? 0.5 : i / (n - 1);
            return { rx: 0.14 + t * 0.72, ry: 0.78 - Math.sin(t * Math.PI) * 0.5, rot: (t - 0.5) * 24 };
        }
    },
    {
        name: 'قوسان متعاكسان', fn: (i, n) => {
            const row = i % 2;
            const j = Math.floor(i / 2);
            const count = Math.ceil(n / 2);
            const t = count <= 1 ? 0.5 : j / (count - 1);
            const curve = Math.sin(t * Math.PI) * 0.28;
            return { rx: 0.14 + t * 0.72, ry: row === 0 ? 0.34 - curve : 0.66 + curve, rot: row === 0 ? (t - 0.5) * 22 : (0.5 - t) * 22 };
        }
    },
    {
        name: 'موجة جيبية واحدة', fn: (i, n) => {
            const t = n <= 1 ? 0.5 : i / (n - 1);
            return { rx: 0.13 + t * 0.74, ry: 0.5 + Math.sin(t * Math.PI * 2) * 0.25, rot: Math.cos(t * Math.PI * 2) * 14 };
        }
    },
    {
        name: 'دوامة ذهبية (Golden Spiral)', fn: (i, n) => {
            const angle = i * 2.399963229728653 - Math.PI / 2;
            const r = 0.08 + 0.34 * Math.sqrt((i + 1) / Math.max(1, n));
            return { rx: 0.5 + Math.cos(angle) * r, ry: 0.5 + Math.sin(angle) * r * 0.78, rot: angle * 180 / Math.PI + 90 };
        }
    },
    {
        name: 'بتلات ورد هندسي', fn: (i, n) => {
            const angle = i / Math.max(1, n) * Math.PI * 2 - Math.PI / 2;
            const r = 0.31 + Math.cos(angle * 5) * 0.045;
            return { rx: 0.5 + Math.cos(angle) * r, ry: 0.5 + Math.sin(angle) * r * 0.8, rot: angle * 180 / Math.PI + 90 };
        }
    },
    {
        name: 'توزيع فيبوناتشي متدرج', fn: (i, n) => {
            const angle = i * 2.399963229728653;
            const r = 0.1 + 0.32 * Math.sqrt((i + 0.5) / Math.max(1, n));
            return { rx: 0.5 + Math.cos(angle) * r, ry: 0.5 + Math.sin(angle) * r * 0.78, rot: (angle * 180 / Math.PI) % 360 };
        }
    }
];

window.GEOMETRIC_PATTERNS = GEOMETRIC_PATTERNS;