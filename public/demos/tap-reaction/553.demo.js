"use strict";
(globalThis["webpackChunkgami_web"] = globalThis["webpackChunkgami_web"] || []).push([[553],{

/***/ 553:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createDomRendererAdapter: () => (/* binding */ createDomRendererAdapter)
/* harmony export */ });
/* harmony import */ var _asset_lease__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(145);

function createDomRendererAdapter() {
    return {
        profileId: 'dom_standard',
        capabilities: {
            adapter: 'dom',
            maxRecommendedSprites: 24,
            maxParticles: 16,
            supportsNativeTint: false,
            supportsAdditiveBlend: false,
            supportsStencilMask: true,
        },
        async prepare(manifest, profileId, signal, options) {
            (0,_asset_lease__WEBPACK_IMPORTED_MODULE_0__/* .assertNotAborted */ .JJ)(signal);
            const unique = [];
            const seen = new Set();
            for (const entry of manifest) {
                (0,_asset_lease__WEBPACK_IMPORTED_MODULE_0__/* .validateAdapterAssetUrl */ .xD)(entry.url, options);
                if (!seen.has(entry.url)) {
                    seen.add(entry.url);
                    unique.push(entry);
                }
            }
            (0,_asset_lease__WEBPACK_IMPORTED_MODULE_0__/* .assertNotAborted */ .JJ)(signal);
            return {
                profileId,
                assetEntries: unique,
                leaseRelease: (0,_asset_lease__WEBPACK_IMPORTED_MODULE_0__/* .acquireAssetLeases */ .qx)(unique),
            };
        },
        async mount(host, resources, sizing, callbacks) {
            if (callbacks?.signal?.aborted) {
                resources.leaseRelease();
                throw (0,_asset_lease__WEBPACK_IMPORTED_MODULE_0__/* .createAbortError */ .NK)('DOM renderer mount aborted');
            }
            let state = 'mounted';
            const deduper = new _asset_lease__WEBPACK_IMPORTED_MODULE_0__/* .BoundedEffectDeduper */ .ur();
            const root = document.createElement('div');
            root.dataset.adapter = 'dom';
            root.style.position = 'relative';
            root.style.overflow = 'hidden';
            root.style.width = `${sizing.width}px`;
            root.style.height = `${sizing.height}px`;
            root.style.borderRadius = '16px';
            const backdropLayer = document.createElement('div');
            backdropLayer.style.position = 'absolute';
            backdropLayer.style.inset = '0';
            backdropLayer.style.pointerEvents = 'none';
            root.appendChild(backdropLayer);
            const nodeLayer = document.createElement('div');
            nodeLayer.style.position = 'absolute';
            nodeLayer.style.inset = '0';
            nodeLayer.style.pointerEvents = 'none';
            root.appendChild(nodeLayer);
            const svgNamespace = 'http://www.w3.org/2000/svg';
            const trailSvg = document.createElementNS(svgNamespace, 'svg');
            trailSvg.setAttribute('aria-hidden', 'true');
            trailSvg.style.position = 'absolute';
            trailSvg.style.inset = '0';
            trailSvg.style.width = '100%';
            trailSvg.style.height = '100%';
            trailSvg.style.pointerEvents = 'none';
            root.appendChild(trailSvg);
            const fxLayer = document.createElement('div');
            fxLayer.style.position = 'absolute';
            fxLayer.style.inset = '0';
            fxLayer.style.pointerEvents = 'none';
            root.appendChild(fxLayer);
            host.appendChild(root);
            const nodeEls = new Map();
            const draw = (model, effects) => {
                if (state !== 'mounted')
                    return;
                root.style.backgroundColor = model.backgroundColorCss;
                trailSvg.setAttribute('viewBox', `0 0 ${model.logicalSize.width} ${model.logicalSize.height}`);
                const sx = root.clientWidth > 0 ? root.clientWidth / model.logicalSize.width : sizing.width / model.logicalSize.width;
                const sy = root.clientHeight > 0 ? root.clientHeight / model.logicalSize.height : sizing.height / model.logicalSize.height;
                const primaryClip = model.clipRegions[0];
                if (primaryClip) {
                    nodeLayer.style.left = `${primaryClip.x * sx}px`;
                    nodeLayer.style.top = `${primaryClip.y * sy}px`;
                    nodeLayer.style.width = `${primaryClip.w * sx}px`;
                    nodeLayer.style.height = `${primaryClip.h * sy}px`;
                    nodeLayer.style.overflow = 'hidden';
                    nodeLayer.style.borderRadius = `${primaryClip.radius}px`;
                }
                else {
                    nodeLayer.style.left = '0px';
                    nodeLayer.style.top = '0px';
                    nodeLayer.style.width = '100%';
                    nodeLayer.style.height = '100%';
                    nodeLayer.style.overflow = 'visible';
                    nodeLayer.style.borderRadius = '0px';
                }
                const offsetX = primaryClip ? primaryClip.x : 0;
                const offsetY = primaryClip ? primaryClip.y : 0;
                const seenIds = new Set();
                for (const node of model.nodes) {
                    seenIds.add(node.id);
                    let el = nodeEls.get(node.id);
                    if (!el) {
                        el = document.createElement('div');
                        el.style.position = 'absolute';
                        el.style.willChange = 'transform, opacity';
                        nodeLayer.appendChild(el);
                        nodeEls.set(node.id, el);
                    }
                    const w = node.w * sx;
                    const h = node.h * sy;
                    el.style.left = `${(node.x - offsetX) * sx}px`;
                    el.style.top = `${(node.y - offsetY) * sy}px`;
                    el.style.width = `${w}px`;
                    el.style.height = `${h}px`;
                    el.style.opacity = String(node.opacity);
                    if (node.assetRef) {
                        el.style.backgroundColor = 'transparent';
                        el.style.backgroundImage = `url("${node.assetRef}")`;
                        el.style.backgroundSize = 'contain';
                        el.style.backgroundPosition = 'center';
                        el.style.backgroundRepeat = 'no-repeat';
                    }
                    else {
                        el.style.backgroundImage = '';
                        el.style.backgroundColor = node.fillCss ?? '#38bdf8';
                    }
                    el.style.borderRadius = node.shape === 'circle' ? '9999px' : '6px';
                    el.style.boxShadow = node.glow ? `0 0 10px ${node.fillCss ?? '#38bdf8'}` : 'none';
                    const extraRot = node.shape === 'diamond' ? Math.PI / 4 : 0;
                    el.style.transform = `translate(-50%, -50%) rotate(${node.rotation + extraRot}rad) scale(${node.scale})`;
                }
                for (const [id, el] of nodeEls) {
                    if (!seenIds.has(id)) {
                        el.remove();
                        nodeEls.delete(id);
                    }
                }
                while (trailSvg.firstChild)
                    trailSvg.firstChild.remove();
                for (const trail of model.trails) {
                    if (trail.points.length < 2)
                        continue;
                    const poly = document.createElementNS(svgNamespace, 'polyline');
                    poly.setAttribute('points', trail.points.map((pt) => `${pt.x},${pt.y}`).join(' '));
                    poly.setAttribute('fill', 'none');
                    poly.setAttribute('stroke', trail.colorCss);
                    poly.setAttribute('stroke-width', String(trail.width));
                    poly.setAttribute('stroke-linecap', 'round');
                    poly.setAttribute('stroke-opacity', String(trail.alpha));
                    trailSvg.appendChild(poly);
                }
                for (const effect of effects) {
                    if (!deduper.shouldProcess(effect.eventId))
                        continue;
                    const badge = document.createElement('span');
                    badge.textContent = effect.label ?? effect.type;
                    badge.style.position = 'absolute';
                    badge.style.left = `${(effect.x ?? model.logicalSize.width / 2) * sx}px`;
                    badge.style.top = `${(effect.y ?? model.logicalSize.height / 2) * sy}px`;
                    badge.style.transform = 'translate(-50%, -50%)';
                    badge.style.color = effect.tintCss ?? '#ffffff';
                    badge.style.fontSize = '12px';
                    badge.style.fontWeight = '700';
                    fxLayer.appendChild(badge);
                    while (fxLayer.childElementCount > 8) {
                        fxLayer.firstElementChild?.remove();
                    }
                }
            };
            return {
                draw,
                resize(next) {
                    if (state === 'disposed')
                        return;
                    root.style.width = `${next.width}px`;
                    root.style.height = `${next.height}px`;
                },
                suspend() {
                    if (state === 'mounted')
                        state = 'suspended';
                },
                resume() {
                    if (state === 'suspended')
                        state = 'mounted';
                },
                dispose() {
                    if (state === 'disposed')
                        return;
                    state = 'disposed';
                    deduper.clear();
                    nodeEls.clear();
                    root.remove();
                    resources.leaseRelease();
                },
                getState: () => state,
            };
        },
    };
}


/***/ })

}]);