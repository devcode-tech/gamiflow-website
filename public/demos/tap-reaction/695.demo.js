"use strict";
(globalThis["webpackChunkgami_web"] = globalThis["webpackChunkgami_web"] || []).push([[695],{

/***/ 695:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createCanvas2DRendererAdapter: () => (/* binding */ createCanvas2DRendererAdapter),
/* harmony export */   getCanvas2DTexturePoolStats: () => (/* binding */ getCanvas2DTexturePoolStats)
/* harmony export */ });
/* harmony import */ var _runtime_effects_sim__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(831);
/* harmony import */ var _asset_lease__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(145);


const canvasImagePool = new _asset_lease__WEBPACK_IMPORTED_MODULE_0__/* .SharedTexturePool */ .h8();
function getCanvas2DTexturePoolStats() {
    return {
        totalRefs: canvasImagePool.getRefCount(),
    };
}
function loadImageElement(url) {
    if (typeof Image === 'undefined') {
        return Promise.reject(new Error('Image decoding is unavailable in this environment.'));
    }
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error(`Unable to decode image asset: ${url.slice(0, 64)}`));
        img.src = url;
    });
}
function destroyImageElement(img) {
    img.onload = null;
    img.onerror = null;
    try {
        img.src = '';
    }
    catch {
    }
}
function createHaloCanvas() {
    if (typeof document === 'undefined')
        return null;
    const c = document.createElement('canvas');
    c.width = 48;
    c.height = 48;
    const ctx = c.getContext('2d');
    if (!ctx)
        return null;
    const grad = ctx.createRadialGradient(24, 24, 2, 24, 24, 24);
    grad.addColorStop(0, 'rgba(255,255,255,0.9)');
    grad.addColorStop(0.5, 'rgba(255,255,255,0.3)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 48, 48);
    return c;
}
function drawRoundedRectPath(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
}
function createCanvas2DRendererAdapter() {
    return {
        profileId: 'canvas_light',
        capabilities: {
            adapter: 'canvas2d',
            maxRecommendedSprites: 48,
            maxParticles: 48,
            supportsNativeTint: false,
            supportsAdditiveBlend: true,
            supportsStencilMask: true,
        },
        async prepare(manifest, profileId, signal, options) {
            return canvasImagePool.prepareBatch(manifest, profileId, {
                loader: (entry) => loadImageElement(entry.url),
                destroy: (img) => destroyImageElement(img),
                signal,
                validation: options,
            });
        },
        async mount(host, resources, sizing, callbacks) {
            if (callbacks?.signal?.aborted) {
                resources.leaseRelease();
                throw (0,_asset_lease__WEBPACK_IMPORTED_MODULE_0__/* .createAbortError */ .NK)('Canvas2D mount aborted');
            }
            let canvas = null;
            let haloCanvas = null;
            let state = 'preparing';
            const effectsCtrl = new _runtime_effects_sim__WEBPACK_IMPORTED_MODULE_1__/* .EffectsParticleSimulation */ .I({ maxPool: 48 });
            try {
                canvas = document.createElement('canvas');
                canvas.dataset.adapter = 'canvas2d';
                canvas.style.display = 'block';
                canvas.style.borderRadius = '16px';
                let currentSizing = {
                    width: sizing.width,
                    height: sizing.height,
                    dpr: Math.min(sizing.dpr || 1, 2),
                };
                const applyCanvasSize = (next) => {
                    if (!canvas || state === 'disposed')
                        return;
                    currentSizing = {
                        width: next.width,
                        height: next.height,
                        dpr: Math.min(next.dpr || 1, 2),
                    };
                    canvas.width = Math.max(1, Math.round(currentSizing.width * currentSizing.dpr));
                    canvas.height = Math.max(1, Math.round(currentSizing.height * currentSizing.dpr));
                    canvas.style.width = `${currentSizing.width}px`;
                    canvas.style.height = `${currentSizing.height}px`;
                };
                applyCanvasSize(sizing);
                const ctx = canvas.getContext('2d');
                if (!ctx) {
                    throw new Error('Canvas 2D rendering context is unavailable.');
                }
                if (callbacks?.signal?.aborted) {
                    throw (0,_asset_lease__WEBPACK_IMPORTED_MODULE_0__/* .createAbortError */ .NK)('Canvas2D mount aborted');
                }
                host.appendChild(canvas);
                haloCanvas = createHaloCanvas();
                const preparedMap = resources.resolvedTextures;
                state = 'mounted';
                const getSprite = (url) => {
                    const hit = preparedMap?.get(url) ?? canvasImagePool.get(url);
                    return hit && hit.complete && hit.naturalWidth > 0 ? hit : null;
                };
                const draw = (model, effects, dtMs) => {
                    if (state !== 'mounted' || !canvas)
                        return;
                    const scaleX = (currentSizing.width * currentSizing.dpr) / Math.max(1, model.logicalSize.width);
                    const scaleY = (currentSizing.height * currentSizing.dpr) / Math.max(1, model.logicalSize.height);
                    ctx.save();
                    ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
                    if (!model.backgroundColorCss || model.backgroundColorCss === 'transparent') {
                        ctx.clearRect(0, 0, model.logicalSize.width, model.logicalSize.height);
                    }
                    else {
                        ctx.fillStyle = model.backgroundColorCss;
                        ctx.fillRect(0, 0, model.logicalSize.width, model.logicalSize.height);
                    }
                    for (const layer of model.backdropLayers) {
                        ctx.save();
                        ctx.globalAlpha = layer.opacity;
                        if (layer.blend === 'add')
                            ctx.globalCompositeOperation = 'lighter';
                        if (layer.fillColor && layer.fillColor !== 'transparent') {
                            ctx.fillStyle = layer.fillColor;
                            ctx.fillRect(0, 0, model.logicalSize.width, model.logicalSize.height);
                        }
                        ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
                        ctx.lineWidth = 1;
                        const step = 32;
                        const ox = layer.scrollX % step;
                        const oy = layer.scrollY % step;
                        for (let gx = -step + ox; gx < model.logicalSize.width + step; gx += step) {
                            ctx.beginPath();
                            ctx.moveTo(gx, 0);
                            ctx.lineTo(gx, model.logicalSize.height);
                            ctx.stroke();
                        }
                        for (let gy = -step + oy; gy < model.logicalSize.height + step; gy += step) {
                            ctx.beginPath();
                            ctx.moveTo(0, gy);
                            ctx.lineTo(model.logicalSize.width, gy);
                            ctx.stroke();
                        }
                        ctx.restore();
                    }
                    const clip = model.clipRegions[0];
                    if (clip) {
                        ctx.save();
                        drawRoundedRectPath(ctx, clip.x, clip.y, clip.w, clip.h, clip.radius);
                        ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
                        ctx.fill();
                        ctx.clip();
                    }
                    for (const node of model.nodes) {
                        ctx.save();
                        ctx.translate(node.x, node.y);
                        ctx.rotate(node.rotation);
                        ctx.scale(node.scale, node.scale);
                        ctx.globalAlpha = node.opacity;
                        if (node.blend === 'add')
                            ctx.globalCompositeOperation = 'lighter';
                        if (node.glow && haloCanvas) {
                            ctx.save();
                            ctx.globalCompositeOperation = 'lighter';
                            ctx.globalAlpha = node.opacity * 0.65;
                            ctx.drawImage(haloCanvas, -node.w * 0.9, -node.h * 0.9, node.w * 1.8, node.h * 1.8);
                            ctx.restore();
                        }
                        const spriteImg = node.assetRef ? getSprite(node.assetRef) : null;
                        if (spriteImg) {
                            ctx.drawImage(spriteImg, -node.w / 2, -node.h / 2, node.w, node.h);
                            ctx.restore();
                            continue;
                        }
                        ctx.fillStyle = node.fillCss ?? '#38bdf8';
                        if (node.shape === 'circle') {
                            ctx.beginPath();
                            ctx.arc(0, 0, Math.min(node.w, node.h) / 2, 0, Math.PI * 2);
                            ctx.fill();
                        }
                        else if (node.shape === 'diamond') {
                            ctx.rotate(Math.PI / 4);
                            drawRoundedRectPath(ctx, -node.w * 0.38, -node.h * 0.38, node.w * 0.76, node.h * 0.76, 4);
                            ctx.fill();
                        }
                        else {
                            drawRoundedRectPath(ctx, -node.w / 2, -node.h / 2, node.w, node.h, 5);
                            ctx.fill();
                        }
                        ctx.restore();
                    }
                    if (clip)
                        ctx.restore();
                    for (const trail of model.trails) {
                        if (trail.points.length < 2)
                            continue;
                        ctx.save();
                        ctx.globalAlpha = trail.alpha;
                        if (trail.blend === 'add')
                            ctx.globalCompositeOperation = 'lighter';
                        ctx.strokeStyle = trail.colorCss;
                        ctx.lineWidth = trail.width;
                        ctx.lineCap = 'round';
                        ctx.lineJoin = 'round';
                        ctx.beginPath();
                        ctx.moveTo(trail.points[0].x, trail.points[0].y);
                        for (let i = 1; i < trail.points.length; i++) {
                            ctx.lineTo(trail.points[i].x, trail.points[i].y);
                        }
                        ctx.stroke();
                        ctx.restore();
                    }
                    for (const effect of effects) {
                        effectsCtrl.emitSemanticEvent(effect, model.logicalSize.width, model.logicalSize.height);
                    }
                    effectsCtrl.step(dtMs, model.logicalSize.width, model.logicalSize.height);
                    ctx.save();
                    ctx.globalCompositeOperation = 'lighter';
                    effectsCtrl.forEachActiveParticle((p) => {
                        ctx.save();
                        ctx.globalAlpha = p.alpha;
                        ctx.fillStyle = p.color;
                        ctx.beginPath();
                        ctx.arc(p.x, p.y, Math.max(1.5, p.size * 0.45 * p.lifeRatio), 0, Math.PI * 2);
                        ctx.fill();
                        ctx.restore();
                    });
                    ctx.restore();
                    ctx.restore();
                };
                return {
                    draw,
                    resize: applyCanvasSize,
                    suspend() {
                        if (state === 'mounted') {
                            state = 'suspended';
                            effectsCtrl.suspend();
                        }
                    },
                    resume() {
                        if (state === 'suspended') {
                            state = 'mounted';
                            effectsCtrl.resume();
                        }
                    },
                    dispose() {
                        if (state === 'disposed')
                            return;
                        state = 'disposed';
                        effectsCtrl.dispose();
                        if (haloCanvas) {
                            haloCanvas.width = 0;
                            haloCanvas.height = 0;
                            haloCanvas = null;
                        }
                        if (canvas) {
                            canvas.width = 0;
                            canvas.height = 0;
                            canvas.remove();
                            canvas = null;
                        }
                        resources.leaseRelease();
                    },
                    getState: () => state,
                };
            }
            catch (err) {
                state = 'disposed';
                effectsCtrl.dispose();
                if (haloCanvas) {
                    haloCanvas.width = 0;
                    haloCanvas.height = 0;
                }
                if (canvas) {
                    canvas.width = 0;
                    canvas.height = 0;
                    canvas.remove();
                }
                resources.leaseRelease();
                throw err;
            }
        },
    };
}


/***/ })

}]);