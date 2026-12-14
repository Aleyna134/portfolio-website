// Hero globe: a rotating dotted Earth with orbit rings, drawn on #globe-canvas.
// Land mask: 180x90 grid (2° cells) rasterized from Natural Earth 1:110m land (public domain).
(function () {
    const LAND_MASK_B64 = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAfAP8DAAAAAAAAAAAAAAAAAAAAAADo//z//wcAAAAAAAACAAAAAAAAAAAAhvvw//8PAPABAAAAwAMAAAAAAAAAwADkw////wEABAAAAABgAAAAAAAAAADAUT8A/v8PAAAAAAwA/j8AuAEAAAAAcBHtDcD/fwAAAAAwAPz/fwMAABCAAQD5w/wD8P8FAAAMAIL7//9//xOAAP/ff0668QD/HwAA+A8At///////v3/w/////x8++B8AAOD/1//7////////jP////+/+AE/gAcAn9f//////////w/w/////wEs4AEAAHz+////////////gL////8HeAAcAADg5///////////9ADgAf7/f4AnAAAAAH78////////H0QAAAiA//8f8AcAAIBB4////////38ADwAQAOD//5//AQAAHAT/////////A3AAAAAA/v//+T8AAGDz//////////8DAQAAAMD/////AwAAsP//////////LwAAAAAA6P///2IAAAD+//////////8CAAAAAAD///8/CAAA4P//////////JwAAAAAA8P///wYAAAD+/unz/////z8AAAAAAAD///8HAAAA/pgPPP//////MQAAAAAA8P//PwAAAMBD9v7n/////wcBAAAAAAD///8AAAAAPkD7f/7///8hEAAAAAAA4P//DwAAAIDhAv/n////f8YAAAAAAAD8//8AAAAA+AdE//////8jDwAAAAAAgP//AwAAAMD/APD/////PxgAAAAAAADw/x8AAAAA/n/v//////8HAAAAAAAAAPwDAgAAAOD////7////fwAAAAAAAACgHyAAAACA//9/f/7///8DAAAAAAAAAPQBAAAAAPj//+cv+P//PwAAAAAAAAAAHjAAAADA/////g/+//8EAAAAAAAAAOBhCAAAAP7//99/4D//AAAAAAAAAAAAPAMEAADA////+Qf84BcAAAAAAAAAAAA/AAAAAPz//58fgAf+QAAAAAAAAAAAAA8AAADg////ewA4gA8EAAAAAAAAAADAAAAAAPz//38BgAP4QQAAAAAAAAAAAAgPAADA////zwAwgAwQAAAAAAAAAAAA9Q8AAPj///8HAAVIAAAAAAAAAAAAAID/AQAA////fwBAAAAQAAAAAAAAAAAA+P8AAGDh//8DAAA0GAAAAAAAAAAAAID/HwAAAPj/HwAAgMIBAAAAAAAAAAAA/P8BAACA//8AAAAYXgAAAAAAAAAAAMD/fwAAAPz/BwAAAOOBAQAAAAAAAAAA/P8/AACA/z8AAABgbtQBAAAAAAAAAOD//w8AAPD/AwAAAAQIeAAAAAAAAAAA/P//AQAA/z8AAACAA4APAQAAAAAAAID//w8AAPD/AwAAAAARsEAAAAAAAAAA+P9/AAAA/j8AAAAAAAAAAAAAAAAAAAD//wcAAPD/QwAAAACAIwAAAAAAAAAA8P9/AAAA/z8EAAAAAD8GIAAAAAAAAAD8/wMAAPD/cQAAAAD4ZwAAAAAAAAAAgP8/AAAA/w8HAAAAgP8HAAAAAAAAAAD4/wMAAOD/MAAAAAD//wEBAAAAAAAAgP8PAAAA/g8DAAAA+P8fAAAAAAAAAAD4PwAAAOB/EAAAAID//wMAAAAAAAAAgP8DAAAA/AMAAAAA+P9/AAAAAAAAAAD8HwAAAMA/AAAAAID//wcAAAAAAAAAwP8BAAAA+AEAAAAA8P9/AAAAAAAAAAD8DwAAAIAPAAAAAAAP/gMAAAAAAAAAwB8AAAAAAAAAAAAAEIAfAAEAAAAAAAD+AwAAAAAAAAAAAAAA8AEgAAAAAAAA4AcAAAAAAAAAAAAAAAAAAAYAAAAAAABeAAAAAAAAAAAAAAAAwAAwAAAAAAAAwAMAAAAAAAAAAAAAAAAIgAEAAAAAAAAeAAAAAAAAAAAAAAAAAAAMAAAAAAAA4AEAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAAAAAAAAAAABAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAB4AEDwn/8HAAAAAAAAAAAwAAAAAACA/P/h/////w8AAAAAAAAAwAcAAAD4////z///////PwAAAAAAHALwAACA//////////////8HAADw/y///wMAAP7/////////////HwAA+P///38AAID///////////////8AAPL/////BwAO////////////////DwAA8P////8HEPD//////////////z8AAOD/////////////////////////H/AfwP//////////////////////////////////////////////////////////////////////////////////////';
    const MASK_W = 180, MASK_H = 90;

    const canvas = document.getElementById('globe-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const maskBytes = Uint8Array.from(atob(LAND_MASK_B64), c => c.charCodeAt(0));
    function isLand(lat, lon) {
        const r = Math.min(MASK_H - 1, Math.max(0, Math.floor((90 - lat) / 2)));
        const c = Math.min(MASK_W - 1, Math.max(0, Math.floor((lon + 180) / 2)));
        const i = r * MASK_W + c;
        return (maskBytes[i >> 3] >> (i & 7)) & 1;
    }

    // Evenly spread points on the sphere (Fibonacci lattice), split into land and ocean
    const POINTS = 9000;
    const land = [], ocean = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < POINTS; i++) {
        const y = 1 - (i / (POINTS - 1)) * 2;
        const rad = Math.sqrt(1 - y * y);
        const theta = golden * i;
        const x = Math.cos(theta) * rad, z = Math.sin(theta) * rad;
        const lat = Math.asin(y) * 180 / Math.PI;
        const lon = Math.atan2(z, x) * 180 / Math.PI;
        (isLand(lat, lon) ? land : (i % 4 === 0 ? ocean : null))?.push([x, y, z]);
    }

    // Orbit rings: tilt (around x), roll (around z), radius factor, dot speed
    const rings = [
        { tilt: 0.30, roll: 0.42, r: 1.34, speed: 0.00022, phase: 0.0 },
        { tilt: 0.20, roll: 0.12, r: 1.50, speed: -0.00016, phase: 2.1 },
        { tilt: 0.55, roll: -0.55, r: 1.20, speed: 0.00012, phase: 4.0 }
    ];

    let size = 0, dpr = 1;
    function resize() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        size = canvas.clientWidth;
        canvas.width = size * dpr;
        canvas.height = size * dpr;
    }
    window.addEventListener('resize', resize);
    resize();

    // Gentle tilt toward the cursor
    let tiltX = 0, tiltY = 0, targetX = 0, targetY = 0;
    window.addEventListener('mousemove', (e) => {
        targetX = (e.clientY / window.innerHeight - 0.5) * 0.25;
        targetY = (e.clientX / window.innerWidth - 0.5) * 0.5;
    });

    const AXIS_TILT = 0.38; // Earth-like tilt toward the viewer

    function ringPoint(ring, a) {
        // Circle in the xz plane, rotated by tilt (x axis) then roll (z axis)
        let x = Math.cos(a) * ring.r, y = 0, z = Math.sin(a) * ring.r;
        let y1 = y * Math.cos(ring.tilt) - z * Math.sin(ring.tilt);
        let z1 = y * Math.sin(ring.tilt) + z * Math.cos(ring.tilt);
        let x2 = x * Math.cos(ring.roll) - y1 * Math.sin(ring.roll);
        let y2 = x * Math.sin(ring.roll) + y1 * Math.cos(ring.roll);
        return [x2, y2, z1];
    }

    function drawRing(ring, R, cx, cy, front, now) {
        ctx.beginPath();
        let started = false;
        for (let s = 0; s <= 160; s++) {
            const p = ringPoint(ring, (s / 160) * Math.PI * 2);
            if ((p[2] >= 0) !== front) { started = false; continue; }
            const sx = cx + p[0] * R, sy = cy - p[1] * R;
            if (!started) { ctx.moveTo(sx, sy); started = true; } else ctx.lineTo(sx, sy);
        }
        const grad = ctx.createLinearGradient(cx - R * 1.5, 0, cx + R * 1.5, 0);
        grad.addColorStop(0, 'rgba(0, 243, 255, ' + (front ? 0.75 : 0.18) + ')');
        grad.addColorStop(1, 'rgba(188, 19, 254, ' + (front ? 0.85 : 0.22) + ')');
        ctx.strokeStyle = grad;
        ctx.lineWidth = front ? 1.6 : 1;
        ctx.stroke();

        // Travelling light dots
        for (let k = 0; k < 2; k++) {
            const p = ringPoint(ring, now * ring.speed + ring.phase + k * Math.PI);
            if ((p[2] >= 0) !== front) continue;
            const sx = cx + p[0] * R, sy = cy - p[1] * R;
            const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, 10);
            g.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
            g.addColorStop(0.3, 'rgba(0, 243, 255, 0.7)');
            g.addColorStop(1, 'rgba(0, 243, 255, 0)');
            ctx.fillStyle = g;
            ctx.fillRect(sx - 10, sy - 10, 20, 20);
        }
    }

    function draw(now) {
        requestAnimationFrame(draw);
        if (!size) return;
        tiltX += (targetX - tiltX) * 0.04;
        tiltY += (targetY - tiltY) * 0.04;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, size, size);
        const cx = size / 2, cy = size / 2, R = size * 0.32;

        // Atmosphere glow
        const atm = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.35);
        atm.addColorStop(0, 'rgba(0, 243, 255, 0.28)');
        atm.addColorStop(0.5, 'rgba(120, 60, 255, 0.12)');
        atm.addColorStop(1, 'rgba(120, 60, 255, 0)');
        ctx.fillStyle = atm;
        ctx.fillRect(0, 0, size, size);

        rings.forEach(r => drawRing(r, R, cx, cy, false, now));

        // Dark sphere body
        const body = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.35, R * 0.1, cx, cy, R);
        body.addColorStop(0, 'rgba(14, 30, 70, 0.95)');
        body.addColorStop(1, 'rgba(6, 8, 28, 0.98)');
        ctx.fillStyle = body;
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();

        const spin = now * 0.00012 + tiltY;
        const cs = Math.cos(spin), sn = Math.sin(spin);
        const tilt = AXIS_TILT + tiltX;
        const ct = Math.cos(tilt), st = Math.sin(tilt);

        ctx.globalCompositeOperation = 'lighter';
        const plot = (pts, size2, alphaScale) => {
            for (let i = 0; i < pts.length; i++) {
                const p = pts[i];
                // spin around y, then tilt around x
                const x = p[0] * cs - p[2] * sn;
                const z0 = p[0] * sn + p[2] * cs;
                const y = p[1] * ct - z0 * st;
                const z = p[1] * st + z0 * ct;
                if (z < 0) continue;
                const sx = cx + x * R, sy = cy - y * R;
                const t = (x + 1) / 2; // cyan on the left, purple on the right
                const rC = Math.round(0 + t * 188), gC = Math.round(243 - t * 224), bC = Math.round(255 - t * 1);
                ctx.fillStyle = 'rgba(' + rC + ',' + gC + ',' + bC + ',' + (0.25 + z * 0.75) * alphaScale + ')';
                ctx.fillRect(sx - size2 / 2, sy - size2 / 2, size2, size2);
            }
        };
        plot(ocean, 1.2, 0.22);
        plot(land, Math.max(1.6, R / 120), 0.95);
        ctx.globalCompositeOperation = 'source-over';

        // Rim light
        const rim = ctx.createRadialGradient(cx, cy, R * 0.82, cx, cy, R * 1.02);
        rim.addColorStop(0, 'rgba(0, 243, 255, 0)');
        rim.addColorStop(0.85, 'rgba(0, 243, 255, 0.22)');
        rim.addColorStop(1, 'rgba(188, 19, 254, 0)');
        ctx.fillStyle = rim;
        ctx.beginPath(); ctx.arc(cx, cy, R * 1.02, 0, Math.PI * 2); ctx.fill();

        rings.forEach(r => drawRing(r, R, cx, cy, true, now));
    }
    requestAnimationFrame(draw);
})();
