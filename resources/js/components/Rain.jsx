import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/utils/links';

const GLYPHS = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789ABCDEF';

// Matrix-style rain on a canvas (ported from site.js [data-rain]).
export default function Rain({ ink = '#050705', opacity = '0.28' }) {
    const ref = useRef(null);

    useEffect(() => {
        const cv = ref.current;
        const ctx = cv && cv.getContext('2d');
        if (!ctx) return undefined;
        const reduce = prefersReducedMotion();
        const mobile = window.matchMedia('(max-width: 800px)').matches;
        const size = mobile ? 15 : 17;
        let w = 1, h = 1, cols = 0, drops = [], speeds = [], raf = 0, last = 0;
        let inView = false, pageOn = true, warmed = false, io = null;

        function resize() {
            const r = cv.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            w = Math.max(1, r.width); h = Math.max(1, r.height);
            cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.font = size + 'px "JetBrains Mono", monospace';
            cols = Math.ceil(w / size);
            drops = []; speeds = [];
            for (let i = 0; i < cols; i++) { drops.push(Math.random() * -(h / size)); speeds.push(0.35 + Math.random() * 0.65); }
        }
        function step() {
            ctx.globalCompositeOperation = 'destination-out';
            ctx.fillStyle = 'rgba(0,0,0,0.12)';
            ctx.fillRect(0, 0, w, h);
            ctx.globalCompositeOperation = 'source-over';
            ctx.fillStyle = ink;
            for (let i = 0; i < cols; i++) {
                if (mobile && i % 2) continue;
                const y = drops[i] * size;
                if (y > 0) ctx.fillText(GLYPHS[(Math.random() * GLYPHS.length) | 0], i * size, y);
                drops[i] += speeds[i];
                if (y > h && Math.random() > 0.975) { drops[i] = Math.random() * -12; speeds[i] = 0.35 + Math.random() * 0.65; }
            }
        }
        function loop(now) {
            raf = requestAnimationFrame(loop);
            if (!inView || !pageOn || now - last < 48) return;
            last = now;
            step();
        }
        function onVisibility() { pageOn = !document.hidden; }

        resize();
        if (reduce) { for (let k = 0; k < 140; k++) step(); return undefined; }
        if ('IntersectionObserver' in window) {
            io = new IntersectionObserver((entries) => {
                inView = entries.some((x) => x.isIntersecting);
                if (inView && !warmed) { warmed = true; for (let n = 0; n < 110; n++) step(); }
            });
            io.observe(cv);
        } else { inView = true; for (let n2 = 0; n2 < 110; n2++) step(); }
        document.addEventListener('visibilitychange', onVisibility);
        raf = requestAnimationFrame(loop);
        window.addEventListener('resize', resize);
        return () => {
            cancelAnimationFrame(raf);
            if (io) io.disconnect();
            document.removeEventListener('visibilitychange', onVisibility);
            window.removeEventListener('resize', resize);
        };
    }, [ink]);

    return <canvas ref={ref} className="rain" style={{ opacity }} aria-hidden="true" />;
}
