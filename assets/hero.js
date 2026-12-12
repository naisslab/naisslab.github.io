(() => {
    const field = document.getElementById('network-field');
    if (field) {
        drawNetworkField(field);
        return;
    }

    function drawNetworkField(canvas) {
        const ctx = canvas.getContext('2d');
        const reduced = matchMedia('(prefers-reduced-motion: reduce)');
        const toggle = document.getElementById('motion-toggle');
        const green = '#104e43';
        const gold = '#d28b25';
        const paper = getComputedStyle(canvas).getPropertyValue('--paper').trim();
        const pointer = { x: 0, y: 0, strength: 0, active: false };
        let width, height, scale, rows;
        let visible = false, paused = false;
        let frame, previousTime, time = 0;
        let ripple = null;

        // The mesh and the hubs share a surface. Calculate the projection and
        // the underlying folds once, then displace both with the same waves.
        function vertex(u, v) {
            const x = 0.51 + (u - 0.51) * (0.91 + v * 0.55) + 0.088 * Math.sin(6 * v - 0.9);
            const peak = (a, b, rx, ry) => Math.exp(-(((x - a) / rx) ** 2 + ((v - b) / ry) ** 2));
            const y = 0.58 + 0.59 * v
                - 0.47 * peak(0.735, 0.255, 0.152, 0.26)
                - 0.28 * peak(0.33, 0.345, 0.15, 0.23)
                - 0.415 * peak(1.015, 0.68, 0.255, 0.255)
                - 0.245 * peak(0.555, 0.865, 0.20, 0.27)
                + 0.063 * Math.sin(11 * x + 5 * v + 0.3);
            return { baseX: x, baseY: y, v, x: 0, y: 0, light: 0 };
        }

        function displace(p) {
            const x = p.baseX, v = p.v;
            const phase = 10 * x + 4 * v - time * 0.88;
            p.x = width * (x + 0.031 * Math.sin(5 * v - time * 0.64) + 0.014 * Math.cos(phase));
            p.y = height * (p.baseY + 0.046 * Math.sin(phase) + 0.029 * Math.sin(16 * v - 6 * x + time * 0.69));
            // A travelling front catches successive rows of nodes in gold.
            const front = (time * 0.34) % 2.6 - 0.45;
            const distance = Math.abs(front - x - 0.13 * Math.cos(v * 7 + x * 4));
            p.light = Math.max(0, 0.92 - distance * 16);
            if (pointer.strength > 0) {
                const dx = (p.x - pointer.x) / width, dy = (p.y - pointer.y) / height;
                const lift = Math.exp(-45 * (dx * dx + dy * dy)) * pointer.strength;
                p.y -= height * 0.075 * lift;
                p.light = Math.max(p.light, lift);
            }
            if (ripple) {
                const dx = p.x - ripple.x, dy = p.y - ripple.y;
                const age = time - ripple.start;
                const wave = (Math.sqrt(dx * dx + dy * dy) / width - age * 0.42) * 27;
                const decay = Math.max(0, 1 - age / 2.4);
                p.y -= height * 0.037 * decay * Math.cos(wave * 2) * Math.exp(-wave * wave * 0.23);
                p.light = Math.max(p.light, decay * Math.exp(-wave * wave));
            }
        }

        const hubs = [
            [0.11, 0.3], [0.28, 0.25], [0.41, 0.3], [0.696, 0.23],
            [0.80, 0.60], [0.59, 0.8], [0.34, 0.58], [0.60, 0.33],
            [1.13, 0.2], [0.70, 0.83], [0.865, 0.75]
        ].map(([u, v], i) => ({
            ...vertex(u, v), primary: [1, 3, 4, 5].includes(i), pulse: 0
        }));

        // Each route is a quadratic arc between two hubs. The phase controls
        // both the moving packet and the wave of light when it arrives.
        const routes = [
            [0, 1, 0.125], [1, 3, 0.23], [1, 2, 0.11], [2, 7, 0.1],
            [3, 4, 0.10, 0.095], [3, 8, 0.17], [4, 10, 0.065], [6, 5, 0.12],
            [5, 9, 0.14], [1, 7, 0.19], [5, 4, 0.17], [0, 6, 0.18], [2, 4, 0.23]
        ].map(([from, to, arc, bend = 0], i) => ({
            a: hubs[from], b: hubs[to], arc, bend,
            dashed: i >= 9, color: i % 3 === 1 ? gold : green,
            offset: ((i + 1) * 0.381) % 1, period: 3.2 + (i % 5) * 0.52
        }));

        function drawMesh() {
            const lit = [];
            ctx.lineWidth = scale * 0.65;
            ctx.strokeStyle = ctx.fillStyle = green;
            let previous;
            for (let j = 0; j < rows.length; j++) {
                const row = rows[j];
                const v = row[0].v;
                const radius = scale * (0.89 + 0.8 * v);
                ctx.beginPath();
                for (const p of row) {
                    displace(p);
                    ctx.lineTo(p.x, p.y);
                    if (p.light > 0.33) lit.push(p);
                }
                ctx.globalAlpha = 0.17 + v * 0.32;
                ctx.stroke();
                // Soften the overlapping grid behind the front folds.
                if (j % 5 === 0) {
                    ctx.lineTo(row.at(-1).x, height);
                    ctx.lineTo(row[0].x, height);
                    ctx.globalAlpha = 0.26;
                    ctx.fillStyle = paper;
                    ctx.fill();
                    ctx.fillStyle = green;
                }
                if (previous) {
                    ctx.beginPath();
                    for (let i = 0; i < row.length; i++) {
                        ctx.moveTo(previous[i].x, previous[i].y);
                        ctx.lineTo(row[i].x, row[i].y);
                    }
                    ctx.globalAlpha = 0.07 + v * 0.19;
                    ctx.stroke();
                }
                ctx.globalAlpha = Math.min(1, 0.32 + v * 0.72);
                ctx.beginPath();
                for (const p of row) {
                    ctx.moveTo(p.x + radius, p.y);
                    ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
                }
                ctx.fill();
                previous = row;
            }
            ctx.fillStyle = gold;
            ctx.globalAlpha = 0.93;
            ctx.beginPath();
            for (const p of lit) {
                const r = p.light * scale * 2.65;
                ctx.moveTo(p.x + r, p.y);
                ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
            }
            ctx.fill();
            ctx.globalAlpha = 1;
        }

        function dot(p, radius, color) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, radius * scale, 0, Math.PI * 2);
            ctx.fillStyle = color;
            ctx.fill();
        }

        function drawRoute({ a, b, arc, bend, color, dashed, offset, period }) {
            const cx = (a.x + b.x) / 2 + bend * width;
            const cy = (a.y + b.y) / 2 - arc * height * 2;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.quadraticCurveTo(cx, cy, b.x, b.y);
            ctx.lineWidth = scale * 1.4;
            ctx.setLineDash(dashed ? [4 * scale, 5 * scale] : []);
            ctx.strokeStyle = color;
            ctx.globalAlpha = dashed ? 0.57 : 0.86;
            ctx.stroke();

            const phase = (time / period + offset) % 1;
            if (phase >= 0.7) {
                if (!reduced.matches) b.pulse = Math.max(b.pulse, (1 - phase) / 0.3);
                return;
            }
            const t = phase / 0.7;
            for (let i = 20; i >= 0; i--) {
                const u = Math.max(0, t - i * 0.004), s = 1 - u;
                const p = {
                    x: s * s * a.x + 2 * u * s * cx + u * u * b.x,
                    y: s * s * a.y + 2 * u * s * cy + u * u * b.y
                };
                ctx.globalAlpha = (1 - i / 21) * Math.min(1, u * 12, s * 12);
                if (!i) dot(p, 5, paper);
                dot(p, i ? 2.6 - i * 0.08 : 3.7, gold);
            }
        }

        function drawHub(p) {
            const color = p.primary ? gold : green;
            const r = p.primary ? 7.5 : 4.5;
            ctx.lineWidth = scale;
            ctx.strokeStyle = color;
            if (p.pulse) {
                ctx.globalAlpha = p.pulse;
                ctx.beginPath();
                ctx.arc(p.x, p.y, (r + 6 + 34 * (1 - p.pulse)) * scale, 0, Math.PI * 2);
                ctx.stroke();
            }
            ctx.globalAlpha = 1;
            dot(p, r + 5, paper);
            ctx.stroke();
            dot(p, r + 2 * p.pulse, color);
        }

        function draw() {
            ctx.clearRect(0, 0, width, height);
            drawMesh();
            for (const hub of hubs) {
                displace(hub);
                hub.pulse = 0;
            }
            routes.forEach(drawRoute);
            ctx.setLineDash([]);
            hubs.forEach(drawHub);
        }

        function resize() {
            width = canvas.clientWidth;
            height = canvas.clientHeight;
            const dpr = Math.min(2, Math.max(1.5, devicePixelRatio));
            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            scale = Math.max(0.65, Math.min(1.25, width / 880));
            const count = width < 600 ? 94 : 150;
            rows = Array.from({ length: Math.ceil(count * 0.8) }, (_, j) =>
                Array.from({ length: Math.ceil(count * 1.2) }, (_, i) =>
                    vertex(i / count - 0.1, j / (count * 0.68))));
            draw();
        }

        function animate(now) {
            const dt = Math.min((now - previousTime) / 1000, 0.06);
            previousTime = now;
            time += dt;
            if (ripple && time - ripple.start > 2.4) ripple = null;
            pointer.strength += (Number(pointer.active) - pointer.strength) * (1 - Math.exp(-dt * 6));
            if (pointer.strength < 0.001) pointer.strength = 0;
            if (pointer.active) {
                pointer.x += (pointer.targetX - pointer.x) * (1 - Math.exp(-dt * 12));
                pointer.y += (pointer.targetY - pointer.y) * (1 - Math.exp(-dt * 12));
            }
            draw();
            frame = requestAnimationFrame(animate);
        }

        function update() {
            cancelAnimationFrame(frame);
            toggle.hidden = reduced.matches;
            if (!visible || document.hidden) return;
            if (reduced.matches) {
                time = 0;
                ripple = null;
                pointer.strength = 0;
                draw();
            } else if (!paused) {
                previousTime = performance.now();
                frame = requestAnimationFrame(animate);
            }
        }

        toggle.addEventListener('click', () => {
            paused = !paused;
            toggle.classList.toggle('paused', paused);
            toggle.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
            update();
        });
        canvas.addEventListener('pointermove', event => {
            if (event.pointerType !== 'mouse' || reduced.matches || paused) return;
            if (!pointer.active) {
                pointer.x = event.offsetX;
                pointer.y = event.offsetY;
            }
            pointer.active = true;
            pointer.targetX = event.offsetX;
            pointer.targetY = event.offsetY;
        });
        canvas.addEventListener('pointerleave', () => { pointer.active = false; });
        canvas.addEventListener('pointerdown', event => {
            if (!reduced.matches && !paused) ripple = { x: event.offsetX, y: event.offsetY, start: time };
        });
        new ResizeObserver(resize).observe(canvas);
        new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            update();
        }).observe(canvas);
        reduced.addEventListener('change', update);
        document.addEventListener('visibilitychange', update);
    }

    // The Join Us page has a dark header and a full-width network of drifting nodes.
    const canvas = document.getElementById('hero-net');
    const hero = document.querySelector('.hero');
    const header = document.getElementById('header');
    if (!canvas || !hero || !canvas.getContext) return;

    // Header: hero colours only while the hero is underneath it.
    if (header) {
        let pending = false;
        const syncHeader = () => {
            pending = false;
            header.classList.toggle('on-hero', hero.getBoundingClientRect().bottom > header.offsetHeight);
        };
        window.addEventListener('scroll', () => {
            if (!pending) { pending = true; requestAnimationFrame(syncHeader); }
        }, { passive: true });
        window.addEventListener('resize', syncHeader);
        syncHeader();
    }

    const ctx = canvas.getContext('2d');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const LINE = '196, 226, 214';
    const GOLD = '226, 160, 62';
    const MAX_PACKETS = 16;

    let width = 0;
    let height = 0;
    let linkDistance = 150;
    let near = [];
    let far = [];
    let links = [];
    let packets = [];
    let pulses = [];
    let pointer = null;
    let parallax = { x: 0, y: 0 };
    let frame = 0;
    let lastTime = 0;
    let packetTimer = 0;
    let pulseTimer = 0;
    let visible = true;

    const random = (min, max) => min + Math.random() * (max - min);

    function makeNodes(count, speed, radius, hubChance) {
        return Array.from({ length: count }, () => {
            const hub = Math.random() < hubChance;
            return {
                x: random(0, width),
                y: random(0, height),
                vx: random(-speed, speed),
                vy: random(-speed, speed),
                r: hub ? random(2.8, 3.6) : random(radius[0], radius[1]),
                hub
            };
        });
    }

    function seed() {
        const area = width * height;
        near = makeNodes(Math.round(Math.min(110, Math.max(32, area / 14000))), 0.14, [1.1, 2.2], 0.12);
        far = makeNodes(Math.round(Math.min(90, Math.max(24, area / 18000))), 0.06, [0.6, 1.1], 0);
    }

    function resize() {
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        if (!near.length) {
            width = rect.width;
            height = rect.height;
            seed();
        } else {
            const sx = rect.width / width;
            const sy = rect.height / height;
            [...near, ...far].forEach(node => { node.x *= sx; node.y *= sy; });
            width = rect.width;
            height = rect.height;
        }
        linkDistance = width < 640 ? 112 : 152;
        draw();
    }

    function move(nodes, dt) {
        for (const node of nodes) {
            node.x += node.vx * dt;
            node.y += node.vy * dt;
            if (node.x < 0 || node.x > width) node.vx *= -1;
            if (node.y < 0 || node.y > height) node.vy *= -1;
        }
    }

    function step(dt) {
        move(near, dt);
        move(far, dt);

        // Ease the parallax offset toward the pointer.
        const target = pointer
            ? { x: (pointer.x / width - 0.5) * -24, y: (pointer.y / height - 0.5) * -16 }
            : { x: 0, y: 0 };
        parallax.x += (target.x - parallax.x) * 0.05 * dt;
        parallax.y += (target.y - parallax.y) * 0.05 * dt;

        packetTimer += dt;
        if (packetTimer > 9 && packets.length < MAX_PACKETS && links.length) {
            packetTimer = 0;
            const [a, b] = links[Math.floor(Math.random() * links.length)];
            const speed = random(0.012, 0.022);
            packets.push(Math.random() < 0.5 ? { a, b, t: 0, speed } : { a: b, b: a, t: 0, speed });
        }
        packets = packets.filter(packet => {
            packet.t += packet.speed * dt;
            const dx = packet.a.x - packet.b.x;
            const dy = packet.a.y - packet.b.y;
            return packet.t < 1 && dx * dx + dy * dy < (linkDistance * 1.2) ** 2;
        });

        pulseTimer += dt;
        if (pulseTimer > 150) {
            pulseTimer = 0;
            const hubs = near.filter(node => node.hub);
            if (hubs.length) pulses.push({ node: hubs[Math.floor(Math.random() * hubs.length)], t: 0 });
        }
        pulses = pulses.filter(pulse => (pulse.t += 0.008 * dt) < 1);
    }

    function drawLinks(nodes, distance, alpha, collect) {
        const maxSq = distance * distance;
        for (let i = 0; i < nodes.length; i++) {
            const a = nodes[i];
            for (let j = i + 1; j < nodes.length; j++) {
                const b = nodes[j];
                const dx = a.x - b.x;
                const dy = a.y - b.y;
                const distSq = dx * dx + dy * dy;
                if (distSq > maxSq) continue;
                if (collect) links.push([a, b]);
                ctx.strokeStyle = `rgba(${LINE}, ${(1 - Math.sqrt(distSq) / distance) * alpha})`;
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();
            }
        }
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);
        links = [];
        ctx.lineWidth = 1;

        // Far layer: small, dim, and shifted less by the pointer for depth.
        ctx.save();
        ctx.translate(parallax.x * 0.4, parallax.y * 0.4);
        drawLinks(far, linkDistance * 0.75, 0.14, false);
        ctx.fillStyle = `rgba(${LINE}, 0.35)`;
        for (const node of far) {
            ctx.beginPath();
            ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();

        ctx.save();
        ctx.translate(parallax.x, parallax.y);
        drawLinks(near, linkDistance, 0.42, true);

        if (pointer) {
            const px = pointer.x - parallax.x;
            const py = pointer.y - parallax.y;
            for (const node of near) {
                const dx = node.x - px;
                const dy = node.y - py;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist > 190) continue;
                ctx.strokeStyle = `rgba(${GOLD}, ${(1 - dist / 190) * 0.45})`;
                ctx.beginPath();
                ctx.moveTo(px, py);
                ctx.lineTo(node.x, node.y);
                ctx.stroke();
            }
        }

        for (const pulse of pulses) {
            ctx.strokeStyle = `rgba(${GOLD}, ${(1 - pulse.t) * 0.7})`;
            ctx.beginPath();
            ctx.arc(pulse.node.x, pulse.node.y, pulse.node.r + pulse.t * 26, 0, Math.PI * 2);
            ctx.stroke();
        }

        for (const node of near) {
            if (node.hub) {
                const halo = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, 22);
                halo.addColorStop(0, 'rgba(196, 226, 214, 0.22)');
                halo.addColorStop(1, 'rgba(196, 226, 214, 0)');
                ctx.fillStyle = halo;
                ctx.beginPath();
                ctx.arc(node.x, node.y, 22, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.fillStyle = node.hub ? 'rgba(236, 246, 241, 0.92)' : `rgba(${LINE}, 0.7)`;
            ctx.beginPath();
            ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
            ctx.fill();
        }

        for (const packet of packets) {
            const x = packet.a.x + (packet.b.x - packet.a.x) * packet.t;
            const y = packet.a.y + (packet.b.y - packet.a.y) * packet.t;
            ctx.fillStyle = `rgba(${GOLD}, 0.18)`;
            ctx.beginPath();
            ctx.arc(x, y, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = `rgb(${GOLD})`;
            ctx.beginPath();
            ctx.arc(x, y, 2, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }

    function loop(time) {
        const dt = Math.min(time - lastTime, 50) / 16.67;
        lastTime = time;
        step(dt);
        draw();
        frame = requestAnimationFrame(loop);
    }

    function update() {
        cancelAnimationFrame(frame);
        frame = 0;
        if (visible && !reducedMotion.matches) {
            lastTime = performance.now();
            frame = requestAnimationFrame(loop);
        } else {
            draw();
        }
    }

    new ResizeObserver(resize).observe(canvas);
    new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        update();
    }).observe(hero);
    reducedMotion.addEventListener('change', update);

    hero.addEventListener('pointermove', event => {
        if (event.pointerType !== 'mouse') return;
        const rect = canvas.getBoundingClientRect();
        pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    });
    hero.addEventListener('pointerleave', () => { pointer = null; });
})();
