/**
 * APPARATUS THEME - JTG 1:1 REPLICA CONTROLLER
 * Full Desert Sunset Parallax, Glassmorphism Login Card & Forgot Password System
 */
(function () {
  'use strict';

  // Embedded Lenis 1.3.26 Smooth Scroll Engine (Matching https://moradosolution.in architecture)
  if (typeof globalThis.Lenis === 'undefined') {
    (function () { var e = `1.3.26`; function t(e, t, n) { return Math.max(e, Math.min(t, n)) } function n(e, t, n) { return (1 - n) * e + n * t } function r(e, t, r, i) { return n(e, t, 1 - Math.exp(-r * i)) } function i(e, t) { return (e % t + t) % t } var a = class { isRunning = !1; value = 0; from = 0; to = 0; currentTime = 0; lerp; duration; easing; onUpdate; advance(e) { if (!this.isRunning) return; let n = !1; if (this.duration && this.easing) { this.currentTime += e; let r = t(0, this.currentTime / this.duration, 1); n = r >= 1; let i = n ? 1 : this.easing(r); this.value = this.from + (this.to - this.from) * i } else this.lerp ? (this.value = r(this.value, this.to, this.lerp * 60, e), Math.round(this.value) === Math.round(this.to) && (this.value = this.to, n = !0)) : (this.value = this.to, n = !0); n && this.stop(), this.onUpdate?.(this.value, n) } stop() { this.isRunning = !1 } fromTo(e, t, { lerp: n, duration: r, easing: i, onStart: a, onUpdate: o }) { this.from = this.value = e, this.to = t, this.lerp = n, this.duration = r, this.easing = i, this.currentTime = 0, this.isRunning = !0, a?.(), this.onUpdate = o } }; function o(e, t) { let n; return function (...r) { clearTimeout(n), n = setTimeout(() => { n = void 0, e.apply(this, r) }, t) } } var s = class { width = 0; height = 0; scrollHeight = 0; scrollWidth = 0; debouncedResize; wrapperResizeObserver; contentResizeObserver; constructor(e, t, { autoResize: n = !0, debounce: r = 250 } = {}) { this.wrapper = e, this.content = t, n && (this.debouncedResize = o(this.resize, r), this.wrapper instanceof Window ? window.addEventListener(`resize`, this.debouncedResize) : (this.wrapperResizeObserver = new ResizeObserver(this.debouncedResize), this.wrapperResizeObserver.observe(this.wrapper)), this.contentResizeObserver = new ResizeObserver(this.debouncedResize), this.contentResizeObserver.observe(this.content)), this.resize() } destroy() { this.wrapperResizeObserver?.disconnect(), this.contentResizeObserver?.disconnect(), this.wrapper === window && this.debouncedResize && window.removeEventListener(`resize`, this.debouncedResize) } resize = () => { this.onWrapperResize(), this.onContentResize() }; onWrapperResize = () => { this.wrapper instanceof Window ? (this.width = window.innerWidth, this.height = window.innerHeight) : (this.width = this.wrapper.clientWidth, this.height = this.wrapper.clientHeight) }; onContentResize = () => { this.wrapper instanceof Window ? (this.scrollHeight = this.content.scrollHeight, this.scrollWidth = this.content.scrollWidth) : (this.scrollHeight = this.wrapper.scrollHeight, this.scrollWidth = this.wrapper.scrollWidth) }; get limit() { return { x: this.scrollWidth - this.width, y: this.scrollHeight - this.height } } }, c = class { events = {}; emit(e, ...t) { let n = this.events[e] || []; for (let e = 0, r = n.length; e < r; e++)n[e]?.(...t) } on(e, t) { return this.events[e] ? this.events[e].push(t) : this.events[e] = [t], () => { this.events[e] = this.events[e]?.filter(e => t !== e) } } off(e, t) { this.events[e] = this.events[e]?.filter(e => t !== e) } destroy() { this.events = {} } }; let l = { passive: !1 }; function u(e, t) { return e === 1 ? 16.666666666666668 : e === 2 ? t : 1 } var d = class { touchStart = { x: 0, y: 0 }; lastDelta = { x: 0, y: 0 }; window = { width: 0, height: 0 }; emitter = new c; constructor(e, t = { wheelMultiplier: 1, touchMultiplier: 1 }) { this.element = e, this.options = t, window.addEventListener(`resize`, this.onWindowResize), this.onWindowResize(), this.element.addEventListener(`wheel`, this.onWheel, l), this.element.addEventListener(`touchstart`, this.onTouchStart, l), this.element.addEventListener(`touchmove`, this.onTouchMove, l), this.element.addEventListener(`touchend`, this.onTouchEnd, l) } on(e, t) { return this.emitter.on(e, t) } destroy() { this.emitter.destroy(), window.removeEventListener(`resize`, this.onWindowResize), this.element.removeEventListener(`wheel`, this.onWheel, l), this.element.removeEventListener(`touchstart`, this.onTouchStart, l), this.element.removeEventListener(`touchmove`, this.onTouchMove, l), this.element.removeEventListener(`touchend`, this.onTouchEnd, l) } onTouchStart = e => { let { clientX: t, clientY: n } = e.targetTouches ? e.targetTouches[0] : e; this.touchStart.x = t, this.touchStart.y = n, this.lastDelta = { x: 0, y: 0 }, this.emitter.emit(`scroll`, { deltaX: 0, deltaY: 0, event: e }) }; onTouchMove = e => { let { clientX: t, clientY: n } = e.targetTouches ? e.targetTouches[0] : e, r = -(t - this.touchStart.x) * this.options.touchMultiplier, i = -(n - this.touchStart.y) * this.options.touchMultiplier; this.touchStart.x = t, this.touchStart.y = n, this.lastDelta = { x: r, y: i }, this.emitter.emit(`scroll`, { deltaX: r, deltaY: i, event: e }) }; onTouchEnd = e => { this.emitter.emit(`scroll`, { deltaX: this.lastDelta.x, deltaY: this.lastDelta.y, event: e }) }; onWheel = e => { let { deltaX: t, deltaY: n, deltaMode: r } = e, i = u(r, this.window.width), a = u(r, this.window.height); t *= i, n *= a, t *= this.options.wheelMultiplier, n *= this.options.wheelMultiplier, this.emitter.emit(`scroll`, { deltaX: t, deltaY: n, event: e }) }; onWindowResize = () => { this.window = { width: window.innerWidth, height: window.innerHeight } } }; let f = e => Math.min(1, 1.001 - 2 ** (-10 * e)); var p = class { _isScrolling = !1; _isStopped = !1; _isLocked = !1; _preventNextNativeScrollEvent = !1; _resetVelocityTimeout = null; _rafId = null; _isDraggingSelection = !1; reducedMotionMediaQuery = window.matchMedia(`(prefers-reduced-motion: reduce)`); isTouching; isIos; time = 0; userData = {}; lastVelocity = 0; velocity = 0; direction = 0; options; targetScroll; animatedScroll; animate = new a; emitter = new c; dimensions; virtualScroll; constructor({ wrapper: t = window, content: n = document.documentElement, eventsTarget: r = t, smoothWheel: i = !0, syncTouch: a = !1, syncTouchLerp: o = .075, touchInertiaExponent: c = 1.7, duration: l, easing: u, lerp: p = .1, infinite: m = !1, orientation: h = `vertical`, gestureOrientation: g = h === `horizontal` ? `both` : `vertical`, touchMultiplier: _ = 1, wheelMultiplier: v = 1, autoResize: y = !0, prevent: b, virtualScroll: x, overscroll: S = !0, autoRaf: C = !1, anchors: w = !1, autoToggle: T = !1, allowNestedScroll: E = !1, __experimental__naiveDimensions: D = !1, naiveDimensions: O = D, stopInertiaOnNavigate: k = !1, respectReducedMotion: A = !0 } = {}) { window.lenisVersion = e, window.lenis || (window.lenis = {}), window.lenis.version = e, h === `horizontal` && (window.lenis.horizontal = !0), a === !0 && (window.lenis.touch = !0), this.isIos = /(iPad|iPhone|iPod)/g.test(navigator.userAgent), (!t || t === document.documentElement) && (t = window), typeof l == `number` && typeof u != `function` ? u = f : typeof u == `function` && typeof l != `number` && (l = 1), this.options = { wrapper: t, content: n, eventsTarget: r, smoothWheel: i, syncTouch: a, syncTouchLerp: o, touchInertiaExponent: c, duration: l, easing: u, lerp: p, infinite: m, gestureOrientation: g, orientation: h, touchMultiplier: _, wheelMultiplier: v, autoResize: y, prevent: b, virtualScroll: x, overscroll: S, autoRaf: C, anchors: w, autoToggle: T, allowNestedScroll: E, naiveDimensions: O, stopInertiaOnNavigate: k, respectReducedMotion: A }, this.dimensions = new s(t, n, { autoResize: y }), this.updateClassName(), this.targetScroll = this.animatedScroll = this.actualScroll, this.options.wrapper.addEventListener(`scroll`, this.onNativeScroll), this.options.wrapper.addEventListener(`scrollend`, this.onScrollEnd, { capture: !0 }), (this.options.anchors || this.options.stopInertiaOnNavigate) && this.options.wrapper.addEventListener(`click`, this.onClick), this.options.wrapper.addEventListener(`pointerdown`, this.onPointerDown), this.virtualScroll = new d(r, { touchMultiplier: _, wheelMultiplier: v }), this.virtualScroll.on(`scroll`, this.onVirtualScroll), this.options.autoToggle && (this.checkOverflow(), this.rootElement.addEventListener(`transitionend`, this.onTransitionEnd)), this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf)) } destroy() { this.emitter.destroy(), this.options.wrapper.removeEventListener(`scroll`, this.onNativeScroll), this.options.wrapper.removeEventListener(`scrollend`, this.onScrollEnd, { capture: !0 }), this.options.wrapper.removeEventListener(`pointerdown`, this.onPointerDown), (this.options.anchors || this.options.stopInertiaOnNavigate) && this.options.wrapper.removeEventListener(`click`, this.onClick), this.virtualScroll.destroy(), this.dimensions.destroy(), this.cleanUpClassName(), this._rafId && cancelAnimationFrame(this._rafId) } on(e, t) { return this.emitter.on(e, t) } off(e, t) { return this.emitter.off(e, t) } onScrollEnd = e => { e instanceof CustomEvent || (this.isScrolling === `smooth` || this.isScrolling === !1) && e.stopPropagation() }; dispatchScrollendEvent = () => { this.options.wrapper.dispatchEvent(new CustomEvent(`scrollend`, { bubbles: this.options.wrapper === window, detail: { lenisScrollEnd: !0 } })) }; get overflow() { let e = this.isHorizontal ? `overflow-x` : `overflow-y`; return getComputedStyle(this.rootElement)[e] } checkOverflow() { [`hidden`, `clip`].includes(this.overflow) ? this.internalStop() : this.internalStart() } onTransitionEnd = e => { e.propertyName?.includes(`overflow`) && e.target === this.rootElement && this.checkOverflow() }; setScroll(e) { this.isHorizontal ? this.options.wrapper.scrollTo({ left: e, behavior: `instant` }) : this.options.wrapper.scrollTo({ top: e, behavior: `instant` }) } onClick = e => { let t = e.composedPath().filter(e => e instanceof HTMLAnchorElement && e.href).map(e => new URL(e.href)), n = new URL(window.location.href); if (this.options.anchors) { let e = t.find(e => n.host === e.host && n.pathname === e.pathname && e.hash); if (e) { let t = typeof this.options.anchors == `object` && this.options.anchors ? this.options.anchors : void 0, n = decodeURIComponent(e.hash); this.scrollTo(n, t); return } } if (this.options.stopInertiaOnNavigate && t.some(e => n.host === e.host && n.pathname !== e.pathname)) { this.reset(); return } }; onPointerDown = e => { e.button === 1 && this.reset() }; isTouchOnSelectionHandle(e) { let t = window.getSelection(); if (!t || t.isCollapsed || t.rangeCount === 0) return !1; let n = e.targetTouches[0] ?? e.changedTouches[0]; if (!n) return !1; let r = t.getRangeAt(0).getClientRects(); if (r.length === 0) return !1; let i = r[0], a = r[r.length - 1], o = Math.hypot(n.clientX - i.left, n.clientY - i.top) <= 40, s = Math.hypot(n.clientX - a.right, n.clientY - a.bottom) <= 40; return o || s } onVirtualScroll = e => { if (typeof this.options.virtualScroll == `function` && this.options.virtualScroll(e) === !1) return; let { deltaX: t, deltaY: n, event: r } = e; if (this.emitter.emit(`virtual-scroll`, { deltaX: t, deltaY: n, event: r }), r.ctrlKey || r.lenisStopPropagation) return; let i = r.type.includes(`touch`), a = r.type.includes(`wheel`); if (i && this.isIos && (r.type === `touchstart` && (this._isDraggingSelection = this.isTouchOnSelectionHandle(r)), this._isDraggingSelection)) { r.type === `touchend` && (this._isDraggingSelection = !1); return } this.isTouching = r.type === `touchstart` || r.type === `touchmove`; let o = t === 0 && n === 0; if (this.options.syncTouch && i && r.type === `touchstart` && o && !this.isStopped && !this.isLocked) { this.reset(); return } let s = this.options.gestureOrientation === `vertical` && n === 0 || this.options.gestureOrientation === `horizontal` && t === 0; if (o || s) return; let c = r.composedPath(); c = c.slice(0, c.indexOf(this.rootElement)); let l = this.options.prevent, u = Math.abs(t) >= Math.abs(n) ? `horizontal` : `vertical`; if (c.find(e => e instanceof HTMLElement && (typeof l == `function` && l?.(e) || e.hasAttribute?.(`data-lenis-prevent`) || u === `vertical` && e.hasAttribute?.(`data-lenis-prevent-vertical`) || u === `horizontal` && e.hasAttribute?.(`data-lenis-prevent-horizontal`) || i && e.hasAttribute?.(`data-lenis-prevent-touch`) || a && e.hasAttribute?.(`data-lenis-prevent-wheel`) || this.options.allowNestedScroll && this.hasNestedScroll(e, { deltaX: t, deltaY: n })))) return; if (this.isStopped || this.isLocked) { r.cancelable && r.preventDefault(); return } if (!(this.options.syncTouch && i || this.options.smoothWheel && a)) { this.isScrolling = `native`, this.animate.stop(), r.lenisStopPropagation = !0; return } let d = n; this.options.gestureOrientation === `both` ? d = Math.abs(n) > Math.abs(t) ? n : t : this.options.gestureOrientation === `horizontal` && (d = t), (!this.options.overscroll || this.options.infinite || this.options.wrapper !== window && this.limit > 0 && (this.animatedScroll > 0 && this.animatedScroll < this.limit || this.animatedScroll === 0 && n > 0 || this.animatedScroll === this.limit && n < 0)) && (r.lenisStopPropagation = !0), r.cancelable && r.preventDefault(); let f = i && this.options.syncTouch, p = i && r.type === `touchend`; p && (d = Math.sign(d) * Math.abs(this.velocity) ** this.options.touchInertiaExponent), this.scrollTo(this.targetScroll + d, { programmatic: !1, ...f ? { lerp: p ? this.options.syncTouchLerp : 1 } : { lerp: this.options.lerp, duration: this.options.duration, easing: this.options.easing } }) }; resize() { this.dimensions.resize(), this.animatedScroll = this.targetScroll = this.actualScroll, this.emit() } emit() { this.emitter.emit(`scroll`, this) } onNativeScroll = () => { if (this._resetVelocityTimeout !== null && (clearTimeout(this._resetVelocityTimeout), this._resetVelocityTimeout = null), this._preventNextNativeScrollEvent) { this._preventNextNativeScrollEvent = !1; return } if (this.isScrolling === !1 || this.isScrolling === `native`) { let e = this.animatedScroll; this.animatedScroll = this.targetScroll = this.actualScroll, this.lastVelocity = this.velocity, this.velocity = this.animatedScroll - e, this.direction = Math.sign(this.animatedScroll - e), this.isStopped || (this.isScrolling = `native`), this.emit(), this.velocity !== 0 && (this._resetVelocityTimeout = setTimeout(() => { this.lastVelocity = this.velocity, this.velocity = 0, this.isScrolling = !1, this.emit() }, 400)) } }; reset() { this.isLocked = !1, this.isScrolling = !1, this.animatedScroll = this.targetScroll = this.actualScroll, this.lastVelocity = this.velocity = 0, this.animate.stop() } start() { if (this.isStopped) { if (this.options.autoToggle) { this.rootElement.style.removeProperty(`overflow`); return } this.internalStart() } } internalStart() { this.isStopped && (this.reset(), this.isStopped = !1, this.emit()) } stop() { if (!this.isStopped) { if (this.options.autoToggle) { this.rootElement.style.setProperty(`overflow`, `clip`); return } this.internalStop() } } internalStop() { this.isStopped || (this.reset(), this.isStopped = !0, this.emit()) } raf = e => { let t = e - (this.time || e); this.time = e, this.animate.advance(t * .001), this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf)) }; scrollTo(e, { offset: n = 0, immediate: r = !1, lock: i = !1, programmatic: a = !0, lerp: o = a ? this.options.lerp : void 0, duration: s = a ? this.options.duration : void 0, easing: c = a ? this.options.easing : void 0, onStart: l, onComplete: u, force: d = !1, userData: p } = {}) { if (this.prefersReducedMotion && (a ? r = !0 : (o = 1, s = void 0, c = void 0)), (this.isStopped || this.isLocked) && !d) return; let m = e, h = n; if (typeof m == `string` && [`top`, `left`, `start`, `#`].includes(m)) m = 0; else if (typeof m == `string` && [`bottom`, `right`, `end`].includes(m)) m = this.limit; else { let e = null; if (typeof m == `string` ? (e = m.startsWith(`#`) ? document.getElementById(m.slice(1)) : document.querySelector(m), e || (m === `#top` ? m = 0 : console.warn(`Lenis: Target not found`, m))) : m instanceof HTMLElement && m?.nodeType && (e = m), e) { if (this.options.wrapper !== window) { let e = this.rootElement.getBoundingClientRect(); h -= this.isHorizontal ? e.left : e.top } let t = e.getBoundingClientRect(), n = getComputedStyle(e), r = this.isHorizontal ? Number.parseFloat(n.scrollMarginLeft) : Number.parseFloat(n.scrollMarginTop), i = getComputedStyle(this.rootElement), a = this.isHorizontal ? Number.parseFloat(i.scrollPaddingLeft) : Number.parseFloat(i.scrollPaddingTop); m = (this.isHorizontal ? t.left : t.top) + this.animatedScroll - (Number.isNaN(r) ? 0 : r) - (Number.isNaN(a) ? 0 : a) } } if (typeof m == `number`) { if (m += h, this.options.infinite) { if (a) { this.targetScroll = this.animatedScroll = this.scroll; let e = m - this.animatedScroll; e > this.limit / 2 ? m -= this.limit : e < -this.limit / 2 && (m += this.limit) } } else m = t(0, m, this.limit); if (m === this.targetScroll) { l?.(this), u?.(this); return } if (this.userData = p ?? {}, r) { this.animatedScroll = this.targetScroll = m, this.setScroll(this.scroll), this.reset(), this.preventNextNativeScrollEvent(), this.emit(), u?.(this), this.userData = {}, requestAnimationFrame(() => { this.dispatchScrollendEvent() }); return } a || (this.targetScroll = m), typeof s == `number` && typeof c != `function` ? c = f : typeof c == `function` && typeof s != `number` && (s = 1), this.animate.fromTo(this.animatedScroll, m, { duration: s, easing: c, lerp: o, onStart: () => { i && (this.isLocked = !0), this.isScrolling = `smooth`, l?.(this) }, onUpdate: (e, t) => { this.isScrolling = `smooth`, this.lastVelocity = this.velocity, this.velocity = e - this.animatedScroll, this.direction = Math.sign(this.velocity), this.animatedScroll = e, this.setScroll(this.scroll), a && (this.targetScroll = e), t || this.emit(), t && (this.reset(), this.emit(), u?.(this), this.userData = {}, requestAnimationFrame(() => { this.dispatchScrollendEvent() }), this.preventNextNativeScrollEvent()) } }) } } preventNextNativeScrollEvent() { this._preventNextNativeScrollEvent = !0, requestAnimationFrame(() => { this._preventNextNativeScrollEvent = !1 }) } hasNestedScroll(e, { deltaX: t, deltaY: n }) { let r = Date.now(); e._lenis ||= {}; let i = e._lenis, a, o, s, c, l, u, d, f, p, m; if (r - (i.time ?? 0) > 2e3) { i.time = Date.now(); let t = window.getComputedStyle(e); if (i.computedStyle = t, a = [`auto`, `overlay`, `scroll`].includes(t.overflowX), o = [`auto`, `overlay`, `scroll`].includes(t.overflowY), l = [`auto`].includes(t.overscrollBehaviorX), u = [`auto`].includes(t.overscrollBehaviorY), i.hasOverflowX = a, i.hasOverflowY = o, !(a || o)) return !1; d = e.scrollWidth, f = e.scrollHeight, p = e.clientWidth, m = e.clientHeight, s = d > p, c = f > m, i.isScrollableX = s, i.isScrollableY = c, i.scrollWidth = d, i.scrollHeight = f, i.clientWidth = p, i.clientHeight = m, i.hasOverscrollBehaviorX = l, i.hasOverscrollBehaviorY = u } else s = i.isScrollableX, c = i.isScrollableY, a = i.hasOverflowX, o = i.hasOverflowY, d = i.scrollWidth, f = i.scrollHeight, p = i.clientWidth, m = i.clientHeight, l = i.hasOverscrollBehaviorX, u = i.hasOverscrollBehaviorY; if (!(a && s || o && c)) return !1; let h = Math.abs(t) >= Math.abs(n) ? `horizontal` : `vertical`, g, _, v, y, b, x; if (h === `horizontal`) g = Math.round(e.scrollLeft), _ = d - p, v = t, y = a, b = s, x = l; else if (h === `vertical`) g = Math.round(e.scrollTop), _ = f - m, v = n, y = o, b = c, x = u; else return !1; return !x && (g >= _ || g <= 0) ? !0 : (v > 0 ? g < _ : g > 0) && y && b } get rootElement() { return this.options.wrapper === window ? document.documentElement : this.options.wrapper } get limit() { return this.options.naiveDimensions ? this.isHorizontal ? this.rootElement.scrollWidth - this.rootElement.clientWidth : this.rootElement.scrollHeight - this.rootElement.clientHeight : this.dimensions.limit[this.isHorizontal ? `x` : `y`] } get isHorizontal() { return this.options.orientation === `horizontal` } get actualScroll() { let e = this.options.wrapper; return this.isHorizontal ? e.scrollX ?? e.scrollLeft : e.scrollY ?? e.scrollTop } get scroll() { return this.options.infinite ? i(this.animatedScroll, this.limit) : this.animatedScroll } get progress() { return this.limit === 0 ? 1 : this.scroll / this.limit } get isScrolling() { return this._isScrolling } set isScrolling(e) { this._isScrolling !== e && (this._isScrolling = e, this.updateClassName()) } get isStopped() { return this._isStopped } set isStopped(e) { this._isStopped !== e && (this._isStopped = e, this.updateClassName()) } get isLocked() { return this._isLocked } set isLocked(e) { this._isLocked !== e && (this._isLocked = e, this.updateClassName()) } get isSmooth() { return this.isScrolling === `smooth` } get prefersReducedMotion() { return this.options.respectReducedMotion && this.reducedMotionMediaQuery.matches } get className() { let e = `lenis`; return this.options.autoToggle && (e += ` lenis-autoToggle`), this.isStopped && (e += ` lenis-stopped`), this.isLocked && (e += ` lenis-locked`), this.isScrolling && (e += ` lenis-scrolling`), this.isScrolling === `smooth` && (e += ` lenis-smooth`), e } updateClassName() { this.cleanUpClassName(), this.className.split(` `).forEach(e => { this.rootElement.classList.add(e) }) } cleanUpClassName() { for (let e of Array.from(this.rootElement.classList)) (e === `lenis` || e.startsWith(`lenis-`)) && this.rootElement.classList.remove(e) } }; globalThis.Lenis = p, globalThis.Lenis.prototype = p.prototype })();
    //# sourceMappingURL=lenis.min.js.map
  }

  // Inject instant global CSS to permanently hide Pterodactyl progress bar / cyan glowing line
  (function injectInstantProgressBarKiller() {
    if (document.getElementById('apparatus-kill-progressbar')) return;
    const s = document.createElement('style');
    s.id = 'apparatus-kill-progressbar';
    s.textContent = `
      div[class*="ProgressBar"],
      div[class*="ProgressBar__BarFill"],
      div[class*="ProgressBar___StyledDiv"],
      .sc-14ayc3f-0,
      .sc-14ayc3f-1,
      [class*="sc-14ayc3f"],
      div[style*="hsl(178"],
      div[style*="211, 238"],
      div[style*="height: 2px"],
      div[style*="height:2px"] {
        display: none !important;
        visibility: hidden !important;
        height: 0 !important;
        min-height: 0 !important;
        max-height: 0 !important;
        width: 0 !important;
        opacity: 0 !important;
        box-shadow: none !important;
        pointer-events: none !important;
        position: absolute !important;
        top: -99999px !important;
        left: -99999px !important;
      }
    `;
    (document.head || document.documentElement).appendChild(s);
  })();

  function isAuthPage() {
    const p = window.location.pathname || '';
    return p.startsWith('/auth') || p === '/login' || p === '/register';
  }

  // Pre-flag document immediately so CSS centering and layout apply with zero layout shift
  if (isAuthPage() || isUnauthorizedAdminAttempt()) {
    document.documentElement.classList.add('apparatus-auth-page');
    if (document.body) {
      document.body.classList.add('apparatus-auth');
    }
  }

  function isUnauthorizedAdminAttempt() {
    const rawPath = window.location.pathname || '';
    if (!rawPath.startsWith('/admin')) return false;

    // Check if this is the legitimate Pterodactyl Admin Panel
    if (document.querySelector('.main-sidebar') || document.querySelector('.content-wrapper') || document.body.classList.contains('skin-blue')) {
      return false;
    }

    const user = window.PterodactylUser;
    if (user && user.root_admin) {
      return false;
    }

    return true;
  }

  // Lightweight Web Audio API tactile feedback (Optimized Singleton - Zero Click Delay)
  function playClickSound(force) {
    if (!force && localStorage.getItem('apparatus_sound') !== 'true') return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!window._apparatusAudioCtx || window._apparatusAudioCtx.state === 'closed') {
        window._apparatusAudioCtx = new AudioCtx();
      }
      const ctx = window._apparatusAudioCtx;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(580, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    } catch (e) { }
  }

  // Toast / Popup Notification System
  function showToast(type, title, message, force) {
    if (!force && localStorage.getItem('apparatus_toast_enabled') === 'false') return;
    const existing = document.getElementById('apparatus-toast');
    if (existing) {
      if (existing._dismissTimer) clearTimeout(existing._dismissTimer);
      existing.remove();
    }

    const kind = (type === 'success' || type === 'error' || type === 'warning') ? type : 'info';
    const toast = document.createElement('div');
    toast.id = 'apparatus-toast';
    toast.className = 'apparatus-toast apparatus-toast-' + kind;
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');

    let iconSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4ade80" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';
    if (kind === 'success') {
      iconSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4ade80" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>';
    } else if (kind === 'error') {
      iconSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f87171" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>';
    } else if (kind === 'warning') {
      iconSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>';
    }

    const dismissMs = kind === 'success' ? 4000 : 5000;

    const iconEl = document.createElement('div');
    iconEl.className = 'apparatus-toast-icon';
    iconEl.innerHTML = iconSvg;

    const contentEl = document.createElement('div');
    contentEl.className = 'apparatus-toast-content';

    const titleEl = document.createElement('div');
    titleEl.className = 'apparatus-toast-title';
    titleEl.textContent = title || '';

    const msgEl = document.createElement('div');
    msgEl.className = 'apparatus-toast-msg';
    msgEl.textContent = message || '';

    contentEl.appendChild(titleEl);
    contentEl.appendChild(msgEl);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'apparatus-toast-close';
    closeBtn.setAttribute('aria-label', 'Dismiss notification');
    closeBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

    const barEl = document.createElement('div');
    barEl.className = 'apparatus-toast-bar';
    barEl.style.animation = 'apparatusToastProgress ' + dismissMs + 'ms linear forwards';

    toast.appendChild(iconEl);
    toast.appendChild(contentEl);
    toast.appendChild(closeBtn);
    toast.appendChild(barEl);

    document.body.appendChild(toast);

    function closeToast() {
      if (toast._dismissTimer) clearTimeout(toast._dismissTimer);
      toast.classList.remove('apparatus-toast-show');
      setTimeout(function () { if (toast.parentNode) toast.remove(); }, 350);
    }

    closeBtn.addEventListener('click', closeToast);

    let remaining = dismissMs;
    let startedAt = Date.now();
    toast.addEventListener('mouseenter', function () {
      if (toast._dismissTimer) clearTimeout(toast._dismissTimer);
      remaining = Math.max(400, remaining - (Date.now() - startedAt));
    });
    toast.addEventListener('mouseleave', function () {
      startedAt = Date.now();
      toast._dismissTimer = setTimeout(closeToast, remaining);
    });

    setTimeout(function () {
      toast.classList.add('apparatus-toast-show');
    }, 20);

    toast._dismissTimer = setTimeout(closeToast, dismissMs);
  }

  // Toast Alert Notification Trigger (Only Top-Right Popup)
  function showRedeemModal(type, title, message, points) {
    const oldModal = document.getElementById('apparatus-redeem-result-modal');
    if (oldModal) oldModal.remove();
    showToast(type, title, message, true);
  }

  // React Synthetic Input Helper
  function setReactValue(input, val) {
    if (!input) return;
    const lastVal = input.value;
    input.value = val;
    const tracker = input._valueTracker;
    if (tracker) tracker.setValue(lastVal);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // Fetch CSRF Token (Multi-layer Fallback for Auth & React Pages)
  function getCsrfToken() {
    const metaCsrf = document.querySelector('meta[name="csrf-token"]');
    if (metaCsrf && metaCsrf.getAttribute('content')) {
      return metaCsrf.getAttribute('content');
    }
    const inputCsrf = document.querySelector('input[name="_token"]');
    if (inputCsrf && inputCsrf.value) {
      return inputCsrf.value;
    }
    if (window.Pterodactyl && window.Pterodactyl.csrfToken) {
      return window.Pterodactyl.csrfToken;
    }
    if (window.SiteConfiguration && window.SiteConfiguration.csrfToken) {
      return window.SiteConfiguration.csrfToken;
    }
    const match = document.cookie.match(/(^|;)\s*XSRF-TOKEN\s*=\s*([^;]+)/);
    if (match) {
      return decodeURIComponent(match[2]);
    }
    return '';
  }


  // Accurate Active Sidebar Route Highlighting
  function updateActiveSidebarLinks() {
    const rawPath = window.location.pathname || '/';
    // Normalize path by stripping trailing slash (unless root '/')
    const currentPath = (rawPath.length > 1 && rawPath.endsWith('/')) ? rawPath.slice(0, -1) : rawPath;

    const isResourceTab = currentPath === '/resource' || currentPath === '/billing/resource' || window.location.hash === '#resource';
    const isStoreTab = currentPath === '/store' || currentPath === '/billing/store' || window.location.hash === '#store';
    const isEarnTab = !isResourceTab && !isStoreTab && (currentPath === '/earn' || currentPath === '/billing/earn' || window.location.hash === '#earn');
    const isApparatusSettingsTab = !isResourceTab && !isStoreTab && !isEarnTab && (currentPath === '/apparatus-settings' || window.location.hash === '#apparatus-settings');
    const isPanelSettingsTab = !isResourceTab && !isStoreTab && !isEarnTab && !isApparatusSettingsTab && (currentPath === '/panel-settings' || currentPath === '/settings' || window.location.hash === '#panel-settings' || window.location.hash === '#settings');
    const isSettingsTab = isPanelSettingsTab || isApparatusSettingsTab;
    const isVpsTab = !isResourceTab && !isStoreTab && !isEarnTab && !isSettingsTab && (currentPath === '/vps' || currentPath.startsWith('/vps/') || window.location.hash === '#vps');
    const isServerTab = !isResourceTab && !isStoreTab && !isEarnTab && !isSettingsTab && !isVpsTab && (currentPath === '/servers' || currentPath.startsWith('/servers/') || window.location.hash === '#servers');
    const isDashboardTab = !isResourceTab && !isStoreTab && !isEarnTab && !isSettingsTab && !isVpsTab && !isServerTab && (currentPath === '/' || currentPath === '/dashboard');

    const links = document.querySelectorAll('.apparatus-nav-link[data-path], .apparatus-nav-link[data-tab]');
    links.forEach(function (link) {
      const tab = link.getAttribute('data-tab');
      const pAttr = link.getAttribute('data-path');
      const p = pAttr ? ((pAttr.length > 1 && pAttr.endsWith('/')) ? pAttr.slice(0, -1) : pAttr) : '';

      let isActive = false;

      if (tab === 'resource' || p === '/resource' || p === '/billing/resource') {
        isActive = isResourceTab;
      } else if (tab === 'store' || p === '/store' || p === '/billing/store') {
        isActive = isStoreTab;
      } else if (tab === 'earn' || p === '/earn' || p === '/billing/earn' || tab === 'billing/earn') {
        isActive = isEarnTab;
      } else if (tab === 'panel-settings' || p === '/panel-settings' || tab === 'settings' || p === '/settings') {
        isActive = isPanelSettingsTab;
      } else if (tab === 'apparatus-settings' || p === '/apparatus-settings') {
        isActive = isApparatusSettingsTab;
      } else if (tab === 'dashboard' || p === '/') {
        isActive = isDashboardTab;
      } else if (tab === 'servers' || p === '/servers') {
        isActive = isServerTab;
      } else if (tab === 'vps' || p === '/vps') {
        isActive = isVpsTab;
      } else if (p === '/account') {
        // Account Credentials should ONLY be active on exact /account, NOT on /account/api, /account/ssh, etc.
        isActive = currentPath === '/account' && !window.location.hash && !isResourceTab && !isStoreTab && !isEarnTab && !isSettingsTab;
      } else if (p) {
        // Sub-routes such as /account/api, /account/ssh, /account/activity, /admin
        isActive = (currentPath === p || currentPath.startsWith(p + '/')) && !window.location.hash && !isResourceTab && !isStoreTab && !isEarnTab && !isSettingsTab;
      }

      if (isActive) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  function applyViewMode() {
    if (isAuthPage() || isUnauthorizedAdminAttempt()) return;

    // Normalize legacy hash slugs into clean, modern path slugs
    if (window.location.hash === '#resource') {
      history.replaceState(null, '', '/resource');
    } else if (window.location.hash === '#store') {
      history.replaceState(null, '', '/store');
    } else if (window.location.hash === '#earn') {
      history.replaceState(null, '', '/earn');
    } else if (window.location.hash === '#panel-settings' || window.location.hash === '#settings') {
      history.replaceState(null, '', '/panel-settings');
    } else if (window.location.hash === '#apparatus-settings') {
      history.replaceState(null, '', '/apparatus-settings');
    }

    const rawPath = window.location.pathname || '/';
    const currentPath = (rawPath.length > 1 && rawPath.endsWith('/')) ? rawPath.slice(0, -1) : rawPath;

    const isResourceTab = currentPath === '/resource' || currentPath === '/billing/resource' || window.location.hash === '#resource';
    const isStoreTab = currentPath === '/store' || currentPath === '/billing/store' || window.location.hash === '#store';
    const isEarnTab = !isResourceTab && !isStoreTab && (currentPath === '/earn' || currentPath === '/billing/earn' || window.location.hash === '#earn');
    const isApparatusSettingsTab = !isResourceTab && !isStoreTab && !isEarnTab && (currentPath === '/apparatus-settings' || window.location.hash === '#apparatus-settings');
    const isPanelSettingsTab = !isResourceTab && !isStoreTab && !isEarnTab && !isApparatusSettingsTab && (currentPath === '/panel-settings' || currentPath === '/settings' || window.location.hash === '#panel-settings' || window.location.hash === '#settings');
    const isSettingsTab = isPanelSettingsTab || isApparatusSettingsTab;
    const isVpsTab = !isResourceTab && !isStoreTab && !isEarnTab && !isSettingsTab && (currentPath === '/vps' || currentPath.startsWith('/vps/') || window.location.hash === '#vps');
    const isServerTab = !isResourceTab && !isStoreTab && !isEarnTab && !isSettingsTab && !isVpsTab && (currentPath === '/servers' || currentPath.startsWith('/servers/') || window.location.hash === '#servers');
    const isAccountTab = !isResourceTab && !isStoreTab && !isEarnTab && !isSettingsTab && !isVpsTab && !isServerTab && (currentPath === '/account' || currentPath.startsWith('/account/')) && !window.location.hash;
    const isDashboardTab = !isResourceTab && !isStoreTab && !isEarnTab && !isSettingsTab && !isVpsTab && !isServerTab && !isAccountTab && (currentPath === '/' || currentPath === '/dashboard');
    const isHomeRoute = isDashboardTab || isServerTab || isVpsTab;

    const hero = document.getElementById('apparatus-dashboard-view');
    const acctView = document.getElementById('apparatus-account-view');
    const chromeTop = document.getElementById('apparatus-chrome-topbar');
    const chromeFoot = document.getElementById('apparatus-chrome-footer');
    const resView = document.getElementById('apparatus-resource-view');
    const storeView = document.getElementById('apparatus-store-view');
    const earnView = document.getElementById('apparatus-earn-view');
    const setView = document.getElementById('apparatus-settings-view');
    const appSetView = document.getElementById('apparatus-admin-settings-view');
    if (!isAccountTab) {
      if (acctView) acctView.style.display = 'none';
      if (chromeTop) chromeTop.style.display = 'none';
      if (chromeFoot) chromeFoot.style.display = 'none';
    }

    if (isResourceTab) {
      if (hero) hero.style.display = 'none';
      if (storeView) storeView.style.display = 'none';
      if (earnView) earnView.style.display = 'none';
      if (setView) setView.style.display = 'none';
      if (appSetView) appSetView.style.display = 'none';
      if (resView) {
        const wasHidden = resView.style.display === 'none';
        resView.style.display = 'block';
        if (wasHidden && typeof gsap !== 'undefined') {
          gsap.fromTo(resView, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' });
        }
        if (typeof renderResourcePage === 'function') renderResourcePage();
      }
      document.body.classList.add('apparatus-page-resource');
      document.body.classList.remove('apparatus-page-dashboard', 'apparatus-page-servers', 'apparatus-page-vps', 'apparatus-page-store', 'apparatus-page-earn', 'apparatus-page-settings', 'apparatus-page-apparatus-settings');

      // Hide all account containers and native server messages
      document.querySelectorAll('div[class*="AccountOverviewContainer"], div[class*="AccountApiContainer"], div[class*="AccountSSHContainer"], div[class*="ActivityLogContainer"], .sc-12to0iy-1, .sc-1c4s3nm-0, .sc-yksipt-0, p[class*="DashboardContainer"], .sc-1topkxf-3, div.bg-gray-700, [class*="PageContentBlock"], [class*="NotFound"], div[class*="NotFoundContainer"]').forEach(function (el) {
        el.style.setProperty('display', 'none', 'important');
      });
    } else if (isStoreTab) {
      if (hero) hero.style.display = 'none';
      if (resView) resView.style.display = 'none';
      if (earnView) earnView.style.display = 'none';
      if (setView) setView.style.display = 'none';
      if (appSetView) appSetView.style.display = 'none';
      if (storeView) {
        const wasHidden = storeView.style.display === 'none';
        storeView.style.display = 'block';
        if (wasHidden && typeof gsap !== 'undefined') {
          gsap.fromTo(storeView, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' });
        }
      }
      document.body.classList.add('apparatus-page-store');
      document.body.classList.remove('apparatus-page-dashboard', 'apparatus-page-servers', 'apparatus-page-vps', 'apparatus-page-resource', 'apparatus-page-earn', 'apparatus-page-settings', 'apparatus-page-apparatus-settings');

      // Hide all account containers and native server messages
      document.querySelectorAll('div[class*="AccountOverviewContainer"], div[class*="AccountApiContainer"], div[class*="AccountSSHContainer"], div[class*="ActivityLogContainer"], .sc-12to0iy-1, .sc-1c4s3nm-0, .sc-yksipt-0, p[class*="DashboardContainer"], .sc-1topkxf-3, div.bg-gray-700, [class*="PageContentBlock"], [class*="NotFound"], div[class*="NotFoundContainer"]').forEach(function (el) {
        el.style.setProperty('display', 'none', 'important');
      });
    } else if (isEarnTab) {
      if (hero) hero.style.display = 'none';
      if (resView) resView.style.display = 'none';
      if (storeView) storeView.style.display = 'none';
      if (setView) setView.style.display = 'none';
      if (appSetView) appSetView.style.display = 'none';
      if (earnView) {
        const wasHidden = earnView.style.display === 'none';
        earnView.style.display = 'block';
        if (wasHidden && typeof gsap !== 'undefined') {
          gsap.fromTo(earnView, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' });
        }
        if (typeof renderEarnPage === 'function') renderEarnPage();
      }
      document.body.classList.add('apparatus-page-earn');
      document.body.classList.remove('apparatus-page-dashboard', 'apparatus-page-servers', 'apparatus-page-vps', 'apparatus-page-resource', 'apparatus-page-store', 'apparatus-page-settings', 'apparatus-page-apparatus-settings');

      // Hide all account containers and native server messages
      document.querySelectorAll('div[class*="AccountOverviewContainer"], div[class*="AccountApiContainer"], div[class*="AccountSSHContainer"], div[class*="ActivityLogContainer"], .sc-12to0iy-1, .sc-1c4s3nm-0, .sc-yksipt-0, p[class*="DashboardContainer"], .sc-1topkxf-3, div.bg-gray-700, [class*="PageContentBlock"], [class*="NotFound"], div[class*="NotFoundContainer"]').forEach(function (el) {
        el.style.setProperty('display', 'none', 'important');
      });
    } else if (isPanelSettingsTab) {
      if (hero) hero.style.display = 'none';
      if (resView) resView.style.display = 'none';
      if (storeView) storeView.style.display = 'none';
      if (earnView) earnView.style.display = 'none';
      if (appSetView) appSetView.style.display = 'none';
      if (setView) {
        const wasHidden = setView.style.display === 'none';
        setView.style.display = 'block';
        if (wasHidden && typeof gsap !== 'undefined') {
          gsap.fromTo(setView, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' });
        }
        if (typeof renderSettingsPage === 'function') renderSettingsPage();
      }
      document.body.classList.add('apparatus-page-settings');
      document.body.classList.remove('apparatus-page-dashboard', 'apparatus-page-servers', 'apparatus-page-vps', 'apparatus-page-resource', 'apparatus-page-store', 'apparatus-page-earn', 'apparatus-page-apparatus-settings');

      // Hide all account containers and native server messages
      document.querySelectorAll('div[class*="AccountOverviewContainer"], div[class*="AccountApiContainer"], div[class*="AccountSSHContainer"], div[class*="ActivityLogContainer"], .sc-12to0iy-1, .sc-1c4s3nm-0, .sc-yksipt-0, p[class*="DashboardContainer"], .sc-1topkxf-3, div.bg-gray-700, [class*="PageContentBlock"], [class*="NotFound"], div[class*="NotFoundContainer"]').forEach(function (el) {
        el.style.setProperty('display', 'none', 'important');
      });
    } else if (isApparatusSettingsTab) {
      if (hero) hero.style.display = 'none';
      if (resView) resView.style.display = 'none';
      if (storeView) storeView.style.display = 'none';
      if (earnView) earnView.style.display = 'none';
      if (setView) setView.style.display = 'none';
      if (appSetView) {
        const wasHidden = appSetView.style.display === 'none';
        appSetView.style.display = 'block';
        if (wasHidden && typeof gsap !== 'undefined') {
          gsap.fromTo(appSetView, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' });
        }
      }
      document.body.classList.add('apparatus-page-apparatus-settings');
      document.body.classList.remove('apparatus-page-dashboard', 'apparatus-page-servers', 'apparatus-page-vps', 'apparatus-page-resource', 'apparatus-page-store', 'apparatus-page-earn', 'apparatus-page-settings');

      // Hide all account containers and native server messages
      document.querySelectorAll('div[class*="AccountOverviewContainer"], div[class*="AccountApiContainer"], div[class*="AccountSSHContainer"], div[class*="ActivityLogContainer"], .sc-12to0iy-1, .sc-1c4s3nm-0, .sc-yksipt-0, p[class*="DashboardContainer"], .sc-1topkxf-3, div.bg-gray-700, [class*="PageContentBlock"], [class*="NotFound"], div[class*="NotFoundContainer"]').forEach(function (el) {
        el.style.setProperty('display', 'none', 'important');
      });
    } else if (isHomeRoute) {
      if (resView) resView.style.display = 'none';
      if (storeView) storeView.style.display = 'none';
      if (earnView) earnView.style.display = 'none';
      if (setView) setView.style.display = 'none';
      if (appSetView) appSetView.style.display = 'none';
      if (hero) hero.style.display = 'block';
      document.body.classList.remove('apparatus-page-resource', 'apparatus-page-store', 'apparatus-page-earn', 'apparatus-page-settings', 'apparatus-page-apparatus-settings');

      const sPane = document.getElementById('apparatus-pane-servers');
      const vPane = document.getElementById('apparatus-pane-vps');
      const sBtn = document.getElementById('apparatus-tab-btn-servers');
      const vBtn = document.getElementById('apparatus-tab-btn-vps');
      const deployBtn = document.getElementById('apparatus-hub-deploy-btn');

      if (isServerTab) {
        document.body.classList.add('apparatus-page-servers');
        document.body.classList.remove('apparatus-page-dashboard', 'apparatus-page-vps');
        if (sPane) sPane.style.display = 'block';
        if (vPane) vPane.style.display = 'none';
        if (sBtn) sBtn.classList.add('active');
        if (vBtn) vBtn.classList.remove('active');
        if (deployBtn) {
          deployBtn.innerHTML = '<i class="ri-add-line"></i> Deploy Server';
        }
      } else if (isVpsTab) {
        document.body.classList.add('apparatus-page-vps');
        document.body.classList.remove('apparatus-page-dashboard', 'apparatus-page-servers');
        if (sPane) sPane.style.display = 'none';
        if (vPane) vPane.style.display = 'block';
        if (sBtn) sBtn.classList.remove('active');
        if (vBtn) vBtn.classList.add('active');
        if (deployBtn) {
          deployBtn.innerHTML = '<i class="ri-add-line"></i> Deploy Cloud VPS';
        }
        loadClientVpsFleet();
      } else {
        document.body.classList.add('apparatus-page-dashboard');
        document.body.classList.remove('apparatus-page-servers', 'apparatus-page-vps');
      }

      // Hide all account containers and native server messages if user transitioned to home
      document.querySelectorAll('div[class*="AccountOverviewContainer"], div[class*="AccountApiContainer"], div[class*="AccountSSHContainer"], div[class*="ActivityLogContainer"], div[class*="DashboardContainer"], p[class*="DashboardContainer"], .sc-12to0iy-1, .sc-1c4s3nm-0, .sc-yksipt-0, .sc-1topkxf-3').forEach(function (el) {
        el.style.setProperty('display', 'none', 'important');
      });
    } else if (isAccountTab) {
      if (resView) resView.style.display = 'none';
      if (storeView) storeView.style.display = 'none';
      if (earnView) earnView.style.display = 'none';
      if (setView) setView.style.display = 'none';
      if (appSetView) appSetView.style.display = 'none';
      if (hero) hero.style.display = 'none';
      document.body.classList.remove('apparatus-page-resource', 'apparatus-page-store', 'apparatus-page-earn', 'apparatus-page-settings', 'apparatus-page-apparatus-settings', 'apparatus-page-dashboard', 'apparatus-page-servers', 'apparatus-page-vps', 'apparatus-view-dashboard', 'apparatus-view-servers', 'apparatus-view-vps');
      document.body.classList.add('apparatus-page-account');

      const hasNativeReactAccount = !!document.querySelector('#app div[class*="AccountOverviewContainer"], #app div[class*="AccountApiContainer"], #app div[class*="AccountSSHContainer"], #app div[class*="ActivityLogContainer"]');
      if (hasNativeReactAccount) {
        document.querySelectorAll('div[class*="AccountOverviewContainer"], div[class*="AccountApiContainer"], div[class*="AccountSSHContainer"], div[class*="ActivityLogContainer"], .sc-12to0iy-1, .sc-1c4s3nm-0, .sc-yksipt-0, div.bg-gray-700, [class*="PageContentBlock"]').forEach(function (el) {
          el.style.removeProperty('display');
          el.style.removeProperty('visibility');
          el.style.removeProperty('height');
        });
        if (acctView) acctView.style.display = 'none';
        ensureGlobalChromeForReact();
      } else {
        if (chromeTop) chromeTop.style.display = 'none';
        if (chromeFoot) chromeFoot.style.display = 'none';
        if (acctView) {
          acctView.style.display = 'block';
          renderAccountSection(currentPath);
        }
      }
    } else {
      if (resView) resView.style.display = 'none';
      if (storeView) storeView.style.display = 'none';
      if (setView) setView.style.display = 'none';
      if (appSetView) appSetView.style.display = 'none';
      if (hero) hero.style.display = 'none';
      if (acctView) acctView.style.display = 'none';
      document.body.classList.remove('apparatus-page-resource', 'apparatus-page-store', 'apparatus-page-settings', 'apparatus-page-apparatus-settings', 'apparatus-page-dashboard', 'apparatus-page-servers', 'apparatus-page-vps', 'apparatus-page-account', 'apparatus-view-dashboard', 'apparatus-view-servers', 'apparatus-view-vps');

      // Restore display for native React containers on non-home routes
      document.querySelectorAll('div[class*="AccountOverviewContainer"], div[class*="AccountApiContainer"], div[class*="AccountSSHContainer"], div[class*="ActivityLogContainer"], .sc-12to0iy-1, .sc-1c4s3nm-0, .sc-yksipt-0, div.bg-gray-700, [class*="PageContentBlock"]').forEach(function (el) {
        el.style.removeProperty('display');
        el.style.removeProperty('visibility');
        el.style.removeProperty('height');
      });
    }

    try {
      updateSidebarMode();
    } catch (e) {
      console.warn('[Apparatus] updateSidebarMode error:', e);
    }
    try {
      cleanPterodactylElements();
    } catch (e) {
      console.warn('[Apparatus] cleanPterodactylElements error:', e);
    }
  }

  function cleanPterodactylElements() {
    if (isAuthPage() || isUnauthorizedAdminAttempt()) return;

    // 0. Completely remove native progress bar / cyan glowing line
    const progressSelectors = [
      'div[class*="ProgressBar"]',
      'div[class*="ProgressBar__BarFill"]',
      'div[class*="ProgressBar___StyledDiv"]',
      '.sc-14ayc3f-0',
      '.sc-14ayc3f-1',
      '[class*="sc-14ayc3f"]',
      'div[style*="hsl(178"]',
      'div[style*="211, 238"]',
      'div[style*="height: 2px"]',
      'div[style*="height:2px"]'
    ];
    document.querySelectorAll(progressSelectors.join(',')).forEach(function (el) {
      el.style.setProperty('display', 'none', 'important');
      el.style.setProperty('visibility', 'hidden', 'important');
      el.style.setProperty('height', '0', 'important');
      el.style.setProperty('min-height', '0', 'important');
      el.style.setProperty('max-height', '0', 'important');
      el.style.setProperty('box-shadow', 'none', 'important');
      el.style.setProperty('opacity', '0', 'important');
      el.style.setProperty('position', 'absolute', 'important');
      el.style.setProperty('top', '-99999px', 'important');
      el.style.setProperty('pointer-events', 'none', 'important');
    });

    // 1. Hide native top navigation bar & SubNavigation completely
    const navSelectors = [
      'nav',
      'header',
      '[role="navigation"]',
      '[class*="NavigationBar"]',
      'div[class*="NavigationBar___StyledDiv"]',
      '#SubNavigation',
      '[id="SubNavigation"]',
      'div#SubNavigation',
      'div[id*="SubNavigation"]',
      'nav#SubNavigation',
      'div[class*="SubNavigation"]',
      'nav[class*="SubNavigation"]',
      '[class*="SubNavigation"]'
    ];
    document.querySelectorAll(navSelectors.join(',')).forEach(function (el) {
      el.style.setProperty('display', 'none', 'important');
      el.style.setProperty('visibility', 'hidden', 'important');
      el.style.setProperty('height', '0', 'important');
      el.style.setProperty('min-height', '0', 'important');
      el.style.setProperty('max-height', '0', 'important');
      el.style.setProperty('margin', '0', 'important');
      el.style.setProperty('padding', '0', 'important');
      el.style.setProperty('width', '0', 'important');
      el.style.setProperty('opacity', '0', 'important');
      el.style.setProperty('overflow', 'hidden', 'important');
      el.style.setProperty('pointer-events', 'none', 'important');
    });

    // 2. Hide top bar inside #app if rendered without standard nav tag
    const app = document.getElementById('app');
    if (app) {
      const topDivs = app.querySelectorAll('& > div > div, & > div > header, & > div > nav');
      topDivs.forEach(function (el) {
        if (
          el.classList.contains('apparatus-sidebar') ||
          el.id === 'apparatus-dashboard-view' ||
          el.matches('[class*="DashboardContainer"], main') ||
          el.closest('[class*="DashboardContainer"]')
        ) {
          return;
        }
        if (
          el.querySelector('a[href="/admin"]') ||
          el.querySelector('button[aria-label="Search"]') ||
          el.matches('[class*="NavigationBar"]') ||
          el.querySelector('[class*="NavigationBar"]') ||
          el.matches('[class*="SubNavigation"]') ||
          el.querySelector('[class*="SubNavigation"]') ||
          el.id === 'SubNavigation' ||
          el.querySelector('#SubNavigation')
        ) {
          el.style.setProperty('display', 'none', 'important');
          el.style.setProperty('visibility', 'hidden', 'important');
          el.style.setProperty('height', '0', 'important');
          el.style.setProperty('margin', '0', 'important');
          el.style.setProperty('padding', '0', 'important');
          el.style.setProperty('border', 'none', 'important');
          el.style.setProperty('width', '0', 'important');
          el.style.setProperty('opacity', '0', 'important');
          el.style.setProperty('overflow', 'hidden', 'important');
          el.style.setProperty('pointer-events', 'none', 'important');
        }
      });
    }

    // 3. Remove Pterodactyl and Blueprint footers & copyright completely
    document.querySelectorAll('a[href*="pterodactyl.io"], a[href*="blueprint.zip"]').forEach(function (a) {
      const container = a.closest('p, footer, div[class*="ContentContainer"], div');
      if (container && !container.classList.contains('apparatus-sidebar') && !container.closest('.apparatus-sidebar')) {
        container.style.setProperty('display', 'none', 'important');
        try { container.remove(); } catch (e) { }
      } else {
        try { a.remove(); } catch (e) { }
      }
    });

    document.querySelectorAll('footer, [class*="Blueprint"], [class*="Footer"], p, div[class*="ContentContainer"]').forEach(function (el) {
      if (el.classList.contains('apparatus-sidebar') || el.closest('.apparatus-sidebar')) return;
      const text = (el.textContent || '').trim();
      if (
        (text.includes('Blueprint') && text.includes('©')) ||
        (text.includes('Pterodactyl') && text.includes('©')) ||
        text.includes('Pterodactyl®') ||
        text.includes('2015 - 2026') ||
        text.includes('2023 - 2026') ||
        text.includes('blueprint.zip')
      ) {
        el.style.setProperty('display', 'none', 'important');
        el.style.setProperty('visibility', 'hidden', 'important');
        el.style.setProperty('height', '0', 'important');
        try { el.remove(); } catch (e) { }
      }
    });

    // 4. Proper Transparency & Styling for ContentBox cards (.sc-mjlt6f-2) across /account, /account/api, /account/ssh
    const isAccountRoute = (window.location.pathname || '').startsWith('/account');
    if (isAccountRoute) {
      const contentCards = document.querySelectorAll('.sc-mjlt6f-2, [class*="sc-mjlt6f-2"], div[class*="ContentBox___StyledDiv"]');
      const defaultOp = (parseInt(localStorage.getItem('apparatus_card_opacity') || '50', 10) / 100).toFixed(2);
      contentCards.forEach(function (card) {
        card.style.setProperty('background', 'radial-gradient(ellipse at 88% 25%, rgba(236, 72, 153, 0.12), transparent 55%), rgba(18, 12, 28, ' + defaultOp + ')', 'important');
        card.style.setProperty('backdrop-filter', 'blur(24px) saturate(180%)', 'important');
        card.style.setProperty('-webkit-backdrop-filter', 'blur(20px) saturate(180%)', 'important');
        card.style.setProperty('border', '1px solid rgba(255, 255, 255, 0.18)', 'important');
        card.style.setProperty('border-radius', '16px', 'important');
        card.style.setProperty('box-shadow', '0 16px 40px 0 rgba(0, 0, 0, 0.22), inset 0 1px 0 0 rgba(255, 255, 255, 0.2)', 'important');
        if (card.parentElement && !card.parentElement.style.height) {
          card.parentElement.style.display = 'flex';
          card.parentElement.style.flexDirection = 'column';
          card.style.flex = '1 1 auto';
        }
      });
    }

    // Strip borders, backgrounds and shadows from any transition/fade wrappers inside cards ONLY
    document.querySelectorAll('.sc-mjlt6f-2 [class*="Fade"], .sc-mjlt6f-2 [class*="sc-1p0gm8n"], .sc-mjlt6f-2 div[class*="Fade__Container"]').forEach(function (fade) {
      fade.style.setProperty('border', 'none', 'important');
      fade.style.setProperty('background', 'transparent', 'important');
      fade.style.setProperty('box-shadow', 'none', 'important');
      if (!fade.textContent || !fade.textContent.trim()) {
        fade.style.setProperty('display', 'none', 'important');
        fade.style.setProperty('height', '0', 'important');
        fade.style.setProperty('min-height', '0', 'important');
        fade.style.setProperty('margin', '0', 'important');
        fade.style.setProperty('padding', '0', 'important');
      }
    });

    // 4c. Ultra-transparent styling & glowing glass icon badges for Server Console stats
    const isServerRoute = (window.location.pathname || '').startsWith('/server/');
    if (isServerRoute) {
      document.body.classList.add('apparatus-page-server');
      const statBlocks = document.querySelectorAll('div.bg-gray-700, div.bg-neutral-700, div[class*="StatBlock"], div[class*="ChartBlock"]');
      statBlocks.forEach(function (stat) {
        stat.style.setProperty('background', 'rgba(255, 255, 255, 0.04)', 'important');
        stat.style.setProperty('backdrop-filter', 'blur(14px) saturate(180%)', 'important');
        stat.style.setProperty('-webkit-backdrop-filter', 'blur(14px) saturate(180%)', 'important');
        stat.style.setProperty('border', '1px solid rgba(255, 255, 255, 0.1)', 'important');
        stat.style.setProperty('border-radius', '14px', 'important');
        stat.style.setProperty('box-shadow', '0 4px 20px rgba(0, 0, 0, 0.22)', 'important');

        const titleEl = stat.querySelector('p');
        const titleText = (titleEl ? titleEl.textContent : '').toUpperCase();
        const iconWrapper = stat.querySelector('div:first-child');
        if (iconWrapper && iconWrapper !== stat && (iconWrapper.classList.contains('w-12') || iconWrapper.classList.contains('rounded') || iconWrapper.querySelector('svg'))) {
          iconWrapper.setAttribute('data-apparatus-tinted', 'true');
          iconWrapper.style.setProperty('border-radius', '12px', 'important');
          iconWrapper.style.setProperty('backdrop-filter', 'blur(8px)', 'important');
          iconWrapper.style.setProperty('-webkit-backdrop-filter', 'blur(8px)', 'important');

          const svg = iconWrapper.querySelector('svg');
          if (titleText.includes('ADDRESS')) {
            iconWrapper.style.setProperty('background', 'rgba(56, 189, 248, 0.15)', 'important');
            iconWrapper.style.setProperty('border', '1px solid rgba(56, 189, 248, 0.35)', 'important');
            if (svg) {
              svg.style.setProperty('color', '#38bdf8', 'important');
              svg.style.setProperty('filter', 'drop-shadow(0 0 6px rgba(56, 189, 248, 0.5))', 'important');
            }
          } else if (titleText.includes('UPTIME')) {
            iconWrapper.style.setProperty('background', 'rgba(245, 158, 11, 0.15)', 'important');
            iconWrapper.style.setProperty('border', '1px solid rgba(245, 158, 11, 0.35)', 'important');
            if (svg) {
              svg.style.setProperty('color', '#fbbf24', 'important');
              svg.style.setProperty('filter', 'drop-shadow(0 0 6px rgba(245, 158, 11, 0.5))', 'important');
            }
          } else if (titleText.includes('CPU')) {
            iconWrapper.style.setProperty('background', 'rgba(244, 63, 94, 0.15)', 'important');
            iconWrapper.style.setProperty('border', '1px solid rgba(244, 63, 94, 0.35)', 'important');
            if (svg) {
              svg.style.setProperty('color', '#f43f5e', 'important');
              svg.style.setProperty('filter', 'drop-shadow(0 0 6px rgba(244, 63, 94, 0.5))', 'important');
            }
          } else if (titleText.includes('MEMORY') || titleText.includes('RAM')) {
            iconWrapper.style.setProperty('background', 'rgba(236, 72, 153, 0.15)', 'important');
            iconWrapper.style.setProperty('border', '1px solid rgba(236, 72, 153, 0.35)', 'important');
            if (svg) {
              svg.style.setProperty('color', '#ec4899', 'important');
              svg.style.setProperty('filter', 'drop-shadow(0 0 6px rgba(236, 72, 153, 0.5))', 'important');
            }
          } else if (titleText.includes('DISK')) {
            iconWrapper.style.setProperty('background', 'rgba(16, 185, 129, 0.15)', 'important');
            iconWrapper.style.setProperty('border', '1px solid rgba(16, 185, 129, 0.35)', 'important');
            if (svg) {
              svg.style.setProperty('color', '#10b981', 'important');
              svg.style.setProperty('filter', 'drop-shadow(0 0 6px rgba(16, 185, 129, 0.5))', 'important');
            }
          } else if (titleText.includes('INBOUND')) {
            iconWrapper.style.setProperty('background', 'rgba(99, 102, 241, 0.15)', 'important');
            iconWrapper.style.setProperty('border', '1px solid rgba(99, 102, 241, 0.35)', 'important');
            if (svg) {
              svg.style.setProperty('color', '#818cf8', 'important');
              svg.style.setProperty('filter', 'drop-shadow(0 0 6px rgba(99, 102, 241, 0.5))', 'important');
            }
          } else if (titleText.includes('OUTBOUND')) {
            iconWrapper.style.setProperty('background', 'rgba(168, 85, 247, 0.15)', 'important');
            iconWrapper.style.setProperty('border', '1px solid rgba(168, 85, 247, 0.35)', 'important');
            if (svg) {
              svg.style.setProperty('color', '#c084fc', 'important');
              svg.style.setProperty('filter', 'drop-shadow(0 0 6px rgba(168, 85, 247, 0.5))', 'important');
            }
          }
        }
      });

      // Ensure 3-column side-by-side grid layout for CPU, Memory, Network graphs
      const chartParents = document.querySelectorAll('div[class*="ServerConsoleContainer"] div:has(> div[class*="ChartBlock"]), div[class*="ServerConsoleContainer"] div.md\\:grid-cols-3, div[class*="ServerConsoleContainer"] div[class*="md:grid-cols-3"], div[class*="ServerViewContainer"] div:has(> div[class*="ChartBlock"])');
      chartParents.forEach(function (parent) {
        if (window.innerWidth > 900) {
          parent.style.setProperty('display', 'grid', 'important');
          parent.style.setProperty('grid-template-columns', 'repeat(3, minmax(0, 1fr))', 'important');
          parent.style.setProperty('gap', '1rem', 'important');
          parent.style.setProperty('width', '100%', 'important');
          parent.style.removeProperty('flex-direction');
        }
      });
    }

    // 4b. Hide native Pterodactyl empty server messages and dashboard leaks on Dashboard and custom tabs
    const rawP = window.location.pathname || '/';
    const curP = (rawP.length > 1 && rawP.endsWith('/')) ? rawP.slice(0, -1) : rawP;
    const isSrv = curP === '/servers' || curP.startsWith('/servers/') || window.location.hash === '#servers';
    const isVps = curP === '/vps' || curP.startsWith('/vps/') || window.location.hash === '#vps';
    const isRes = curP === '/resource' || curP === '/billing/resource' || window.location.hash === '#resource';
    const isPanelSet = curP === '/panel-settings' || curP === '/settings' || window.location.hash === '#panel-settings';
    const isAppSet = curP === '/apparatus-settings' || window.location.hash === '#apparatus-settings';
    const isDash = (curP === '/' || curP === '/dashboard') && !isSrv && !isVps && !isRes && !isPanelSet && !isAppSet;
    if (isDash || isSrv || isVps || isRes || isPanelSet || isAppSet) {
      document.querySelectorAll('p[class*="DashboardContainer"], .sc-1topkxf-3, div[class*="AccountOverviewContainer"], div[class*="AccountApiContainer"], div[class*="AccountSSHContainer"], div[class*="ActivityLogContainer"], .sc-12to0iy-1, .sc-1c4s3nm-0, .sc-yksipt-0, div.bg-gray-700, [class*="PageContentBlock"], [class*="NotFound"], div[class*="NotFoundContainer"]').forEach(function (el) {
        el.style.setProperty('display', 'none', 'important');
        el.style.setProperty('visibility', 'hidden', 'important');
        el.style.setProperty('height', '0', 'important');
      });
      document.querySelectorAll('p').forEach(function (p) {
        if (p.textContent && p.textContent.includes('There are no servers associated with your account')) {
          p.style.setProperty('display', 'none', 'important');
          p.style.setProperty('visibility', 'hidden', 'important');
          p.style.setProperty('height', '0', 'important');
        }
      });
    }

    // 5. Ensure inputs and textareas on account pages are properly translucent
    document.querySelectorAll('.sc-19rce1w-0, .sc-19rce1w-1, .sc-lcvdq4-0, .sc-plts88-0').forEach(function (inp) {
      inp.style.setProperty('background', 'rgba(255, 255, 255, 0.06)', 'important');
      inp.style.setProperty('border', '1px solid rgba(255, 255, 255, 0.14)', 'important');
      inp.style.setProperty('backdrop-filter', 'blur(8px)', 'important');
      inp.style.setProperty('-webkit-backdrop-filter', 'blur(8px)', 'important');
      inp.style.setProperty('border', '1px solid rgba(255, 255, 255, 0.16)', 'important');
      inp.style.setProperty('border-radius', '10px', 'important');
      inp.style.setProperty('color', '#ffffff', 'important');
    });

    // Ensure all inputs with an icon have generous left padding so text never overlaps icon anywhere on the site
    document.querySelectorAll('.apparatus-prof-input-wrap input, .apparatus-prof-input-wrap select, input.with-icon, select.with-icon, input[class*="with-icon"], select[class*="with-icon"]').forEach(function (inp) {
      inp.style.setProperty('padding-left', '3rem', 'important');
    });

    // 6. Keep account card submit buttons matte emerald without pink/neon glows
    document.querySelectorAll('.sc-mjlt6f-2 button:not([class*="secondary"]):not([class*="danger"]):not([class*="ghost"])').forEach(function (btn) {
      if (btn.closest('#apparatus-account-view')) return;
      btn.style.setProperty('background', '#22c55e', 'important');
      btn.style.setProperty('border', 'none', 'important');
      btn.style.setProperty('color', '#052e16', 'important');
      btn.style.setProperty('font-weight', '700', 'important');
      btn.style.setProperty('border-radius', '10px', 'important');
      btn.style.setProperty('box-shadow', 'none', 'important');
    });

    // 7b. Remove legacy profile studio when custom Account view is mounted; only normalize native React if present
    if (window.location.pathname === '/account' || window.location.pathname === '/account/') {
      document.body.classList.add('apparatus-page-account');
      const existingProf = document.getElementById('apparatus-user-profile-section');
      if (existingProf) existingProf.remove();
      mountAccountVerificationBanner();
    } else {
      document.body.classList.remove('apparatus-page-account');
      const existingProf = document.getElementById('apparatus-user-profile-section');
      if (existingProf) existingProf.remove();
      if (window.location.pathname === '/' || window.location.pathname === '') {
        mountAccountVerificationBanner();
      }
    }

    // 7. Ensure "Recent Activity" title and card on /account/activity have proper spacing and alignment
    const rawPathname = window.location.pathname || '';
    if (rawPathname.startsWith('/account/activity')) {
      document.body.classList.add('apparatus-page-activity');
      const actContainer = document.querySelector('div[class*="ActivityLogContainer"]');
      const actCard = document.querySelector('.bg-gray-700') || (actContainer ? actContainer.firstElementChild : null);
      const pageBlock = document.querySelector('div[class*="PageContentBlock"]') || (actCard ? actCard.closest('div[class*="PageContentBlock"]') : null);

      if (pageBlock) {
        pageBlock.style.setProperty('width', '90%', 'important');
        pageBlock.style.setProperty('max-width', '1380px', 'important');
        pageBlock.style.setProperty('margin-left', 'auto', 'important');
        pageBlock.style.setProperty('margin-right', 'auto', 'important');
        pageBlock.style.setProperty('margin-top', '2rem', 'important');
        pageBlock.style.setProperty('padding', '0', 'important');
        pageBlock.style.setProperty('box-sizing', 'border-box', 'important');
      }

      let header = document.getElementById('apparatus-activity-header');
      if (!header && (actCard || actContainer || pageBlock)) {
        header = document.createElement('h2');
        header.id = 'apparatus-activity-header';
        header.className = 'sc-mjlt6f-0 apparatus-activity-title';
        header.textContent = 'Recent Activity';
        header.style.setProperty('margin-top', '0', 'important');
        header.style.setProperty('margin-bottom', '1.25rem', 'important');
        header.style.setProperty('margin-left', '0', 'important');
        header.style.setProperty('padding-left', '0.25rem', 'important');
        header.style.setProperty('width', '100%', 'important');
        header.style.setProperty('text-align', 'left', 'important');

        const targetParent = (actCard && actCard.parentElement) || actContainer || (pageBlock ? (pageBlock.firstElementChild || pageBlock) : null);
        if (targetParent) {
          targetParent.style.setProperty('display', 'flex', 'important');
          targetParent.style.setProperty('flex-direction', 'column', 'important');
          targetParent.style.setProperty('align-items', 'flex-start', 'important');
          targetParent.style.setProperty('text-align', 'left', 'important');
          targetParent.style.setProperty('width', '100%', 'important');
          targetParent.style.setProperty('max-width', '100%', 'important');
          targetParent.style.setProperty('margin', '0 auto', 'important');
          if (actCard && actCard.parentElement === targetParent) {
            targetParent.insertBefore(header, actCard);
          } else {
            targetParent.prepend(header);
          }
        }
      } else if (header) {
        header.className = 'sc-mjlt6f-0 apparatus-activity-title';
        header.textContent = 'Recent Activity';
        header.style.setProperty('margin-top', '0', 'important');
        header.style.setProperty('margin-bottom', '1.25rem', 'important');
        header.style.setProperty('margin-left', '0', 'important');
        header.style.setProperty('padding-left', '0.25rem', 'important');
        header.style.setProperty('width', '100%', 'important');
        header.style.setProperty('text-align', 'left', 'important');
      }

      if (actCard) {
        actCard.style.setProperty('width', '100%', 'important');
        actCard.style.setProperty('max-width', '100%', 'important');
        actCard.style.setProperty('margin-left', '0', 'important');
        actCard.style.setProperty('margin-right', '0', 'important');
        actCard.style.setProperty('box-sizing', 'border-box', 'important');
      }
      if (actContainer) {
        actContainer.style.setProperty('width', '90%', 'important');
        actContainer.style.setProperty('max-width', '1380px', 'important');
        actContainer.style.setProperty('margin-left', 'auto', 'important');
        actContainer.style.setProperty('margin-right', 'auto', 'important');
        actContainer.style.setProperty('margin-top', '2rem', 'important');
        actContainer.style.setProperty('padding', '0', 'important');
        actContainer.style.setProperty('display', 'flex', 'important');
        actContainer.style.setProperty('flex-direction', 'column', 'important');
        actContainer.style.setProperty('align-items', 'flex-start', 'important');
      }

      // 8. Enhance Activity Log IP addresses with Flag, Blur, and Clickable Location Lookup
      enhanceActivityLogIps();
      enhanceActivityLogBadges();
    } else {
      document.body.classList.remove('apparatus-page-activity');
      const existingHeader = document.getElementById('apparatus-activity-header');
      if (existingHeader) existingHeader.remove();
    }
  }

  // Activity Log IP Country & Flag enhancement
  const ipCountryCache = new Map();

  function isPrivateIp(ip) {
    if (!ip) return true;
    ip = ip.trim();
    return ip === '127.0.0.1' || ip === 'localhost' || ip === '::1' ||
      /^10\./.test(ip) ||
      /^192\.168\./.test(ip) ||
      /^172\.(1[6-9]|2[0-9]|3[0-1])\./.test(ip) ||
      /^fc00:/.test(ip) ||
      /^fe80:/.test(ip);
  }

  async function resolveIpCountry(ip, imgEl) {
    if (!ip || isPrivateIp(ip)) return;
    if (ipCountryCache.has(ip)) {
      const code = ipCountryCache.get(ip);
      if (code && imgEl) {
        imgEl.src = 'https://flagcdn.com/20x15/' + code + '.png';
        imgEl.style.display = 'inline-block';
        imgEl.title = code.toUpperCase();
      }
      return;
    }
    try {
      const cached = localStorage.getItem('apparatus_geo_' + ip);
      if (cached) {
        ipCountryCache.set(ip, cached);
        if (imgEl) {
          imgEl.src = 'https://flagcdn.com/20x15/' + cached + '.png';
          imgEl.style.display = 'inline-block';
          imgEl.title = cached.toUpperCase();
        }
        return;
      }
    } catch (e) { }

    try {
      const res = await fetch('https://api.country.is/' + ip);
      if (res.ok) {
        const data = await res.json();
        if (data && data.country) {
          const code = data.country.toLowerCase();
          ipCountryCache.set(ip, code);
          try { localStorage.setItem('apparatus_geo_' + ip, code); } catch (e) { }
          if (imgEl) {
            imgEl.src = 'https://flagcdn.com/20x15/' + code + '.png';
            imgEl.style.display = 'inline-block';
            imgEl.title = code.toUpperCase();
          }
        }
      }
    } catch (e) { }
  }

  // Activity Log IP Blur & Flag enhancement (Clean inline layout, no box badge, no globe icon)
  function enhanceActivityLogIps() {
    const card = document.querySelector('.bg-gray-700');
    if (!card) return;
    const rows = card.children;
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      if (row.dataset.apparatusIpEnhanced) continue;
      const spans = row.querySelectorAll('span');
      for (let j = 0; j < spans.length; j++) {
        const s = spans[j];
        const text = s.textContent.trim();
        const match = text.match(/(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})/);
        if (match && s.childNodes.length > 0) {
          const ip = match[1];
          row.dataset.apparatusIpEnhanced = 'true';

          const lookupUrl = 'https://www.iplocation.net/ip-lookup?query=' + encodeURIComponent(ip);

          const container = document.createElement('a');
          container.href = lookupUrl;
          container.target = '_blank';
          container.rel = 'noopener noreferrer';
          container.className = 'apparatus-ip-container apparatus-ip-link';
          container.title = 'Click to check IP location (' + ip + ')';

          const isLocal = isPrivateIp(ip);
          if (isLocal) {
            const localIcon = document.createElement('i');
            localIcon.className = 'ri-shield-keyhole-line apparatus-ip-local-icon';
            localIcon.title = 'Localhost / Private Network';
            container.appendChild(localIcon);
          } else {
            const flagImg = document.createElement('img');
            flagImg.className = 'apparatus-ip-flag';
            flagImg.alt = 'Country flag';
            flagImg.style.display = 'none';

            flagImg.onload = function () {
              flagImg.style.display = 'inline-block';
            };
            flagImg.onerror = function () {
              flagImg.style.display = 'none';
            };

            container.appendChild(flagImg);
            resolveIpCountry(ip, flagImg);
          }

          const ipSpan = document.createElement('span');
          ipSpan.className = 'apparatus-ip-blurred';
          ipSpan.textContent = ip;
          container.appendChild(ipSpan);

          // Click reveal support
          container.addEventListener('click', function () {
            ipSpan.classList.add('revealed');
          });

          s.innerHTML = '';
          s.appendChild(container);

          const divider = document.createElement('span');
          divider.className = 'apparatus-ip-divider';
          divider.innerHTML = '&bull;';
          s.appendChild(divider);
          break;
        }
      }
    }
  }

  // Activity Log Event Status Circle enhancement (Green circular tick for success, red circular cross for error, etc.)
  function enhanceActivityLogBadges() {
    const actContainer = document.querySelector('div[class*="ActivityLogContainer"]') || document.querySelector('.bg-gray-700');
    if (!actContainer) return;

    const links = actContainer.querySelectorAll('a:not([class*="apparatus-ip"])');
    for (let i = 0; i < links.length; i++) {
      const a = links[i];
      if (a.dataset.apparatusEventEnhanced) continue;

      const raw = (a.textContent || '').trim();
      if (!raw) continue;

      a.dataset.apparatusEventEnhanced = 'true';

      // Clean dash text node right before the badge if present ("mudit — " -> "mudit ")
      if (a.previousSibling && a.previousSibling.nodeType === Node.TEXT_NODE) {
        a.previousSibling.textContent = a.previousSibling.textContent.replace(/\s*[—–-]\s*/g, ' ');
      }

      let icon = 'ri-check-line';
      let title = 'Successful (' + raw + ')';
      let typeClass = 'apparatus-event-circle-success';

      const lower = raw.toLowerCase();
      if (lower.includes('fail') || lower.includes('error') || lower.includes('denied') || lower.includes('delete')) {
        // Red circular cross
        icon = 'ri-close-line';
        title = lower.includes('delete') ? 'Deleted (' + raw + ')' : 'Failed / Error (' + raw + ')';
        typeClass = 'apparatus-event-circle-error';
      } else if (lower.includes('warn') || lower.includes('checkpoint') || lower.includes('password') || lower.includes('recovery')) {
        // Amber circular alert
        icon = 'ri-alert-line';
        title = 'Security Alert (' + raw + ')';
        typeClass = 'apparatus-event-circle-warn';
      } else if (lower.startsWith('server:power') || lower.startsWith('server:console')) {
        // Cyan circular info/power
        icon = lower.includes('stop') ? 'ri-stop-line' : 'ri-play-line';
        title = 'Server Action (' + raw + ')';
        typeClass = 'apparatus-event-circle-info';
      } else {
        // Green circular tick (auth:success, login, verified, created, etc.)
        icon = 'ri-check-line';
        title = 'Success (' + raw + ')';
        typeClass = 'apparatus-event-circle-success';
      }

      a.className = 'apparatus-event-badge ' + typeClass;
      a.title = title;
      a.innerHTML = '<i class="' + icon + '"></i>';
    }
  }

  // Event formatters for Recent Activity
  function formatEventName(event) {
    if (!event) return 'Account Event';
    const map = {
      'auth:success': 'Account Logged In',
      'auth:login': 'Account Logged In',
      'auth:checkpoint': '2FA Verification Passed',
      'auth:password': 'Password Changed',
      'auth:recovery': 'Recovery Code Used',
      'server:console.command': 'Console Command Sent',
      'server:power.start': 'Server Started',
      'server:power.stop': 'Server Stopped',
      'server:power.restart': 'Server Restarted',
      'server:file.upload': 'File Uploaded',
      'server:file.delete': 'File Deleted',
      'server:backup.create': 'Backup Created',
      'server:backup.delete': 'Backup Deleted',
      'account:api-key.create': 'API Key Created',
      'account:api-key.delete': 'API Key Revoked',
      'account:ssh-key.create': 'SSH Key Added',
      'account:ssh-key.delete': 'SSH Key Removed'
    };
    if (map[event]) return map[event];
    return event.replace(/[:._]/g, ' ').replace(/\b\w/g, function (l) { return l.toUpperCase(); });
  }

  function getEventIcon(event) {
    if (!event) return 'ri-pulse-line';
    if (event.includes('login') || event.includes('auth')) return 'ri-login-box-line';
    if (event.includes('command')) return 'ri-terminal-box-line';
    if (event.includes('power')) return 'ri-shut-down-line';
    if (event.includes('file')) return 'ri-folder-line';
    if (event.includes('backup')) return 'ri-archive-line';
    if (event.includes('key')) return 'ri-key-2-line';
    return 'ri-pulse-line';
  }

  function timeAgo(dateString) {
    if (!dateString) return 'Just now';
    const now = new Date();
    const past = new Date(dateString);
    const diffSec = Math.floor((now - past) / 1000);
    if (diffSec < 60) return 'Just now';
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return diffMin + 'm ago';
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return diffHr + 'h ago';
    const diffDay = Math.floor(diffHr / 24);
    if (diffDay < 30) return diffDay + 'd ago';
    return past.toLocaleDateString();
  }

  function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  }

  function formatBytesToGB(mb) {
    if (!mb || mb <= 0) return '0.0 GB';
    return (mb / 1024).toFixed(1) + ' GB';
  }

  // Lenis Smooth Scroll Instance (Crisp, responsive, 60/120fps synchronized)
  let lenisInstance = null;

  function initSmoothScroll() {
    if (lenisInstance) return; // STRICT SINGLETON: Never duplicate instance or RAF loop
    const LenisClass = window.Lenis || globalThis.Lenis;
    if (typeof LenisClass === 'undefined') return;

    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    try {
      lenisInstance = new LenisClass({
        lerp: 0.16, // Snappy & silky: zero sluggish lag, crisp response
        wheelMultiplier: 1.15,
        smoothWheel: true,
        syncTouch: false,
        autoRaf: false,
        prevent: function (node) {
          if (!node || typeof node.closest !== 'function') return false;
          return !!node.closest(
            '#apparatus-sidebar, .apparatus-sidebar, .apparatus-sidebar-scroll, ' +
            '[data-lenis-prevent], [data-lenis-prevent-wheel], .apparatus-activity-list, ' +
            'aside, nav, #SubNavigation, [class*="SubNavigation"], [class*="NavigationBar"], ' +
            '[class*="Modal"], [class*="Terminal"], [class*="FileManager"], ' +
            '.overflow-y-auto, .overflow-y-scroll, pre, code'
          );
        }
      });

      // Synchronize with GSAP ticker loop for hardware v-sync matching
      if (typeof gsap !== 'undefined' && gsap.ticker) {
        gsap.ticker.add(function (time) {
          if (lenisInstance) lenisInstance.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
      } else {
        function lenisRaf(time) {
          if (lenisInstance) {
            lenisInstance.raf(time);
            requestAnimationFrame(lenisRaf);
          }
        }
        requestAnimationFrame(lenisRaf);
      }

      window.__apparatusLenis = lenisInstance;
    } catch (e) {
      console.warn('Apparatus Lenis initialization skipped:', e);
    }
  }

  function smoothScrollToTop() {
    if (lenisInstance) {
      lenisInstance.scrollTo(0, { duration: 0.8 });
    } else {
      window.scrollTo(0, 0);
    }
  }

  function smoothScrollToElement(el, highlight) {
    if (!el) return;
    if (lenisInstance) {
      lenisInstance.scrollTo(el, { offset: -24, duration: 0.8 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (highlight) {
      el.classList.remove('apparatus-target-highlight');
      void el.offsetWidth;
      el.classList.add('apparatus-target-highlight');
      setTimeout(function () {
        el.classList.remove('apparatus-target-highlight');
      }, 1500);
    }
  }

  function initInstanceTabs() {
    const tabServers = document.getElementById('apparatus-tab-btn-servers');
    const tabVps = document.getElementById('apparatus-tab-btn-vps');
    const paneServers = document.getElementById('apparatus-pane-servers');
    const paneVps = document.getElementById('apparatus-pane-vps');
    const deployBtn = document.getElementById('apparatus-hub-deploy-btn');
    const heroVpsBtn = document.getElementById('apparatus-hero-vps-btn');

    function selectTab(target) {
      if (target === 'vps') {
        if (tabVps) tabVps.classList.add('active');
        if (tabServers) tabServers.classList.remove('active');
        if (paneVps) {
          paneVps.style.display = 'block';
          if (typeof gsap !== 'undefined') gsap.fromTo(paneVps, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' });
        }
        if (paneServers) paneServers.style.display = 'none';
        if (deployBtn) {
          deployBtn.innerHTML = '<i class="ri-add-line"></i> Deploy Cloud VPS';
          deployBtn.onclick = function () { window.open('https://arixbyte.com', '_blank'); };
        }
        loadClientVpsFleet();
      } else {
        if (tabServers) tabServers.classList.add('active');
        if (tabVps) tabVps.classList.remove('active');
        if (paneServers) {
          paneServers.style.display = 'block';
          if (typeof gsap !== 'undefined') gsap.fromTo(paneServers, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' });
        }
        if (paneVps) paneVps.style.display = 'none';
        if (deployBtn) {
          deployBtn.innerHTML = '<i class="ri-add-line"></i> Deploy Server';
          deployBtn.onclick = function () { window.open('https://arixbyte.com', '_blank'); };
        }
      }
    }

    if (tabServers) {
      tabServers.addEventListener('click', function () { selectTab('servers'); });
    }
    if (tabVps) {
      tabVps.addEventListener('click', function () { selectTab('vps'); });
    }
    if (heroVpsBtn) {
      heroVpsBtn.addEventListener('click', function () {
        selectTab('vps');
        const hub = document.getElementById('apparatus-area-4');
        if (hub) smoothScrollToElement(hub, true);
      });
    }

    const heroStoreBtn = document.getElementById('apparatus-hero-store-btn');
    if (heroStoreBtn) {
      heroStoreBtn.addEventListener('click', function (e) {
        navigateToStore(e);
      });
    }

    const vpsRefreshBtn = document.getElementById('apparatus-vps-refresh-btn');
    if (vpsRefreshBtn) {
      vpsRefreshBtn.addEventListener('click', function () {
        showToast('info', 'Cloud VPS Sync', 'Checking active KVM cloud instances...');
        setTimeout(function () {
          showToast('success', 'VPS Synced', '0 active KVM instances found. Deploy one to begin!');
        }, 1000);
      });
    }
  }

  function getUserPoints() {
    let coins = parseInt(localStorage.getItem('apparatus_coins') || '100', 10);
    if (isNaN(coins) || coins < 0) coins = 100;
    return coins;
  }

  function refreshAllCoinDisplays() {
    const coins = getUserPoints();
    const coinDisplay = document.getElementById('apparatus-coin-count');
    const metricCoins = document.getElementById('apparatus-metric-coins');
    const rCoins = document.getElementById('res-coin-count');
    const earnCoins = document.getElementById('apparatus-earn-metric-coins');
    if (coinDisplay) coinDisplay.textContent = coins.toLocaleString();
    if (metricCoins) metricCoins.textContent = coins.toLocaleString();
    if (rCoins) rCoins.textContent = coins.toLocaleString();
    if (earnCoins) earnCoins.textContent = coins.toLocaleString();
  }

  function setUserPoints(amt) {
    const finalAmt = Math.max(0, parseInt(amt, 10) || 0);
    localStorage.setItem('apparatus_coins', finalAmt.toString());
    refreshAllCoinDisplays();
    return finalAmt;
  }

  function syncUserPointsFromServer() {
    const user = window.PterodactylUser || {};
    const username = user.username || localStorage.getItem('apparatus_registered_username') || localStorage.getItem('apparatus_profile_username');
    if (!username) return;

    fetch('/auth/user-points?username=' + encodeURIComponent(username), {
      headers: {
        'Accept': 'application/json',
        'X-Requested-With': 'XMLHttpRequest'
      }
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (data && data.success) {
          if (typeof data.points === 'number') {
            localStorage.setItem('apparatus_coins', data.points.toString());
            refreshAllCoinDisplays();
          }
          if (data.referral_code) {
            localStorage.setItem('apparatus_user_referral_code', data.referral_code);
          }
          if (typeof data.referrals === 'number') {
            localStorage.setItem('apparatus_my_referrals_count', data.referrals.toString());
          }
          if (data.claimed_code) {
            localStorage.setItem('apparatus_referral_claimed', 'true');
            localStorage.setItem('apparatus_claimed_referral_code', data.claimed_code);
          }
          if (Array.isArray(data.history) && data.history.length > 0) {
            localStorage.setItem('apparatus_points_history', JSON.stringify(data.history));
          }
        }
      })
      .catch(function () { });
  }

  function creditReferralPointsToOwner(refCode, pts) {
    if (!refCode) return;
    try {
      const key = 'apparatus_admin_users_db_v2';
      const raw = localStorage.getItem(key);
      let users = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(users) || users.length === 0) return;
      const clean = refCode.toUpperCase().trim();
      let found = false;
      users.forEach(function (u) {
        const uRef = (u.referralCode || '').toUpperCase().trim();
        const uName = (u.username || '').toUpperCase().trim();
        if (uRef === clean || (clean.startsWith('AB-') && clean.includes(uName.slice(0, 3))) || uName === clean) {
          u.totalReferrals = (u.totalReferrals || 0) + 1;
          u.points = (u.points || 100) + (pts || 10);
          found = true;
        }
      });
      if (found) {
        localStorage.setItem(key, JSON.stringify(users));
      }
    } catch (e) {
      console.warn('Could not credit referral owner:', e);
    }
  }

  function getPromoCodesList() {
    let list = [];
    var deletedDefaults = [];
    try {
      deletedDefaults = (JSON.parse(localStorage.getItem('apparatus_deleted_default_codes') || '[]')).map(function (c) { return String(c).toUpperCase(); });
    } catch (e) { }

    try {
      const raw = localStorage.getItem('apparatus_promo_codes');
      if (raw) {
        let parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          list = parsed.filter(function (c) {
            if (!c || !c.code) return false;
            const codeUpper = String(c.code).toUpperCase();
            if (codeUpper === 'WELCOME20' || codeUpper === 'ARIX50' || c.id === 'pc_welcome' || c.id === 'pc_community') return false;
            if (deletedDefaults.includes(codeUpper)) return false;
            return true;
          });
        }
      }
    } catch (e) { }

    const defaultCodes = [
      { id: 'pc_jee25', code: 'JEE25', points: 100, maxUses: 25, usedCount: 0, active: true, createdAt: '2026-11-16T00:00:00Z', expiresAt: '2026-11-23T00:00:00Z' },
      { id: 'pc_arix100', code: 'ARIX100', points: 100, maxUses: 500, usedCount: 0, active: true },
      { id: 'pc_launch2026', code: 'LAUNCH2026', points: 50, maxUses: 1000, usedCount: 0, active: true }
    ];

    defaultCodes.forEach(function (def) {
      const defUpper = def.code.toUpperCase();
      if (!deletedDefaults.includes(defUpper) && !list.some(function (c) { return (c.code || '').toUpperCase() === defUpper; })) {
        list.push(def);
      }
    });

    try {
      localStorage.setItem('apparatus_promo_codes', JSON.stringify(list));
    } catch (e) { }
    return list;
  }

  function savePromoCodesList(codes) {
    try {
      localStorage.setItem('apparatus_promo_codes', JSON.stringify(codes));
    } catch (e) {
      console.error('Error saving promo codes:', e);
    }
  }

  function markDefaultCodeDeleted(code) {
    var deleted = [];
    try {
      deleted = JSON.parse(localStorage.getItem('apparatus_deleted_default_codes') || '[]');
    } catch (e) { }
    if (!deleted.includes(code)) {
      deleted.push(code);
      localStorage.setItem('apparatus_deleted_default_codes', JSON.stringify(deleted));
    }
  }

  function initDailyReward() {
    const dailyBtn = document.getElementById('apparatus-daily-reward-btn');
    refreshAllCoinDisplays();

    if (!dailyBtn) return;

    const ONE_DAY = 24 * 60 * 60 * 1000;
    const lastClaim = localStorage.getItem('apparatus_last_daily_claim');
    const now = Date.now();

    if (lastClaim && (now - parseInt(lastClaim, 10)) < ONE_DAY) {
      const hoursLeft = Math.ceil((ONE_DAY - (now - parseInt(lastClaim, 10))) / (60 * 60 * 1000));
      dailyBtn.disabled = true;
      dailyBtn.innerHTML = '<i class="ri-check-line"></i> Claimed (' + hoursLeft + 'h left)';
      dailyBtn.classList.add('apparatus-btn-disabled');
    }

    dailyBtn.addEventListener('click', function () {
      const curNow = Date.now();
      const curLast = localStorage.getItem('apparatus_last_daily_claim');
      if (curLast && (curNow - parseInt(curLast, 10)) < ONE_DAY) {
        showToast('info', 'Daily Reward', 'Already claimed today! Please check back tomorrow.');
        return;
      }

      const nextPoints = setUserPoints(getUserPoints() + 2);
      localStorage.setItem('apparatus_last_daily_claim', curNow.toString());

      dailyBtn.disabled = true;
      dailyBtn.innerHTML = '<i class="ri-check-line"></i> Claimed (24h left)';
      dailyBtn.classList.add('apparatus-btn-disabled');
      showToast('success', 'Daily Reward Claimed!', '🎉 +2 Points added! Your total is now ' + nextPoints + ' Points.');
    });
  }

  function navigateToStore(e) {
    if (e && e.preventDefault) e.preventDefault();
    const rawP = window.location.pathname || '/';
    const onHome = rawP === '/' || rawP === '/servers' || rawP === '/vps' || rawP === '/dashboard' || rawP === '/resource' || rawP === '/store' || rawP === '/panel-settings' || rawP === '/apparatus-settings';
    if (!onHome) {
      window.location.href = '/store';
    } else {
      if (window.location.pathname !== '/store' || window.location.hash) {
        history.pushState(null, '', '/store');
      }
      applyViewMode();
      smoothScrollToTop();
    }
  }

  function initBillingActions() {
    const topupBtn = document.getElementById('apparatus-wallet-topup-btn');
    const ribbonTopup = document.getElementById('apparatus-ribbon-topup');

    function openTopupModal(e) {
      navigateToStore(e);
    }

    if (topupBtn) topupBtn.addEventListener('click', openTopupModal);
    if (ribbonTopup) ribbonTopup.addEventListener('click', openTopupModal);

    const upgradePills = document.querySelectorAll('.apparatus-upgrade-pill');
    upgradePills.forEach(function (pill) {
      pill.addEventListener('click', function (e) {
        navigateToStore(e);
      });
    });
  }

  function getReferralCode(user) {
    const saved = localStorage.getItem('apparatus_referral_code');
    const u = (user && user.username) ? user.username : ((window.PterodactylUser && window.PterodactylUser.username) || '');
    if (saved && (!u || saved.includes(u.toUpperCase().slice(0, 3)))) {
      return saved;
    }
    const cleanU = (u || 'ARIX').toUpperCase().replace(/[^A-Z0-9]/g, '');
    const prefix = (cleanU.length >= 3 ? cleanU.slice(0, 4) : cleanU).padEnd(4, 'X');
    let hash = 5381;
    for (let i = 0; i < cleanU.length; i++) {
      hash = ((hash << 5) + hash) + cleanU.charCodeAt(i);
      hash |= 0;
    }
    const suffix = Math.abs(hash).toString(36).toUpperCase().padStart(4, '0').slice(-4);
    const code = 'AB-' + prefix + '-' + suffix;
    if (u) {
      localStorage.setItem('apparatus_referral_code', code);
    }
    return code;
  }

  function initReferralCode() {
    const codeEl = document.getElementById('apparatus-user-ref-code');
    const copyBtn = document.getElementById('apparatus-copy-ref-btn');
    if (!codeEl) return;

    const user = window.PterodactylUser || {};
    const code = getReferralCode(user);
    codeEl.textContent = code;

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        const textToCopy = codeEl.textContent.trim();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(textToCopy);
        } else {
          const ta = document.createElement('textarea');
          ta.value = textToCopy;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
        }

        const icon = copyBtn.querySelector('i');
        const span = copyBtn.querySelector('span');
        if (icon) icon.className = 'ri-check-line';
        if (span) span.textContent = 'Copied!';
        copyBtn.classList.add('copied');

        showToast('success', 'Referral Code Copied!', 'Your code ' + textToCopy + ' was copied! Share it to earn 10 Points per referral.');

        setTimeout(function () {
          if (icon) icon.className = 'ri-file-copy-line';
          if (span) span.textContent = 'Copy';
          copyBtn.classList.remove('copied');
        }, 2500);
      });
    }
  }

  function updateResourceGauges(totalRamMB, totalCpuPercent, totalDiskMB) {
    const ramText = document.getElementById('apparatus-gauge-ram-text');
    const ramBar = document.getElementById('apparatus-gauge-ram-bar');
    const cpuText = document.getElementById('apparatus-gauge-cpu-text');
    const cpuBar = document.getElementById('apparatus-gauge-cpu-bar');
    const diskText = document.getElementById('apparatus-gauge-disk-text');
    const diskBar = document.getElementById('apparatus-gauge-disk-bar');

    const ramGB = (totalRamMB / 1024).toFixed(1);
    const diskGB = (totalDiskMB / 1024).toFixed(1);

    if (ramText) ramText.textContent = ramGB + ' GB Allocated';
    if (cpuText) cpuText.textContent = totalCpuPercent + '% Compute';
    if (diskText) diskText.textContent = diskGB + ' GB NVMe';

    // Width percentages for visually pleasing gauges
    const ramPct = Math.min(100, Math.max(8, (totalRamMB / 32768) * 100));
    const cpuPct = Math.min(100, Math.max(8, (totalCpuPercent / 800) * 100));
    const diskPct = Math.min(100, Math.max(8, (totalDiskMB / 102400) * 100));

    if (ramBar) ramBar.style.width = ramPct + '%';
    if (cpuBar) cpuBar.style.width = cpuPct + '%';
    if (diskBar) diskBar.style.width = diskPct + '%';
  }

  // ==============================================================================
  // RESOURCE ALLOCATION DATA STORE (Server & VPS Resources)
  // Default values are 0 / unallocated as requested
  // Admin page can update this structure via window.setApparatusResources(newData)
  // ==============================================================================
  function getApparatusResources() {
    const defaults = {
      server: {
        slots: 0,
        processor: '0',
        ram: '0 MB',
        cpu: '0%',
        disk: '0 GB',
        allocation: 0,
        ports: 0,
        database: 0,
        validity: '0 (after activation of server)'
      },
      vps: {
        slots: 0,
        node: '0',
        ram: '0 GB',
        cpu: '0 vCPU',
        disk: '0 GB'
      }
    };
    try {
      const saved = localStorage.getItem('apparatus_allocated_resources');
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          server: Object.assign({}, defaults.server, parsed.server || {}),
          vps: Object.assign({}, defaults.vps, parsed.vps || {})
        };
      }
    } catch (e) { }
    return defaults;
  }
  window.getApparatusResources = getApparatusResources;
  window.setApparatusResources = function (data) {
    try {
      localStorage.setItem('apparatus_allocated_resources', JSON.stringify(data));
      renderResourcePage();
    } catch (e) { }
  };

  function renderResourcePage() {
    const res = getApparatusResources();

    // Overview Ribbon
    const sSlotsVal = document.getElementById('res-val-server-slots');
    if (sSlotsVal) sSlotsVal.textContent = res.server.slots + ' Slots';
    const vSlotsVal = document.getElementById('res-val-vps-slots');
    if (vSlotsVal) vSlotsVal.textContent = res.vps.slots + ' Slots';

    // Server Resources
    const sSlots = document.getElementById('res-server-slots');
    if (sSlots) sSlots.textContent = res.server.slots;
    const sProc = document.getElementById('res-server-processor');
    if (sProc) sProc.textContent = res.server.processor;
    const sRam = document.getElementById('res-server-ram');
    if (sRam) sRam.textContent = res.server.ram;
    const sCpu = document.getElementById('res-server-cpu');
    if (sCpu) sCpu.textContent = res.server.cpu;
    const sDisk = document.getElementById('res-server-disk');
    if (sDisk) sDisk.textContent = res.server.disk;
    const sAlloc = document.getElementById('res-server-allocation');
    if (sAlloc) sAlloc.textContent = res.server.allocation;
    const sPorts = document.getElementById('res-server-ports');
    if (sPorts) sPorts.textContent = res.server.ports;
    const sDb = document.getElementById('res-server-database');
    if (sDb) sDb.textContent = res.server.database;
    const sVal = document.getElementById('res-server-validity');
    if (sVal) sVal.textContent = res.server.validity;

    // VPS Resources
    const vSlots = document.getElementById('res-vps-slots');
    if (vSlots) vSlots.textContent = res.vps.slots;
    const vNode = document.getElementById('res-vps-node');
    if (vNode) vNode.textContent = res.vps.node;
    const vRam = document.getElementById('res-vps-ram');
    if (vRam) vRam.textContent = res.vps.ram;
    const vCpu = document.getElementById('res-vps-cpu');
    if (vCpu) vCpu.textContent = res.vps.cpu;
    const vDisk = document.getElementById('res-vps-disk');
    if (vDisk) vDisk.textContent = res.vps.disk;

    // Coins Balance
    const rCoins = document.getElementById('res-coin-count');
    if (rCoins) {
      const curCoins = parseInt(localStorage.getItem('apparatus_coins') || '100', 10);
      rCoins.textContent = (isNaN(curCoins) ? 100 : curCoins).toLocaleString();
    }

    // Live Gauges Text
    const gRam = document.getElementById('res-gauge-ram-text');
    if (gRam) gRam.textContent = `0 MB / ${res.server.ram} (0%)`;
    const gCpu = document.getElementById('res-gauge-cpu-text');
    if (gCpu) gCpu.textContent = `0% / ${res.server.cpu} In Use`;
    const gDisk = document.getElementById('res-gauge-disk-text');
    if (gDisk) gDisk.textContent = `0 GB / ${res.server.disk} Used`;
    const gPorts = document.getElementById('res-gauge-ports-text');
    if (gPorts) gPorts.textContent = `0 / ${res.server.ports} Assigned`;
  }

  // Load API Data for Dashboard (Servers, Activities, Account Details)
  async function loadDashboardApiData() {
    // 1. Fetch user data if not fully provided
    try {
      const accRes = await fetch('/api/client/account', { headers: { Accept: 'application/json' } });
      if (accRes.ok) {
        const accData = await accRes.json();
        const attr = accData.attributes || accData;
        if (attr.username) {
          const uEl = document.getElementById('apparatus-welcome-username');
          if (uEl) uEl.textContent = attr.username;
          const refEl = document.getElementById('apparatus-user-ref-code');
          if (refEl) refEl.textContent = getReferralCode(attr);
        }
        if (attr.email) {
          const eEl = document.getElementById('apparatus-email-val') || document.getElementById('apparatus-email-real');
          if (eEl) eEl.textContent = attr.email;
        }
        if (attr.admin !== undefined) {
          const isAdmin = !!attr.admin;
          const rEl = document.getElementById('apparatus-stat-role');
          const mRole = document.getElementById('apparatus-metric-role');
          if (rEl) rEl.textContent = isAdmin ? 'Administrator' : 'User';
          if (mRole) mRole.textContent = isAdmin ? 'Administrator' : 'User';

          if (isAdmin) {
            document.body.classList.add('apparatus-is-admin');
          } else {
            document.body.classList.remove('apparatus-is-admin');
            const adminItem = document.querySelector('.apparatus-admin-panel-item');
            if (adminItem) adminItem.remove();
          }
        }
      }
    } catch (e) { }

    // 2. Fetch Servers & aggregate capacity
    try {
      const _srvQuery = window.location.search.includes('empty=1') ? '?empty=1' : '';
      const srvRes = await fetch('/api/client' + _srvQuery, { headers: { Accept: 'application/json' } });
      const container = document.getElementById('apparatus-servers-list');
      const countBadge = document.getElementById('apparatus-server-badge');
      const ownedStat = document.getElementById('apparatus-stat-servers-owned');

      const mInstances = document.getElementById('apparatus-metric-instances');
      const mInstancesSub = document.getElementById('apparatus-metric-instances-sub');
      const mRam = document.getElementById('apparatus-metric-ram');
      const mCpu = document.getElementById('apparatus-metric-cpu');
      const mDisk = document.getElementById('apparatus-metric-disk');

      if (srvRes.ok) {
        const srvData = await srvRes.json();
        const servers = srvData.data || [];
        const total = (srvData.meta && srvData.meta.pagination && srvData.meta.pagination.total !== undefined)
          ? srvData.meta.pagination.total
          : servers.length;

        if (countBadge) countBadge.textContent = total;
        if (ownedStat) ownedStat.textContent = total;
        if (mInstances) mInstances.textContent = total;
        if (mInstancesSub) mInstancesSub.innerHTML = total + (total === 1 ? ' Server' : ' Servers') + ' &bull; 0 VPS';

        let totalRamMB = 0;
        let totalCpuPercent = 0;
        let totalDiskMB = 0;

        servers.forEach(function (s) {
          const limits = (s.attributes && s.attributes.limits) || {};
          if (typeof limits.memory === 'number') totalRamMB += limits.memory;
          if (typeof limits.cpu === 'number') totalCpuPercent += limits.cpu;
          if (typeof limits.disk === 'number') totalDiskMB += limits.disk;
        });

        if (mRam) mRam.textContent = (totalRamMB / 1024).toFixed(1) + ' GB';
        if (mCpu) mCpu.textContent = totalCpuPercent + '% CPU';
        if (mDisk) mDisk.textContent = (totalDiskMB / 1024).toFixed(1) + ' GB NVMe';

        updateResourceGauges(totalRamMB, totalCpuPercent, totalDiskMB);

        if (servers.length === 0) {
          if (container) {
            renderDefaultEmptyServers();
          }
        } else {
          if (container) {
            const fmtGB = function (mb) {
              if (!mb) return 'Unlimited';
              if (mb >= 1024) {
                const gb = mb / 1024;
                return (Math.abs(gb - Math.round(gb)) < 0.05 ? Math.round(gb) : gb.toFixed(1)) + ' GB';
              }
              return mb + ' MB';
            };
            let html = '<div class="apparatus-servers-grid">';
            servers.forEach(function (s) {
              const attr = s.attributes || {};
              const id = attr.identifier || attr.uuid || '';
              const name = attr.name || 'Server';
              const node = attr.node || 'Node';
              const limits = attr.limits || {};
              const allocs = (attr.relationships && attr.relationships.allocations && attr.relationships.allocations.data) || [];
              const defAlloc = allocs.find(function (a) { return a.attributes && a.attributes.is_default; }) || allocs[0];
              const addr = defAlloc && defAlloc.attributes ? ((defAlloc.attributes.ip_alias || defAlloc.attributes.ip) + ':' + defAlloc.attributes.port) : node;
              const memLimit = limits.memory || 0;
              const cpuLimit = limits.cpu || 0;
              const diskLimit = limits.disk || 0;

              html += `
                <a href="/server/${id}" class="apparatus-server-card" data-server-id="${id}" data-mem-limit="${memLimit}" data-cpu-limit="${cpuLimit}" data-disk-limit="${diskLimit}">
                  <div class="apparatus-srv-top">
                    <div class="apparatus-srv-identity">
                      <div class="apparatus-server-icon-badge">
                        <i class="ri-server-line"></i>
                      </div>
                      <div class="apparatus-srv-meta">
                        <h4 class="apparatus-srv-title">${name}</h4>
                        <div class="apparatus-srv-sub">${node} &bull; ${addr}</div>
                      </div>
                    </div>
                    <div class="apparatus-srv-status" id="srv-status-${id}">
                      <span class="apparatus-srv-dot"></span> <span>Active</span>
                    </div>
                  </div>
                  <div class="apparatus-srv-metrics">
                    <div class="apparatus-srv-metric">
                      <span class="apparatus-srv-metric-label">CPU</span>
                      <span class="apparatus-srv-metric-val" id="srv-cpu-val-${id}">0% / ${cpuLimit ? cpuLimit + '%' : 'Unl.'}</span>
                      <div class="apparatus-srv-bar"><div class="apparatus-srv-bar-fill" id="srv-cpu-bar-${id}" style="width: 12%;"></div></div>
                    </div>
                    <div class="apparatus-srv-metric">
                      <span class="apparatus-srv-metric-label">Memory</span>
                      <span class="apparatus-srv-metric-val" id="srv-ram-val-${id}">0 MB / ${fmtGB(memLimit)}</span>
                      <div class="apparatus-srv-bar"><div class="apparatus-srv-bar-fill" id="srv-ram-bar-${id}" style="width: 18%;"></div></div>
                    </div>
                    <div class="apparatus-srv-metric">
                      <span class="apparatus-srv-metric-label">Storage</span>
                      <span class="apparatus-srv-metric-val" id="srv-disk-val-${id}">0 GB / ${fmtGB(diskLimit)}</span>
                      <div class="apparatus-srv-bar"><div class="apparatus-srv-bar-fill" id="srv-disk-bar-${id}" style="width: 14%;"></div></div>
                    </div>
                  </div>
                  <div class="apparatus-srv-foot">
                    <span>${attr.description || 'Managed Game Instance'}</span>
                    <span class="apparatus-srv-open">Manage <i class="ri-arrow-right-s-line"></i></span>
                  </div>
                </a>
              `;
            });
            html += '</div>';
            container.innerHTML = html;

            servers.forEach(function (s) {
              const attr = s.attributes || {};
              const id = attr.identifier || attr.uuid || '';
              if (!id) return;
              fetch('/api/client/servers/' + id + '/resources', { headers: { Accept: 'application/json' } })
                .then(function (r) { return r.ok ? r.json() : null; })
                .then(function (payload) {
                  if (!payload || !payload.attributes) return;
                  const resAttr = payload.attributes;
                  const r = resAttr.resources || {};
                  const st = resAttr.current_state || 'running';
                  const limits = attr.limits || {};

                  const statusEl = document.getElementById('srv-status-' + id);
                  if (statusEl) {
                    const isOffline = st === 'offline';
                    statusEl.classList.toggle('offline', isOffline);
                    const labelSpan = statusEl.querySelector('span:last-child');
                    if (labelSpan) labelSpan.textContent = st === 'running' ? 'Online' : (st.charAt(0).toUpperCase() + st.slice(1));
                  }

                  const cpuVal = Math.round((r.cpu_absolute || 0) * 10) / 10;
                  const cpuLimit = limits.cpu || 100;
                  const cpuPct = Math.min(100, Math.max(4, Math.round((cpuVal / cpuLimit) * 100)));
                  const cpuValEl = document.getElementById('srv-cpu-val-' + id);
                  const cpuBarEl = document.getElementById('srv-cpu-bar-' + id);
                  if (cpuValEl) cpuValEl.textContent = cpuVal + '% / ' + (limits.cpu ? limits.cpu + '%' : 'Unl.');
                  if (cpuBarEl) cpuBarEl.style.width = cpuPct + '%';

                  const memMB = (r.memory_bytes || 0) / (1024 * 1024);
                  const memLimit = limits.memory || 1024;
                  const memPct = Math.min(100, Math.max(4, Math.round((memMB / memLimit) * 100)));
                  const memValEl = document.getElementById('srv-ram-val-' + id);
                  const memBarEl = document.getElementById('srv-ram-bar-' + id);
                  if (memValEl) memValEl.textContent = fmtGB(Math.round(memMB)) + ' / ' + fmtGB(limits.memory);
                  if (memBarEl) memBarEl.style.width = memPct + '%';

                  const diskMB = (r.disk_bytes || 0) / (1024 * 1024);
                  const diskLimit = limits.disk || 1024;
                  const diskPct = Math.min(100, Math.max(4, Math.round((diskMB / diskLimit) * 100)));
                  const diskValEl = document.getElementById('srv-disk-val-' + id);
                  const diskBarEl = document.getElementById('srv-disk-bar-' + id);
                  if (diskValEl) diskValEl.textContent = fmtGB(Math.round(diskMB)) + ' / ' + fmtGB(limits.disk);
                  if (diskBarEl) diskBarEl.style.width = diskPct + '%';
                })
                .catch(function () { });
            });

            const cards = container.querySelectorAll('.apparatus-server-card');
            if (typeof gsap !== 'undefined' && cards.length > 0) {
              gsap.fromTo(cards,
                { autoAlpha: 0, y: 12 },
                { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.06, ease: 'power2.out', clearProps: 'transform,opacity' }
              );
            }
          }
        }
      } else {
        renderDefaultEmptyServers();
      }
    } catch (e) {
      renderDefaultEmptyServers();
    }

    // 3. Fetch Recent Activities
    try {
      const actRes = await fetch('/api/client/account/activity?page=1', { headers: { Accept: 'application/json' } });
      const actContainer = document.getElementById('apparatus-activity-list');
      if (actRes.ok) {
        const actData = await actRes.json();
        const activities = actData.data || [];
        if (activities.length === 0) {
          if (actContainer) actContainer.innerHTML = '<div class="apparatus-empty-msg">No recent activity.</div>';
        } else {
          let html = '';
          activities.slice(0, 5).forEach(function (item) {
            const attr = item.attributes || {};
            const event = attr.event || 'activity';
            const timestamp = attr.timestamp || '';
            const title = formatEventName(event);
            const time = timeAgo(timestamp);

            html += `
              <div class="apparatus-act-row">
                <span class="apparatus-act-name">${title}</span>
                <span class="apparatus-act-time">${time}</span>
              </div>
            `;
          });
          if (actContainer) {
            actContainer.innerHTML = html;
            if (typeof gsap !== 'undefined') {
              gsap.fromTo(actContainer.querySelectorAll('.apparatus-act-row'),
                { autoAlpha: 0, x: -10 },
                { autoAlpha: 1, x: 0, duration: 0.35, stagger: 0.05, ease: 'power2.out' }
              );
            }
          }
        }
      } else {
        if (actContainer) actContainer.innerHTML = '<div class="apparatus-empty-msg">No recent activity.</div>';
      }
    } catch (e) {
      const actContainer = document.getElementById('apparatus-activity-list');
      if (actContainer) actContainer.innerHTML = '<div class="apparatus-empty-msg">No recent activity.</div>';
    }
  }

  function renderDefaultEmptyServers() {
    const container = document.getElementById('apparatus-servers-list');
    const countBadge = document.getElementById('apparatus-server-badge');
    const mInstances = document.getElementById('apparatus-metric-instances');
    const mInstancesSub = document.getElementById('apparatus-metric-instances-sub');
    if (countBadge) countBadge.textContent = '0';
    if (mInstances) mInstances.textContent = '0';
    if (mInstancesSub) mInstancesSub.innerHTML = '0 Servers &bull; 0 VPS';
    if (container) {
      container.innerHTML = `
        <div class="apparatus-empty-state">
          <div class="apparatus-empty-state-icon"><i class="ri-server-line"></i></div>
          <h3>No servers yet</h3>
          <p>There are no servers associated with your account.</p>
        </div>
      `;
    }
  }

  // Trigger Staggered Dashboard Opening Animation via GSAP & Fallbacks
  function buildPanelTopbarMarkup(prefix) {
    const pfx = prefix || 'dash';
    return `
      <div class="apparatus-topbar" id="${pfx}-topbar">
        <div class="apparatus-topbar-search">
          <i class="ri-search-line"></i>
          <input type="text" id="${pfx === 'dash' ? 'apparatus-top-search' : pfx + '-top-search'}" placeholder="Search servers" aria-label="Search servers" autocomplete="off" />
        </div>
        <div class="apparatus-topbar-actions">
          <div class="apparatus-support-wrap">
            <button type="button" class="apparatus-topbar-pill" id="${pfx}-support-btn">
              <i class="ri-lifebuoy-line"></i>
              <span>Support</span>
              <i class="ri-arrow-down-s-line"></i>
            </button>
            <div class="apparatus-support-dropdown" id="${pfx}-support-dropdown">
              <a href="https://discord.arixbyte.com" target="_blank" rel="noopener noreferrer" class="apparatus-support-item">
                <span class="apparatus-support-item-left"><i class="ri-discord-fill"></i> Discord</span>
                <i class="ri-arrow-right-up-line apparatus-support-item-ext"></i>
              </a>
              <a href="/store" class="apparatus-support-item apparatus-quick-store-link">
                <span class="apparatus-support-item-left"><i class="ri-bank-card-line"></i> Billing</span>
                <i class="ri-arrow-right-up-line apparatus-support-item-ext"></i>
              </a>
              <a href="https://arixbyte.com" target="_blank" rel="noopener noreferrer" class="apparatus-support-item">
                <span class="apparatus-support-item-left"><i class="ri-global-line"></i> Website</span>
                <i class="ri-arrow-right-up-line apparatus-support-item-ext"></i>
              </a>
              <a href="#ticket" class="apparatus-support-item apparatus-quick-ticket-link">
                <span class="apparatus-support-item-left"><i class="ri-customer-service-2-line"></i> Contact support</span>
                <i class="ri-arrow-right-up-line apparatus-support-item-ext"></i>
              </a>
            </div>
          </div>
          <button type="button" class="apparatus-topbar-pill apparatus-lang-pill-btn" id="${pfx}-lang-pill" title="Panel Settings">
            <svg width="17" height="12" viewBox="0 0 60 30" style="border-radius:3px;flex-shrink:0;"><clipPath id="dzuk_${pfx}"><path d="M0,0 v30 h60 v-30 z"/></clipPath><path d="M0,0 v30 h60 v-30 z" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" stroke-width="4" clip-path="url(#dzuk_${pfx})"/><path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></svg>
            <span>EN</span>
            <i class="ri-arrow-down-s-line"></i>
          </button>
          <a href="/auth/logout" class="apparatus-topbar-pill apparatus-topbar-logout" title="Sign Out">
            <i class="ri-logout-box-r-line"></i>
          </a>
        </div>
      </div>
    `;
  }

  function wirePanelTopbarEvents(root, prefix) {
    if (!root) return;
    const pfx = prefix || 'dash';
    const supportBtn = root.querySelector('#' + pfx + '-support-btn');
    const supportDropdown = root.querySelector('#' + pfx + '-support-dropdown');
    if (supportBtn && supportDropdown) {
      supportBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        supportDropdown.classList.toggle('open');
      });
      document.addEventListener('click', function (e) {
        if (!supportDropdown.contains(e.target) && e.target !== supportBtn) {
          supportDropdown.classList.remove('open');
        }
      });
    }
    root.querySelectorAll('.apparatus-quick-store-link').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        if (supportDropdown) supportDropdown.classList.remove('open');
        history.pushState(null, '', '/store');
        applyViewMode();
        smoothScrollToTop();
      });
    });
    root.querySelectorAll('.apparatus-quick-ticket-link').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        if (supportDropdown) supportDropdown.classList.remove('open');
        showToast('info', 'Support Tickets', 'Open a support ticket via Discord or email support@arixbyte.com.', true);
      });
    });
    const langBtn = root.querySelector('#' + pfx + '-lang-pill');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        history.pushState(null, '', '/panel-settings');
        applyViewMode();
        smoothScrollToTop();
      });
    }
    const searchInput = root.querySelector(pfx === 'dash' ? '#apparatus-top-search' : '#' + pfx + '-top-search');
    if (searchInput && pfx !== 'dash') {
      searchInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          const val = (searchInput.value || '').trim();
          history.pushState(null, '', '/');
          applyViewMode();
          setTimeout(function () {
            const dashSearch = document.getElementById('apparatus-top-search');
            if (dashSearch) {
              dashSearch.value = val;
              dashSearch.dispatchEvent(new Event('input'));
              dashSearch.focus();
            }
          }, 50);
        }
      });
    }
  }

  function buildPanelFooterMarkup() {
    return `
      <div class="apparatus-dash-footer">
        <div>A Byte of Reliability.</div>
        <div><a href="https://arixbyte.com/" target="_blank" rel="noopener noreferrer">ArixByte Cloud &amp; Infrastructures</a> &copy; 2023 - 2026</div>
      </div>
    `;
  }

  function ensureSupportFab() {
    const existing = document.getElementById('apparatus-floating-fab');
    if (existing) {
      existing.innerHTML = '<i class="ri-customer-service-2-line"></i>';
      existing.title = 'Contact Support';
      return;
    }
    const fab = document.createElement('button');
    fab.id = 'apparatus-floating-fab';
    fab.type = 'button';
    fab.className = 'apparatus-floating-fab';
    fab.title = 'Contact Support';
    fab.innerHTML = '<i class="ri-customer-service-2-line"></i>';
    fab.addEventListener('click', function () {
      showToast('info', 'Support Desk', 'Need help? Reach us on Discord or support@arixbyte.com.', true);
    });
    document.body.appendChild(fab);
  }

  function triggerDashboardEntrance() {
    if (typeof gsap === 'undefined') return;
    try {
      const hero = document.getElementById('apparatus-area-1');
      if (hero) {
        gsap.fromTo(hero,
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.48, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }
      const quickCards = document.querySelectorAll('.apparatus-quick-card');
      if (quickCards.length > 0) {
        gsap.fromTo(quickCards,
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.05, ease: 'power3.out', delay: 0.06, clearProps: 'transform,opacity' }
        );
      }
    } catch (err) { }
  }

  // Initialize the Transparent Futuristic Dashboard
  function initDashboardView() {
    let dash = document.getElementById('apparatus-dashboard-view');
    if (dash) return;

    dash = document.createElement('div');
    dash.id = 'apparatus-dashboard-view';
    dash.className = 'apparatus-dashboard-view';

    const user = window.PterodactylUser || {};
    const username = user.username || 'User';
    const email = user.email || 'user@arixbyte.com';
    const isRootAdmin = !!user.root_admin;
    const useTotp = !!user.use_totp;
    const greeting = getGreeting();
    const referralCode = getReferralCode(user);

    dash.innerHTML = `
      <div class="apparatus-dashboard-container">

        <!-- Top Command Bar: Live Search & Support Dropdown -->
        <div class="apparatus-topbar" id="apparatus-topbar">
          <div class="apparatus-topbar-search">
            <i class="ri-search-line"></i>
            <input type="text" id="apparatus-top-search" placeholder="Search servers" autocomplete="off">
          </div>
          <div class="apparatus-topbar-actions">
            <div class="apparatus-support-wrap">
              <button type="button" class="apparatus-topbar-pill" id="apparatus-support-btn">
                <i class="ri-customer-service-2-line"></i>
                <span>Support</span>
                <i class="ri-arrow-down-s-line"></i>
              </button>
              <div class="apparatus-support-dropdown" id="apparatus-support-dropdown">
                <a href="https://discord.arixbyte.com" target="_blank" rel="noopener noreferrer" class="apparatus-support-item">
                  <span class="apparatus-support-item-left"><i class="ri-discord-fill"></i> Discord</span>
                  <i class="ri-external-link-line apparatus-support-item-ext"></i>
                </a>
                <a href="#store" class="apparatus-support-item apparatus-quick-store-link">
                  <span class="apparatus-support-item-left"><i class="ri-bank-card-line"></i> Billing</span>
                  <i class="ri-arrow-right-up-line apparatus-support-item-ext"></i>
                </a>
                <a href="https://arixbyte.com" target="_blank" rel="noopener noreferrer" class="apparatus-support-item">
                  <span class="apparatus-support-item-left"><i class="ri-global-line"></i> Website</span>
                  <i class="ri-external-link-line apparatus-support-item-ext"></i>
                </a>
                <a href="#ticket" class="apparatus-support-item apparatus-quick-ticket-link">
                  <span class="apparatus-support-item-left"><i class="ri-lifebuoy-line"></i> Contact support</span>
                  <i class="ri-arrow-right-up-line apparatus-support-item-ext"></i>
                </a>
              </div>
            </div>
            <button type="button" class="apparatus-topbar-pill" id="apparatus-lang-pill" title="Panel Settings">
              <svg width="17" height="12" viewBox="0 0 60 30" style="border-radius:3px;flex-shrink:0;"><clipPath id="dzukd"><path d="M0,0 v30 h60 v-30 z"/></clipPath><path d="M0,0 v30 h60 v-30 z" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" stroke-width="4" clip-path="url(#dzukd)"/><path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></svg>
              <span>EN</span>
              <i class="ri-arrow-down-s-line"></i>
            </button>
            <a href="/auth/logout" class="apparatus-topbar-pill apparatus-topbar-logout" title="Sign Out">
              <i class="ri-logout-box-r-line"></i>
            </a>
          </div>
        </div>

        <!-- Greeting Header -->
        <div class="apparatus-hero-greeting" id="apparatus-area-1">
          <h1>Welcome back, <span id="apparatus-welcome-username">${username}</span></h1>
          <p>Manage all your instances here.</p>
        </div>

        <!-- Verification Banner Slot for non-verified users -->
        <div id="apparatus-verification-banner-slot" class="apparatus-verification-slot" style="display: none; width: 100%;"></div>

        <!-- 4 Quick-Action Cards (Featured Emerald + 3 Dark Glass) -->
        <div class="apparatus-quick-grid">
          <a href="https://discord.arixbyte.com" target="_blank" rel="noopener noreferrer" class="apparatus-quick-card featured">
            <div class="apparatus-quick-sub">Get help and talk to the community.</div>
            <div class="apparatus-quick-title">Discord</div>
            <div class="apparatus-quick-link">Visit <i class="ri-arrow-right-s-line"></i></div>
          </a>
          <a href="#store" class="apparatus-quick-card apparatus-quick-store-link">
            <div class="apparatus-quick-sub"><i class="ri-bank-card-line"></i> Invoices, plans and payment.</div>
            <div class="apparatus-quick-title">Billing</div>
            <div class="apparatus-quick-link">Visit <i class="ri-arrow-right-s-line"></i></div>
          </a>
          <a href="https://arixbyte.com" target="_blank" rel="noopener noreferrer" class="apparatus-quick-card">
            <div class="apparatus-quick-sub"><i class="ri-global-line"></i> Plans, pricing and infrastructure.</div>
            <div class="apparatus-quick-title">Website</div>
            <div class="apparatus-quick-link">Visit <i class="ri-arrow-right-s-line"></i></div>
          </a>
          <a href="#ticket" class="apparatus-quick-card apparatus-quick-ticket-link">
            <div class="apparatus-quick-sub"><i class="ri-lifebuoy-line"></i> Open a ticket with a human.</div>
            <div class="apparatus-quick-title">Contact support</div>
            <div class="apparatus-quick-link">Visit <i class="ri-arrow-right-s-line"></i></div>
          </a>
        </div>

        <!-- Your Servers Section -->
        <div class="apparatus-servers-section-head">
          <div>
            <h2>Your servers</h2>
            <p>Everything on this account, with live usage.</p>
          </div>
          <button type="button" class="apparatus-servers-add-btn" id="apparatus-hub-deploy-btn" title="Deploy New Server">
            <i class="ri-folder-add-line"></i>
          </button>
        </div>

        <!-- Server Instances Container (Clean, Unboxed Grid) -->
        <div id="apparatus-area-4" style="margin-bottom: 1.75rem;">
          <div class="apparatus-tab-pane active" id="apparatus-pane-servers">
            <div class="apparatus-servers-content" id="apparatus-servers-list">
              <div class="apparatus-loading-state">
                <div class="apparatus-loader-ring"><div class="apparatus-loader-core"></div></div>
                <span class="apparatus-loading-text">Connecting to server instances...</span>
              </div>
            </div>
          </div>
          <div class="apparatus-tab-pane" id="apparatus-pane-vps" style="display: none;"></div>
        </div>

        <div class="apparatus-dash-footer">
          <div>A Byte of Reliability.</div>
          <div><a href="https://arixbyte.com/" target="_blank" rel="noopener noreferrer">ArixByte Cloud &amp; Infrastructures</a> &copy; 2023 - 2026</div>
        </div>
      </div>
    `;

    const app = document.getElementById('app');
    if (app) {
      app.prepend(dash);
    } else {
      document.body.appendChild(dash);
    }
    triggerDashboardEntrance();
    mountAccountVerificationBanner();
    syncUserPointsFromServer();

    const toServersBtn = document.getElementById('apparatus-btn-to-servers');
    if (toServersBtn) {
      toServersBtn.addEventListener('click', function (e) {
        const rawP = window.location.pathname || '/';
        const onHome = rawP === '/' || rawP === '/servers' || rawP === '/vps' || rawP === '/dashboard';
        if (!onHome) {
          window.location.href = '/servers';
          return;
        }
        e.preventDefault();
        const hub = document.getElementById('apparatus-area-4');
        if (hub) {
          const tabServers = document.getElementById('apparatus-tab-btn-servers');
          if (tabServers) tabServers.click();
          smoothScrollToElement(hub, true);
        } else {
          if (window.location.pathname !== '/servers') {
            history.pushState(null, '', '/servers');
          }
          applyViewMode();
          smoothScrollToTop();
        }
      });
    }

    const dashResLink = document.getElementById('apparatus-dash-resource-link');
    if (dashResLink) {
      dashResLink.addEventListener('click', function (e) {
        e.preventDefault();
        window.location.hash = '#resource';
        applyViewMode();
        smoothScrollToTop();
      });
    }

    // Toggle reveal for mobile touch
    const emailEl = document.getElementById('apparatus-email-val');
    if (emailEl) {
      emailEl.addEventListener('click', function () {
        emailEl.classList.toggle('revealed');
      });
    }

    // Support dropdown toggle
    const supportBtn = document.getElementById('apparatus-support-btn');
    const supportDropdown = document.getElementById('apparatus-support-dropdown');
    if (supportBtn && supportDropdown) {
      supportBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        supportDropdown.classList.toggle('open');
      });
      document.addEventListener('click', function (e) {
        if (!supportDropdown.contains(e.target) && e.target !== supportBtn) {
          supportDropdown.classList.remove('open');
        }
      });
    }

    // Live server search filter
    const topSearch = document.getElementById('apparatus-top-search');
    if (topSearch) {
      topSearch.addEventListener('input', function () {
        const q = (topSearch.value || '').trim().toLowerCase();
        document.querySelectorAll('#apparatus-servers-list .apparatus-server-card').forEach(function (card) {
          const text = (card.textContent || '').toLowerCase();
          card.style.setProperty('display', (!q || text.includes(q)) ? 'flex' : 'none', 'important');
        });
      });
    }

    const hubDeployBtn = document.getElementById('apparatus-hub-deploy-btn');
    if (hubDeployBtn) {
      hubDeployBtn.addEventListener('click', function (e) {
        navigateToStore(e);
      });
    }

    // Quick Store / Ticket / Panel Settings links
    dash.querySelectorAll('.apparatus-quick-store-link').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        if (supportDropdown) supportDropdown.classList.remove('open');
        window.location.hash = '#store';
        applyViewMode();
        smoothScrollToTop();
      });
    });

    dash.querySelectorAll('.apparatus-quick-ticket-link').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        if (supportDropdown) supportDropdown.classList.remove('open');
        showToast('info', 'Support Tickets', 'Open a support ticket via Discord or email support@arixbyte.com.', true);
      });
    });

    const langPill = document.getElementById('apparatus-lang-pill');
    if (langPill) {
      langPill.addEventListener('click', function () {
        window.location.hash = '#panel-settings';
        applyViewMode();
        smoothScrollToTop();
      });
    }

    ensureSupportFab();

    // Initialize interactive tabs, coins, referral code, and billing
    initInstanceTabs();
    initDailyReward();
    initReferralCode();
    initBillingActions();

    // Load dynamic data
    loadDashboardApiData();
  }


  function ensureGlobalChromeForReact() {
    const app = document.getElementById('app');
    if (!app) return;
    ensureSupportFab();

    let top = document.getElementById('apparatus-chrome-topbar');
    if (!top) {
      top = document.createElement('div');
      top.id = 'apparatus-chrome-topbar';
      top.innerHTML = buildPanelTopbarMarkup('chrome');
      app.prepend(top);
      wirePanelTopbarEvents(top, 'chrome');
    } else {
      top.style.display = 'block';
    }

    let foot = document.getElementById('apparatus-chrome-footer');
    if (!foot) {
      foot = document.createElement('div');
      foot.id = 'apparatus-chrome-footer';
      foot.innerHTML = buildPanelFooterMarkup();
      app.appendChild(foot);
    } else {
      foot.style.display = 'block';
    }
  }

  function initAccountView() {
    let view = document.getElementById('apparatus-account-view');
    if (view) return;
    view = document.createElement('div');
    view.id = 'apparatus-account-view';
    view.className = 'apparatus-account-view';
    view.style.display = 'none';
    const app = document.getElementById('app');
    if (app) {
      app.appendChild(view);
    } else {
      document.body.appendChild(view);
    }
  }

  function escHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function initAcctEyeButtons(root) {
    if (!root) return;
    root.querySelectorAll('.dz-acct-eye-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const targetId = btn.getAttribute('data-target');
        const inp = targetId ? document.getElementById(targetId) : null;
        if (!inp) return;
        const isPass = inp.type === 'password';
        inp.type = isPass ? 'text' : 'password';
        btn.innerHTML = isPass ? '<i class="ri-eye-off-line"></i>' : '<i class="ri-eye-line"></i>';
      });
    });
  }

  let __acctRenderSeq = 0;

  async function renderAccountSection(currentPath, forceRender) {
    const view = document.getElementById('apparatus-account-view');
    if (!view) return;
    ensureSupportFab();

    const normPath = (currentPath && currentPath.length > 1 && currentPath.endsWith('/')) ? currentPath.slice(0, -1) : (currentPath || '/account');
    if (!forceRender && view.dataset.activePath === normPath && view.querySelector('.dz-acct-shell')) {
      return;
    }
    const seq = ++__acctRenderSeq;
    view.dataset.activePath = normPath;

    const user = Object.assign({}, window.PterodactylUser || {});
    try {
      const r = await fetch('/api/client/account', { headers: { Accept: 'application/json' } });
      if (r.ok) {
        const j = await r.json();
        const a = j.attributes || j;
        if (a.username) user.username = a.username;
        if (a.email) user.email = a.email;
        if (a.totp_enabled !== undefined) user.use_totp = !!a.totp_enabled;
      }
    } catch (e) { }
    if (seq !== __acctRenderSeq) return;

    const username = user.username || 'DemoUser';
    const email = user.email || 'demo@arixbyte.com';
    const initial = (username.charAt(0) || 'D').toUpperCase();
    const savedAvatar = localStorage.getItem('apparatus_avatar_data') || '';

    let bodyHtml = '';
    if (currentPath === '/account/api') {
      bodyHtml = `
        <div class="dz-acct-head">
          <div>
            <h1>API credentials</h1>
            <p>Keys that let a program act on this account through the client API.</p>
          </div>
          <button type="button" class="dz-acct-cta-btn" id="dz-acct-new-api-btn">
            <i class="ri-add-line"></i> New key
          </button>
        </div>
        <div id="dz-acct-api-secret-banner" style="display:none; margin-bottom:1.15rem;" class="dz-acct-card"></div>
        <div id="dz-acct-api-container">
          <div class="dz-acct-empty">
            <div class="dz-acct-empty-icon"><i class="ri-key-2-line"></i></div>
            <h3>Loading API keys...</h3>
            <p>Checking credentials for this account.</p>
          </div>
        </div>
      `;
    } else if (currentPath === '/account/ssh') {
      bodyHtml = `
        <div class="dz-acct-head">
          <div>
            <h1>SSH keys</h1>
            <p>Public keys that may sign in to this account over SFTP, instead of a password.</p>
          </div>
          <button type="button" class="dz-acct-cta-btn" id="dz-acct-new-ssh-btn">
            <i class="ri-add-line"></i> Add key
          </button>
        </div>
        <div id="dz-acct-ssh-container">
          <div class="dz-acct-empty">
            <div class="dz-acct-empty-icon"><i class="ri-key-line"></i></div>
            <h3>Loading SSH keys...</h3>
            <p>Checking public keys for this account.</p>
          </div>
        </div>
      `;
    } else if (currentPath === '/account/activity') {
      bodyHtml = `
        <div class="dz-acct-head">
          <div>
            <h1>Activity</h1>
            <p>Everything done with this account, and where it was done from.</p>
          </div>
        </div>
        <div id="dz-acct-activity-container">
          <div class="dz-acct-empty">
            <div class="dz-acct-empty-icon"><i class="ri-line-chart-line"></i></div>
            <h3>Loading activity...</h3>
            <p>Fetching account activity history.</p>
          </div>
        </div>
      `;
    } else {
      const twoFaOn = !!user.use_totp;
      bodyHtml = `
        <div class="dz-acct-head">
          <div>
            <h1>Account</h1>
            <p>Your sign-in details, and what protects them.</p>
          </div>
        </div>

        <div class="dz-acct-card">
          <h2 class="dz-acct-card-title">Your picture</h2>
          <p class="dz-acct-card-sub">Upload a picture of your own, or keep the one the panel works out for you.</p>
          <div class="dz-acct-avatar-row">
            <div class="dz-acct-avatar-circle" id="dz-acct-avatar-preview">
              ${savedAvatar ? '<img src="' + escHtml(savedAvatar) + '" alt="Avatar">' : escHtml(initial)}
            </div>
            <div>
              <input type="file" id="dz-acct-avatar-input" accept="image/png,image/jpeg,image/gif,image/webp" style="display:none;">
              <button type="button" class="dz-acct-file-btn" id="dz-acct-choose-pic-btn">
                <i class="ri-image-add-line"></i> Choose a picture
              </button>
              <p class="dz-acct-hint">PNG, JPG, GIF or WebP, up to 3 MB. It is cut square and scaled down to 256 pixels.</p>
            </div>
          </div>
          <div class="dz-acct-card-actions">
            <button type="button" class="dz-acct-save-btn" id="dz-acct-save-pic-btn">Save</button>
          </div>
        </div>

        <form class="dz-acct-card" id="dz-acct-email-form">
          <input type="text" name="username" value="${escHtml(username)}" autocomplete="username" style="display:none;" aria-hidden="true" tabindex="-1" />
          <h2 class="dz-acct-card-title">Email address</h2>
          <p class="dz-acct-card-sub">Where the panel writes to you, and how you sign in.</p>
          <div class="dz-acct-form-grid-2">
            <div class="dz-acct-field">
              <label for="dz-acct-email-input">Email address</label>
              <div class="dz-acct-input-wrap">
                <span class="dz-acct-input-icon"><i class="ri-at-line"></i></span>
                <input type="email" id="dz-acct-email-input" class="dz-acct-input" value="${escHtml(email)}" required autocomplete="email" />
              </div>
            </div>
            <div class="dz-acct-field">
              <label for="dz-acct-email-pass">Current password</label>
              <div class="dz-acct-input-wrap">
                <span class="dz-acct-input-icon"><i class="ri-key-2-line"></i></span>
                <input type="password" id="dz-acct-email-pass" class="dz-acct-input" required autocomplete="current-password" />
                <button type="button" class="dz-acct-eye-btn" data-target="dz-acct-email-pass" aria-label="Show password"><i class="ri-eye-line"></i></button>
              </div>
            </div>
          </div>
          <div class="dz-acct-card-actions">
            <button type="submit" class="dz-acct-save-btn">Save</button>
          </div>
        </form>

        <form class="dz-acct-card" id="dz-acct-pass-form">
          <input type="text" name="username" value="${escHtml(username)}" autocomplete="username" style="display:none;" aria-hidden="true" tabindex="-1" />
          <h2 class="dz-acct-card-title">Password</h2>
          <p class="dz-acct-card-sub">At least 8 characters, and not one you use anywhere else. Changing it signs out every other session.</p>
          <div class="dz-acct-form-grid-2">
            <div class="dz-acct-field">
              <label for="dz-acct-cur-pass">Current password</label>
              <div class="dz-acct-input-wrap">
                <span class="dz-acct-input-icon"><i class="ri-key-2-line"></i></span>
                <input type="password" id="dz-acct-cur-pass" class="dz-acct-input" required autocomplete="current-password" />
                <button type="button" class="dz-acct-eye-btn" data-target="dz-acct-cur-pass" aria-label="Show password"><i class="ri-eye-line"></i></button>
              </div>
            </div>
            <div class="dz-acct-field">
              <label for="dz-acct-new-pass">New password</label>
              <div class="dz-acct-input-wrap">
                <input type="password" id="dz-acct-new-pass" class="dz-acct-input no-left-icon" minlength="8" required autocomplete="new-password" />
                <button type="button" class="dz-acct-eye-btn" data-target="dz-acct-new-pass" aria-label="Show password"><i class="ri-eye-line"></i></button>
              </div>
            </div>
          </div>
          <div class="dz-acct-form-grid-2" style="margin-top: 0.9rem;">
            <div class="dz-acct-field">
              <label for="dz-acct-conf-pass">Confirm new password</label>
              <div class="dz-acct-input-wrap">
                <input type="password" id="dz-acct-conf-pass" class="dz-acct-input no-left-icon" minlength="8" required autocomplete="new-password" />
                <button type="button" class="dz-acct-eye-btn" data-target="dz-acct-conf-pass" aria-label="Show password"><i class="ri-eye-line"></i></button>
              </div>
            </div>
          </div>
          <div class="dz-acct-card-actions">
            <button type="submit" class="dz-acct-save-btn">Update password</button>
          </div>
        </form>

        <div class="dz-acct-card">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:1rem; flex-wrap:wrap;">
            <div>
              <div style="display:flex; align-items:center; gap:0.55rem;">
                <h2 class="dz-acct-card-title">Two-step verification</h2>
                <span class="dz-acct-badge-pill ${twoFaOn ? 'on' : 'off'}" id="dz-acct-2fa-badge">${twoFaOn ? 'ON' : 'OFF'}</span>
              </div>
              <p class="dz-acct-card-sub" style="margin-bottom:0;">A code from an authenticator app, asked for alongside your password. It is the single most useful thing you can turn on here.</p>
            </div>
            <div>
              <button type="button" class="dz-acct-save-btn" id="dz-acct-toggle-2fa-btn"><i class="ri-shield-check-line" style="margin-right:0.35rem;"></i>${twoFaOn ? 'Turn off' : 'Turn on'}</button>
            </div>
          </div>
        </div>

        <div class="dz-acct-card">
          <h2 class="dz-acct-card-title">Sign-in providers</h2>
          <p class="dz-acct-card-sub">Link an account to sign in with it instead of your password. Two-step verification still applies.</p>
          <div class="dz-acct-provider-row">
            <div class="dz-acct-provider-left">
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" style="flex-shrink:0;"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/></svg>
              <div>
                <div class="dz-acct-provider-name">Google</div>
                <div class="dz-acct-provider-sub">${escHtml(email || 'Not linked')}</div>
              </div>
            </div>
            <button type="button" class="dz-acct-details-btn dz-acct-provider-btn" data-provider="Google"><i class="ri-links-line"></i> Unlink</button>
          </div>
          <div class="dz-acct-provider-row">
            <div class="dz-acct-provider-left">
              <i class="ri-discord-fill" style="font-size:1.25rem; color:#5865F2; flex-shrink:0;"></i>
              <div>
                <div class="dz-acct-provider-name">Discord</div>
                <div class="dz-acct-provider-sub">Not linked</div>
              </div>
            </div>
            <button type="button" class="dz-acct-details-btn dz-acct-provider-btn" data-provider="Discord"><i class="ri-links-line"></i> Link</button>
          </div>
          <p class="dz-acct-hint" style="margin:0.65rem 0 0 0;">An account that is your only way in cannot be unlinked. Set a password with Forgot password on the sign-in page, or link another provider first.</p>
        </div>
      `;
    }

    view.innerHTML = `
      <div class="dz-acct-shell">
        ${buildPanelTopbarMarkup('acct')}
        <div style="flex:1;">${bodyHtml}</div>
        ${buildPanelFooterMarkup()}
      </div>
    `;

    wirePanelTopbarEvents(view, 'acct');
    initAcctEyeButtons(view);

    if (currentPath === '/account/api') {
      wireAccountApiPage(view);
    } else if (currentPath === '/account/ssh') {
      wireAccountSshPage(view);
    } else if (currentPath === '/account/activity') {
      wireAccountActivityPage(view, username, initial);
    } else {
      wireAccountOverviewPage(view, initial);
    }
  }

  function wireAccountOverviewPage(view, initial) {
    let pendingAvatar = localStorage.getItem('apparatus_avatar_data') || '';
    const picBtn = view.querySelector('#dz-acct-choose-pic-btn');
    const picInput = view.querySelector('#dz-acct-avatar-input');
    const preview = view.querySelector('#dz-acct-avatar-preview');
    const savePicBtn = view.querySelector('#dz-acct-save-pic-btn');

    if (picBtn && picInput) {
      picBtn.addEventListener('click', function () { picInput.click(); });
      picInput.addEventListener('change', function () {
        const file = picInput.files && picInput.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function (ev) {
          pendingAvatar = String(ev.target.result || '');
          if (preview && pendingAvatar) {
            preview.innerHTML = '<img src="' + escHtml(pendingAvatar) + '" alt="Avatar">';
          }
        };
        reader.readAsDataURL(file);
      });
    }
    if (savePicBtn) {
      savePicBtn.addEventListener('click', function () {
        if (pendingAvatar) {
          localStorage.setItem('apparatus_avatar_data', pendingAvatar);
          const sbAvatar = document.querySelector('.apparatus-sidebar-avatar');
          if (sbAvatar) sbAvatar.innerHTML = '<img src="' + escHtml(pendingAvatar) + '" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">';
          showToast('success', 'Picture Saved', 'Your profile picture has been updated.', true);
        } else {
          if (preview) preview.textContent = initial;
          showToast('info', 'Profile Picture', 'Keeping default initial avatar.', true);
        }
      });
    }

    const emailForm = view.querySelector('#dz-acct-email-form');
    if (emailForm) {
      emailForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        const emailVal = (document.getElementById('dz-acct-email-input').value || '').trim();
        const passVal = document.getElementById('dz-acct-email-pass').value || '';
        try {
          const resp = await fetch('/api/client/account/email', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-CSRF-TOKEN': getCsrfToken() },
            body: JSON.stringify({ email: emailVal, password: passVal })
          });
          const data = await resp.json().catch(function () { return {}; });
          if (resp.ok) {
            if (window.PterodactylUser) window.PterodactylUser.email = emailVal;
            const sbEmail = document.querySelector('.apparatus-sidebar-user-email');
            if (sbEmail) sbEmail.textContent = emailVal;
            document.getElementById('dz-acct-email-pass').value = '';
            showToast('success', 'Email Updated', 'Your email address has been changed to ' + emailVal + '.', true);
          } else {
            const msg = (data.errors && data.errors[0] && data.errors[0].detail) || 'Could not update email.';
            showToast('error', 'Update Failed', msg, true);
          }
        } catch (err) {
          showToast('error', 'Network Error', 'Unable to update email address.', true);
        }
      });
    }

    const passForm = view.querySelector('#dz-acct-pass-form');
    if (passForm) {
      passForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        const curPass = document.getElementById('dz-acct-cur-pass').value || '';
        const newPass = document.getElementById('dz-acct-new-pass').value || '';
        const confPass = document.getElementById('dz-acct-conf-pass').value || '';
        if (newPass !== confPass) {
          showToast('error', 'Mismatch', 'New password and confirmation do not match.', true);
          return;
        }
        try {
          const resp = await fetch('/api/client/account/password', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-CSRF-TOKEN': getCsrfToken() },
            body: JSON.stringify({ current_password: curPass, password: newPass, password_confirmation: confPass })
          });
          const data = await resp.json().catch(function () { return {}; });
          if (resp.ok) {
            document.getElementById('dz-acct-cur-pass').value = '';
            document.getElementById('dz-acct-new-pass').value = '';
            document.getElementById('dz-acct-conf-pass').value = '';
            showToast('success', 'Password Updated', 'Your account password has been changed.', true);
          } else {
            const msg = (data.errors && data.errors[0] && data.errors[0].detail) || 'Could not update password.';
            showToast('error', 'Update Failed', msg, true);
          }
        } catch (err) {
          showToast('error', 'Network Error', 'Unable to update password.', true);
        }
      });
    }

    view.querySelectorAll('.dz-acct-provider-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const provider = btn.getAttribute('data-provider') || 'Provider';
        if (typeof showToast === 'function') {
          showToast('info', provider + ' OAuth', 'Configure ' + provider + ' OAuth credentials on your panel to link or unlink accounts.');
        }
      });
    });
    const tfaBtn = view.querySelector('#dz-acct-toggle-2fa-btn');
    const tfaBadge = view.querySelector('#dz-acct-2fa-badge');
    if (tfaBtn && tfaBadge) {
      tfaBtn.addEventListener('click', async function () {
        const isEnabled = tfaBadge.classList.contains('on');
        try {
          const resp = await fetch('/api/client/account/two-factor', {
            method: isEnabled ? 'DELETE' : 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-CSRF-TOKEN': getCsrfToken() }
          });
          if (resp.ok) {
            const nextState = !isEnabled;
            tfaBadge.className = 'dz-acct-badge-pill ' + (nextState ? 'on' : 'off');
            tfaBadge.textContent = nextState ? 'ON' : 'OFF';
            tfaBtn.innerHTML = '<i class="ri-shield-check-line" style="margin-right:0.35rem;"></i>' + (nextState ? 'Turn off' : 'Turn on');
            if (window.PterodactylUser) window.PterodactylUser.use_totp = nextState;
            showToast('success', '2FA Updated', 'Two-factor authentication has been ' + (nextState ? 'enabled.' : 'disabled.'), true);
          }
        } catch (err) {
          showToast('error', 'Error', 'Failed to update 2FA settings.', true);
        }
      });
    }
  }

  async function wireAccountApiPage(view) {
    const container = view.querySelector('#dz-acct-api-container');
    const banner = view.querySelector('#dz-acct-api-secret-banner');
    async function refresh() {
      try {
        const res = await fetch('/api/client/account/api-keys', { headers: { Accept: 'application/json' } });
        const json = res.ok ? await res.json() : { data: [] };
        const keys = json.data || [];
        if (!keys.length) {
          container.innerHTML = `
            <div class="dz-acct-empty">
              <div class="dz-acct-empty-icon"><i class="ri-key-2-line"></i></div>
              <h3>No API keys</h3>
              <p>Create one to use the client API from a script, a bot or another panel.</p>
            </div>
          `;
          return;
        }
        container.innerHTML = '<div class="dz-acct-list-card">' + keys.map(function (k) {
          const a = k.attributes || {};
          const ips = (a.allowed_ips && a.allowed_ips.length) ? a.allowed_ips.join(', ') : 'Any IP';
          return `
            <div class="dz-acct-row">
              <div>
                <div class="dz-acct-act-user">${escHtml(a.description || 'API Key')}</div>
                <div class="dz-acct-act-meta" style="margin-top:4px;"><code>${escHtml(a.identifier)}</code> &bull; Allowed: ${escHtml(ips)} &bull; Created ${timeAgo(a.created_at)}</div>
              </div>
              <button type="button" class="dz-acct-del-btn" data-del-api="${escHtml(a.identifier)}">Revoke</button>
            </div>
          `;
        }).join('') + '</div>';

        container.querySelectorAll('[data-del-api]').forEach(function (btn) {
          btn.addEventListener('click', async function () {
            const id = btn.getAttribute('data-del-api');
            const r = await fetch('/api/client/account/api-keys/' + encodeURIComponent(id), {
              method: 'DELETE',
              headers: { Accept: 'application/json', 'X-CSRF-TOKEN': getCsrfToken() }
            });
            if (r.ok) {
              showToast('info', 'API Key Revoked', 'API key ' + id + ' was deleted.', true);
              refresh();
            }
          });
        });
      } catch (e) { }
    }
    refresh();

    const newBtn = view.querySelector('#dz-acct-new-api-btn');
    if (newBtn) {
      newBtn.addEventListener('click', function () {
        const bd = document.createElement('div');
        bd.className = 'dz-acct-modal-backdrop';
        bd.innerHTML = `
          <form class="dz-acct-modal" id="dz-acct-api-modal-form">
            <h3>Create API key</h3>
            <p>Generate a personal token to authenticate client API scripts.</p>
            <div class="dz-acct-field" style="margin-bottom:0.9rem;">
              <label for="dz-api-desc">Description</label>
              <input type="text" id="dz-api-desc" class="dz-acct-input no-left-icon" placeholder="e.g. Billing sync bot" required />
            </div>
            <div class="dz-acct-field">
              <label for="dz-api-ips">Allowed IPs (optional, one per line)</label>
              <textarea id="dz-api-ips" class="dz-acct-textarea" placeholder="Leave blank to allow any IP address"></textarea>
            </div>
            <div class="dz-acct-card-actions" style="gap:0.6rem;">
              <button type="button" class="dz-acct-file-btn" id="dz-api-cancel">Cancel</button>
              <button type="submit" class="dz-acct-save-btn">Create</button>
            </div>
          </form>
        `;
        document.body.appendChild(bd);
        bd.querySelector('#dz-api-cancel').addEventListener('click', function () { bd.remove(); });
        bd.addEventListener('click', function (e) { if (e.target === bd) bd.remove(); });
        bd.querySelector('#dz-acct-api-modal-form').addEventListener('submit', async function (e) {
          e.preventDefault();
          const desc = (document.getElementById('dz-api-desc').value || '').trim();
          const rawIps = (document.getElementById('dz-api-ips').value || '').split(/[\n,]+/).map(function (s) { return s.trim(); }).filter(Boolean);
          const resp = await fetch('/api/client/account/api-keys', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-CSRF-TOKEN': getCsrfToken() },
            body: JSON.stringify({ description: desc, allowed_ips: rawIps })
          });
          const data = await resp.json().catch(function () { return {}; });
          if (resp.ok) {
            bd.remove();
            const token = (data.meta && data.meta.secret_token) || (data.attributes && data.attributes.identifier) || '';
            if (banner && token) {
              banner.style.display = 'block';
              banner.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;"><div><strong style="color:#4ade80;">New API Token Created</strong><div style="font-size:0.8rem;color:rgba(226,232,240,0.65);margin-top:3px;">Copy and store this token now: <code>' + escHtml(token) + '</code></div></div><button type="button" class="dz-acct-save-btn" id="dz-copy-api-sec">Copy Token</button></div>';
              const cpy = banner.querySelector('#dz-copy-api-sec');
              if (cpy) cpy.addEventListener('click', function () { if (navigator.clipboard) navigator.clipboard.writeText(token); showToast('success', 'Copied', 'API token copied to clipboard.', true); });
            }
            showToast('success', 'API Key Created', 'Created API credential "' + desc + '".', true);
            refresh();
          } else {
            showToast('error', 'Failed', (data.errors && data.errors[0] && data.errors[0].detail) || 'Could not create API key.', true);
          }
        });
      });
    }
  }

  async function wireAccountSshPage(view) {
    const container = view.querySelector('#dz-acct-ssh-container');
    async function refresh() {
      try {
        const res = await fetch('/api/client/account/ssh-keys', { headers: { Accept: 'application/json' } });
        const json = res.ok ? await res.json() : { data: [] };
        const keys = json.data || [];
        if (!keys.length) {
          container.innerHTML = `
            <div class="dz-acct-empty">
              <div class="dz-acct-empty-icon"><i class="ri-key-line"></i></div>
              <h3>No SSH keys</h3>
              <p>Add your public key to connect over SFTP without typing a password.</p>
            </div>
          `;
          return;
        }
        container.innerHTML = '<div class="dz-acct-list-card">' + keys.map(function (k) {
          const a = k.attributes || {};
          return `
            <div class="dz-acct-row">
              <div>
                <div class="dz-acct-act-user">${escHtml(a.name || 'SSH Key')}</div>
                <div class="dz-acct-act-meta" style="margin-top:4px;"><code>${escHtml(a.fingerprint)}</code> &bull; Added ${timeAgo(a.created_at)}</div>
              </div>
              <button type="button" class="dz-acct-del-btn" data-del-ssh="${escHtml(a.fingerprint)}">Delete</button>
            </div>
          `;
        }).join('') + '</div>';

        container.querySelectorAll('[data-del-ssh]').forEach(function (btn) {
          btn.addEventListener('click', async function () {
            const fp = btn.getAttribute('data-del-ssh');
            const r = await fetch('/api/client/account/ssh-keys/remove', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-CSRF-TOKEN': getCsrfToken() },
              body: JSON.stringify({ fingerprint: fp })
            });
            if (r.ok) {
              showToast('info', 'SSH Key Removed', 'Public key removed from your account.', true);
              refresh();
            }
          });
        });
      } catch (e) { }
    }
    refresh();

    const newBtn = view.querySelector('#dz-acct-new-ssh-btn');
    if (newBtn) {
      newBtn.addEventListener('click', function () {
        const bd = document.createElement('div');
        bd.className = 'dz-acct-modal-backdrop';
        bd.innerHTML = `
          <form class="dz-acct-modal" id="dz-acct-ssh-modal-form">
            <h3>Add SSH key</h3>
            <p>Connect securely over SFTP without entering a password.</p>
            <div class="dz-acct-field" style="margin-bottom:0.9rem;">
              <label for="dz-ssh-name">SSH Key Name</label>
              <input type="text" id="dz-ssh-name" class="dz-acct-input no-left-icon" placeholder="e.g. Workstation Laptop" required />
            </div>
            <div class="dz-acct-field">
              <label for="dz-ssh-pub">Public Key</label>
              <textarea id="dz-ssh-pub" class="dz-acct-textarea" placeholder="ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAA..." required></textarea>
            </div>
            <div class="dz-acct-card-actions" style="gap:0.6rem;">
              <button type="button" class="dz-acct-file-btn" id="dz-ssh-cancel">Cancel</button>
              <button type="submit" class="dz-acct-save-btn">Add key</button>
            </div>
          </form>
        `;
        document.body.appendChild(bd);
        bd.querySelector('#dz-ssh-cancel').addEventListener('click', function () { bd.remove(); });
        bd.addEventListener('click', function (e) { if (e.target === bd) bd.remove(); });
        bd.querySelector('#dz-acct-ssh-modal-form').addEventListener('submit', async function (e) {
          e.preventDefault();
          const name = (document.getElementById('dz-ssh-name').value || '').trim();
          const pub = (document.getElementById('dz-ssh-pub').value || '').trim();
          const resp = await fetch('/api/client/account/ssh-keys', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-CSRF-TOKEN': getCsrfToken() },
            body: JSON.stringify({ name: name, public_key: pub })
          });
          const data = await resp.json().catch(function () { return {}; });
          if (resp.ok) {
            bd.remove();
            showToast('success', 'SSH Key Added', 'Public key "' + name + '" saved.', true);
            refresh();
          } else {
            showToast('error', 'Failed', (data.errors && data.errors[0] && data.errors[0].detail) || 'Could not add SSH key.', true);
          }
        });
      });
    }
  }

  async function wireAccountActivityPage(view, username, initial) {
    const container = view.querySelector('#dz-acct-activity-container');
    const eventDescs = {
      'auth:success': 'Logged in',
      'auth:register': 'Created this account',
      'server:power.start': 'Started server instance',
      'server:backup.create': 'Created server backup',
      'user:account.email-changed': 'Updated account email address',
      'user:account.password-changed': 'Updated account password',
      'user:two-factor.create': 'Enabled two-factor authentication',
      'user:two-factor.delete': 'Disabled two-factor authentication',
      'user:api-key.create': 'Created a client API key',
      'user:api-key.delete': 'Revoked a client API key',
      'user:ssh-key.create': 'Added an SSH public key',
      'user:ssh-key.delete': 'Removed an SSH public key'
    };
    try {
      const res = await fetch('/api/client/account/activity', { headers: { Accept: 'application/json' } });
      const json = res.ok ? await res.json() : { data: [] };
      const logs = json.data || [];
      if (!logs.length) {
        container.innerHTML = `
          <div class="dz-acct-empty">
            <div class="dz-acct-empty-icon"><i class="ri-history-line"></i></div>
            <h3>No recent activity</h3>
            <p>Account sign-ins and configuration updates will appear here.</p>
          </div>
        `;
        return;
      }
      container.innerHTML = '<div class="dz-acct-list-card">' + logs.map(function (item, idx) {
        const a = item.attributes || {};
        const ev = a.event || 'activity';
        const desc = eventDescs[ev] || formatEventName(ev);
        const ip = a.ip || '127.0.0.1';
        const props = JSON.stringify(a.properties || { ip: ip, event: ev, timestamp: a.timestamp }, null, 2);
        return `
          <div>
            <div class="dz-acct-row">
              <div class="dz-acct-row-left">
                <div class="dz-acct-act-avatar">${escHtml(initial)}</div>
                <div>
                  <div class="dz-acct-act-head">
                    <span class="dz-acct-act-user">${escHtml(username)}</span>
                    <span class="dz-acct-act-event">${escHtml(ev)}</span>
                    <i class="ri-computer-line" style="color:rgba(226,232,240,0.45);font-size:0.85rem;"></i>
                  </div>
                  <div class="dz-acct-act-desc">${escHtml(desc)}</div>
                  <div class="dz-acct-act-meta">${escHtml(ip)} &bull; ${escHtml(timeAgo(a.timestamp))}</div>
                </div>
              </div>
              <button type="button" class="dz-acct-details-btn" data-act-toggle="${idx}">
                <i class="ri-code-s-slash-line"></i> Details <i class="ri-arrow-down-s-line"></i>
              </button>
            </div>
            <div class="dz-acct-details-drawer" id="dz-acct-drawer-${idx}" style="display:none;">
              <pre class="dz-acct-details-pre">${escHtml(props)}</pre>
            </div>
          </div>
        `;
      }).join('') + '</div>';

      container.querySelectorAll('[data-act-toggle]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const idx = btn.getAttribute('data-act-toggle');
          const drawer = document.getElementById('dz-acct-drawer-' + idx);
          if (drawer) drawer.style.display = drawer.style.display === 'none' ? 'block' : 'none';
        });
      });
    } catch (e) { }
  }

  // Initialize the Dedicated Resource Allocation View
  function initResourceView() {
    let resView = document.getElementById('apparatus-resource-view');
    if (resView) return;

    resView = document.createElement('div');
    resView.id = 'apparatus-resource-view';
    resView.className = 'apparatus-resource-view';
    resView.style.display = 'none';

    resView.innerHTML = `
      <div class="apparatus-dashboard-container">
        
        <!-- Top Resource Header -->
        <div class="apparatus-card apparatus-resource-header-card">
          <div class="apparatus-resource-header-left">
            <div class="apparatus-resource-breadcrumbs">
              <a href="/" class="apparatus-breadcrumb-link" id="apparatus-res-back-btn">
                <i class="ri-arrow-left-s-line"></i> Dashboard
              </a>
              <span class="apparatus-breadcrumb-sep">/</span>
              <span class="apparatus-breadcrumb-current">Resources</span>
            </div>
            <h1 class="apparatus-resource-main-title">
              <i class="ri-cpu-line" style="color: rgba(226, 232, 240, 0.78);"></i> Allocated Resources
            </h1>
            <p class="apparatus-resource-subtitle">
              Overview of your dedicated Game Server and Cloud VPS computing limits.
            </p>
          </div>

          <div class="apparatus-resource-header-right">
            <a href="/" class="apparatus-btn apparatus-btn-glass" id="apparatus-res-back-btn-2">
              <i class="ri-dashboard-line"></i> Back to Dashboard
            </a>
          </div>
        </div>

        <!-- Quick Overview Stats Ribbon -->
        <div class="apparatus-resource-overview-ribbon">
          <div class="apparatus-resource-stat-tile">
            <div class="apparatus-res-stat-icon" style="background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.09); color: rgba(226, 232, 240, 0.78);">
              <i class="ri-gamepad-line"></i>
            </div>
            <div class="apparatus-res-stat-body">
              <span class="apparatus-res-stat-label">Game Server Slots</span>
              <span class="apparatus-res-stat-val" id="res-val-server-slots">0 Slots</span>
            </div>
          </div>

          <div class="apparatus-resource-stat-tile">
            <div class="apparatus-res-stat-icon" style="background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.09); color: rgba(226, 232, 240, 0.78);">
              <i class="ri-hard-drive-3-line"></i>
            </div>
            <div class="apparatus-res-stat-body">
              <span class="apparatus-res-stat-label">Cloud VPS Slots</span>
              <span class="apparatus-res-stat-val" id="res-val-vps-slots">0 Slots</span>
            </div>
          </div>

          <div class="apparatus-resource-stat-tile">
            <div class="apparatus-res-stat-icon" style="background: rgba(52, 211, 153, 0.12); color: #34d399;">
              <i class="ri-shield-check-line"></i>
            </div>
            <div class="apparatus-res-stat-body">
              <span class="apparatus-res-stat-label">Allocation Status</span>
              <span class="apparatus-res-stat-val" style="color: #34d399;">Active • Verified</span>
            </div>
          </div>
        </div>

        <!-- Live Resource Usage Gauges (Used vs Allocated) -->
        <div class="apparatus-card apparatus-resource-card apparatus-res-gauges-card">
          <div class="apparatus-card-header apparatus-res-card-header">
            <div class="apparatus-res-card-title-group">
              <div class="apparatus-res-badge-icon" style="background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.09); color: rgba(226, 232, 240, 0.78);">
                <i class="ri-pulse-line"></i>
              </div>
              <div>
                <h2 class="apparatus-card-title">Live Resource Utilization</h2>
                <span class="apparatus-res-card-sub">Real-time quota consumption across active instances</span>
              </div>
            </div>
          </div>

          <div class="apparatus-res-gauges-grid">
            <!-- Gauge 1: RAM -->
            <div class="apparatus-res-gauge-tile">
              <div class="apparatus-res-gauge-head">
                <span class="apparatus-res-gauge-title"><i class="ri-database-2-line" style="color: rgba(226, 232, 240, 0.78);"></i> Memory (RAM)</span>
                <span class="apparatus-res-gauge-val" id="res-gauge-ram-text">0 MB / 0 MB (0%)</span>
              </div>
              <div class="apparatus-progress-track">
                <div class="apparatus-progress-bar apparatus-progress-ram" id="res-gauge-ram-bar" style="width: 0%;"></div>
              </div>
            </div>

            <!-- Gauge 2: CPU Compute -->
            <div class="apparatus-res-gauge-tile">
              <div class="apparatus-res-gauge-head">
                <span class="apparatus-res-gauge-title"><i class="ri-cpu-line" style="color: rgba(226, 232, 240, 0.78);"></i> CPU Compute</span>
                <span class="apparatus-res-gauge-val" id="res-gauge-cpu-text">0% / 0% In Use</span>
              </div>
              <div class="apparatus-progress-track">
                <div class="apparatus-progress-bar apparatus-progress-cpu" id="res-gauge-cpu-bar" style="width: 0%;"></div>
              </div>
            </div>

            <!-- Gauge 3: Disk Storage -->
            <div class="apparatus-res-gauge-tile">
              <div class="apparatus-res-gauge-head">
                <span class="apparatus-res-gauge-title"><i class="ri-hard-drive-2-line" style="color: #34d399;"></i> NVMe Storage</span>
                <span class="apparatus-res-gauge-val" id="res-gauge-disk-text">0 GB / 0 GB Used</span>
              </div>
              <div class="apparatus-progress-track">
                <div class="apparatus-progress-bar apparatus-progress-disk" id="res-gauge-disk-bar" style="width: 0%;"></div>
              </div>
            </div>

            <!-- Gauge 4: Ports & Allocations -->
            <div class="apparatus-res-gauge-tile">
              <div class="apparatus-res-gauge-head">
                <span class="apparatus-res-gauge-title"><i class="ri-share-network-line" style="color: #fbbf24;"></i> Allocations &amp; Ports</span>
                <span class="apparatus-res-gauge-val" id="res-gauge-ports-text">0 / 0 Assigned</span>
              </div>
              <div class="apparatus-progress-track">
                <div class="apparatus-progress-bar apparatus-progress-ports" id="res-gauge-ports-bar" style="width: 0%;"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Two-Column Main Resource Grid -->
        <div class="apparatus-resource-grid">

          <!-- Column 1: Server Resources -->
          <div class="apparatus-card apparatus-resource-card">
            <div class="apparatus-card-header apparatus-res-card-header">
              <div class="apparatus-res-card-title-group">
                <div class="apparatus-res-badge-icon" style="background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.09); color: rgba(226, 232, 240, 0.78);">
                  <i class="ri-gamepad-line"></i>
                </div>
                <div>
                  <h2 class="apparatus-card-title">Server Resources</h2>
                  <span class="apparatus-res-card-sub">Pterodactyl Game Server Allocation</span>
                </div>
              </div>
            </div>

            <div class="apparatus-res-items-list">
              
              <!-- SERVER SLOTS -->
              <div class="apparatus-res-row">
                <div class="apparatus-res-row-left">
                  <div class="apparatus-res-row-icon"><i class="ri-server-line"></i></div>
                  <div class="apparatus-res-row-info">
                    <span class="apparatus-res-row-title">SERVER SLOTS</span>
                    <span class="apparatus-res-row-desc">Total deployable game servers</span>
                  </div>
                </div>
                <div class="apparatus-res-row-right">
                  <span class="apparatus-res-badge-val" id="res-server-slots">0</span>
                </div>
              </div>

              <!-- ALLOCATED PROCESSOR -->
              <div class="apparatus-res-row">
                <div class="apparatus-res-row-left">
                  <div class="apparatus-res-row-icon"><i class="ri-cpu-line"></i></div>
                  <div class="apparatus-res-row-info">
                    <span class="apparatus-res-row-title">ALLOCATED PROCESSOR</span>
                    <span class="apparatus-res-row-desc">Compute architecture tier</span>
                  </div>
                </div>
                <div class="apparatus-res-row-right">
                  <span class="apparatus-res-badge-val" id="res-server-processor">0</span>
                </div>
              </div>

              <!-- RAM -->
              <div class="apparatus-res-row">
                <div class="apparatus-res-row-left">
                  <div class="apparatus-res-row-icon"><i class="ri-database-2-line"></i></div>
                  <div class="apparatus-res-row-info">
                    <span class="apparatus-res-row-title">RAM</span>
                    <span class="apparatus-res-row-desc">Allocated memory capacity</span>
                  </div>
                </div>
                <div class="apparatus-res-row-right">
                  <span class="apparatus-res-badge-val" id="res-server-ram">0 MB</span>
                </div>
              </div>

              <!-- CPU -->
              <div class="apparatus-res-row">
                <div class="apparatus-res-row-left">
                  <div class="apparatus-res-row-icon"><i class="ri-dashboard-3-line"></i></div>
                  <div class="apparatus-res-row-info">
                    <span class="apparatus-res-row-title">CPU</span>
                    <span class="apparatus-res-row-desc">Allocated processing limit</span>
                  </div>
                </div>
                <div class="apparatus-res-row-right">
                  <span class="apparatus-res-badge-val" id="res-server-cpu">0%</span>
                </div>
              </div>

              <!-- DISK -->
              <div class="apparatus-res-row">
                <div class="apparatus-res-row-left">
                  <div class="apparatus-res-row-icon"><i class="ri-hard-drive-line"></i></div>
                  <div class="apparatus-res-row-info">
                    <span class="apparatus-res-row-title">DISK</span>
                    <span class="apparatus-res-row-desc">Fast NVMe SSD storage</span>
                  </div>
                </div>
                <div class="apparatus-res-row-right">
                  <span class="apparatus-res-badge-val" id="res-server-disk">0 GB</span>
                </div>
              </div>

              <!-- ALLOCATION -->
              <div class="apparatus-res-row">
                <div class="apparatus-res-row-left">
                  <div class="apparatus-res-row-icon"><i class="ri-node-tree"></i></div>
                  <div class="apparatus-res-row-info">
                    <span class="apparatus-res-row-title">ALLOCATION</span>
                    <span class="apparatus-res-row-desc">Network IP allocation count</span>
                  </div>
                </div>
                <div class="apparatus-res-row-right">
                  <span class="apparatus-res-badge-val" id="res-server-allocation">0</span>
                </div>
              </div>

              <!-- PORTS -->
              <div class="apparatus-res-row">
                <div class="apparatus-res-row-left">
                  <div class="apparatus-res-row-icon"><i class="ri-router-line"></i></div>
                  <div class="apparatus-res-row-info">
                    <span class="apparatus-res-row-title">PORTS</span>
                    <span class="apparatus-res-row-desc">Assigned server ports</span>
                  </div>
                </div>
                <div class="apparatus-res-row-right">
                  <span class="apparatus-res-badge-val" id="res-server-ports">0</span>
                </div>
              </div>

              <!-- DATABASE -->
              <div class="apparatus-res-row">
                <div class="apparatus-res-row-left">
                  <div class="apparatus-res-row-icon"><i class="ri-database-line"></i></div>
                  <div class="apparatus-res-row-info">
                    <span class="apparatus-res-row-title">DATABASE</span>
                    <span class="apparatus-res-row-desc">MySQL database limit</span>
                  </div>
                </div>
                <div class="apparatus-res-row-right">
                  <span class="apparatus-res-badge-val" id="res-server-database">0</span>
                </div>
              </div>

              <!-- VALIDITY -->
              <div class="apparatus-res-row">
                <div class="apparatus-res-row-left">
                  <div class="apparatus-res-row-icon"><i class="ri-calendar-check-line"></i></div>
                  <div class="apparatus-res-row-info">
                    <span class="apparatus-res-row-title">VALIDITY</span>
                    <span class="apparatus-res-row-desc">Starts after activation of server</span>
                  </div>
                </div>
                <div class="apparatus-res-row-right">
                  <span class="apparatus-res-badge-val apparatus-res-badge-validity" id="res-server-validity">0 (after activation)</span>
                </div>
              </div>

            </div>

            <div class="apparatus-res-card-footer">
              <i class="ri-information-line"></i>
              <span>Game server resources are allocated and updated by administrators.</span>
            </div>
          </div>

          <!-- Column 2: Right Column (VPS Resources & Coins) -->
          <div class="apparatus-resource-col-right">

            <!-- Card 2: VPS Resources -->
            <div class="apparatus-card apparatus-resource-card">
              <div class="apparatus-card-header apparatus-res-card-header">
                <div class="apparatus-res-card-title-group">
                  <div class="apparatus-res-badge-icon" style="background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.09); color: rgba(226, 232, 240, 0.78);">
                    <i class="ri-hard-drive-3-line"></i>
                  </div>
                  <div>
                    <h2 class="apparatus-card-title">VPS Resources</h2>
                    <span class="apparatus-res-card-sub">Cloud KVM Virtual Private Server</span>
                  </div>
                </div>
              </div>

              <div class="apparatus-res-items-list">
                
                <!-- VPS SLOTS -->
                <div class="apparatus-res-row">
                  <div class="apparatus-res-row-left">
                    <div class="apparatus-res-row-icon"><i class="ri-server-line"></i></div>
                    <div class="apparatus-res-row-info">
                      <span class="apparatus-res-row-title">VPS SLOTS</span>
                      <span class="apparatus-res-row-desc">Total deployable VPS instances</span>
                    </div>
                  </div>
                  <div class="apparatus-res-row-right">
                    <span class="apparatus-res-badge-val" id="res-vps-slots">0</span>
                  </div>
                </div>

                <!-- ALLOCATED NODE -->
                <div class="apparatus-res-row">
                  <div class="apparatus-res-row-left">
                    <div class="apparatus-res-row-icon"><i class="ri-global-line"></i></div>
                    <div class="apparatus-res-row-info">
                      <span class="apparatus-res-row-title">ALLOCATED NODE</span>
                      <span class="apparatus-res-row-desc">Assigned hypervisor node</span>
                    </div>
                  </div>
                  <div class="apparatus-res-row-right">
                    <span class="apparatus-res-badge-val" id="res-vps-node">0</span>
                  </div>
                </div>

                <!-- RAM -->
                <div class="apparatus-res-row">
                  <div class="apparatus-res-row-left">
                    <div class="apparatus-res-row-icon"><i class="ri-database-2-line"></i></div>
                    <div class="apparatus-res-row-info">
                      <span class="apparatus-res-row-title">RAM</span>
                      <span class="apparatus-res-row-desc">Dedicated physical memory</span>
                    </div>
                  </div>
                  <div class="apparatus-res-row-right">
                    <span class="apparatus-res-badge-val" id="res-vps-ram">0 GB</span>
                  </div>
                </div>

                <!-- CPU -->
                <div class="apparatus-res-row">
                  <div class="apparatus-res-row-left">
                    <div class="apparatus-res-row-icon"><i class="ri-dashboard-3-line"></i></div>
                    <div class="apparatus-res-row-info">
                      <span class="apparatus-res-row-title">CPU</span>
                      <span class="apparatus-res-row-desc">Dedicated virtual CPU cores</span>
                    </div>
                  </div>
                  <div class="apparatus-res-row-right">
                    <span class="apparatus-res-badge-val" id="res-vps-cpu">0 vCPU</span>
                  </div>
                </div>

                <!-- DISK -->
                <div class="apparatus-res-row">
                  <div class="apparatus-res-row-left">
                    <div class="apparatus-res-row-icon"><i class="ri-hard-drive-line"></i></div>
                    <div class="apparatus-res-row-info">
                      <span class="apparatus-res-row-title">DISK</span>
                      <span class="apparatus-res-row-desc">Dedicated NVMe block storage</span>
                    </div>
                  </div>
                  <div class="apparatus-res-row-right">
                    <span class="apparatus-res-badge-val" id="res-vps-disk">0 GB</span>
                  </div>
                </div>

              </div>

              <div class="apparatus-res-card-footer">
                <i class="ri-information-line"></i>
                <span>Cloud VPS instances and node allocations are provisioned by administrators.</span>
              </div>
            </div>

            <!-- Card 3: Reward Points -->
            <div class="apparatus-card apparatus-resource-card apparatus-res-coins-card">
              <div class="apparatus-card-header apparatus-res-card-header">
                <div class="apparatus-res-card-title-group">
                  <div class="apparatus-res-badge-icon" style="background: rgba(251, 191, 36, 0.15); color: #fbbf24;">
                    <i class="ri-copper-coin-line"></i>
                  </div>
                  <div>
                    <h2 class="apparatus-card-title">Reward Points</h2>
                    <span class="apparatus-res-card-sub">Available Balance &amp; Earnings</span>
                  </div>
                </div>
              </div>

              <!-- Main Point Balance Box -->
              <div class="apparatus-res-coins-box">
                <div class="apparatus-res-coins-meta">
                  <span class="apparatus-res-coins-lbl">AVAILABLE POINTS</span>
                  <div class="apparatus-res-coins-num">
                    <span id="res-coin-count">0</span>
                    <span class="apparatus-res-points-unit">Points</span>
                  </div>
                </div>
              </div>

              <div class="apparatus-res-items-list">
                
                <!-- Referral Bonus -->
                <div class="apparatus-res-row">
                  <div class="apparatus-res-row-left">
                    <div class="apparatus-res-row-icon" style="color: #fbbf24;"><i class="ri-gift-2-line"></i></div>
                    <div class="apparatus-res-row-info">
                      <span class="apparatus-res-row-title">REFERRAL BONUS</span>
                      <span class="apparatus-res-row-desc">Earn per friend who registers with your code</span>
                    </div>
                  </div>
                  <div class="apparatus-res-row-right">
                    <span class="apparatus-res-badge-val" style="color: #fbbf24; border-color: rgba(251, 191, 36, 0.3);">+10 Points</span>
                  </div>
                </div>

                <!-- Daily Bonus -->
                <div class="apparatus-res-row">
                  <div class="apparatus-res-row-left">
                    <div class="apparatus-res-row-icon" style="color: rgba(255, 255, 255, 0.4);"><i class="ri-calendar-check-line"></i></div>
                    <div class="apparatus-res-row-info">
                      <span class="apparatus-res-row-title">DAILY BONUS</span>
                      <span class="apparatus-res-row-desc">Claim free bonus points every 24 hours</span>
                    </div>
                  </div>
                  <div class="apparatus-res-row-right">
                    <span class="apparatus-res-badge-val" style="color: rgba(255, 255, 255, 0.45); border-color: rgba(255, 255, 255, 0.15); background: rgba(255, 255, 255, 0.04);">NA</span>
                  </div>
                </div>

                <!-- Point Redemption -->
                <div class="apparatus-res-row">
                  <div class="apparatus-res-row-left">
                    <div class="apparatus-res-row-icon" style="color: rgba(226, 232, 240, 0.78);"><i class="ri-exchange-funds-line"></i></div>
                    <div class="apparatus-res-row-info">
                      <span class="apparatus-res-row-title">REDEMPTION</span>
                      <span class="apparatus-res-row-desc">Redeem points for RAM, CPU &amp; discounts</span>
                    </div>
                  </div>
                  <div class="apparatus-res-row-right">
                    <span class="apparatus-res-badge-val" style="color: rgba(226, 232, 240, 0.78); border-color: rgba(74, 222, 128, 0.28);">Available</span>
                  </div>
                </div>

              </div>

              <div class="apparatus-res-card-footer">
                <i class="ri-information-line"></i>
                <span>Points can be earned through daily logins and referrals to upgrade server limits.</span>
              </div>
            </div>

          </div>

        </div>

        ${buildPanelFooterMarkup()}
      </div>
    `;

    const app = document.getElementById('app') || document.body;
    const dash = document.getElementById('apparatus-dashboard-view');
    if (dash && dash.parentNode) {
      dash.parentNode.insertBefore(resView, dash.nextSibling);
    } else if (app) {
      app.appendChild(resView);
    }

    // Attach back buttons
    const backBtn1 = document.getElementById('apparatus-res-back-btn');
    const backBtn2 = document.getElementById('apparatus-res-back-btn-2');
    function goBackToDash(e) {
      e.preventDefault();
      if (window.location.pathname !== '/' || window.location.hash) {
        history.pushState(null, '', '/');
      }
      applyViewMode();
      smoothScrollToTop();
    }
    if (backBtn1) backBtn1.addEventListener('click', goBackToDash);
    if (backBtn2) backBtn2.addEventListener('click', goBackToDash);

    renderResourcePage();
  }

  // Initialize the Dedicated Cloud Store View (/store)
  function initStoreView() {
    let storeView = document.getElementById('apparatus-store-view');
    if (storeView) return;

    storeView = document.createElement('div');
    storeView.id = 'apparatus-store-view';
    storeView.className = 'apparatus-store-view';
    storeView.style.display = 'none';

    storeView.innerHTML = `
      <div class="apparatus-dashboard-container" style="padding-top: 1.75rem;">
        
        <!-- Top Store Header (with generous spacing & removed capsule) -->
        <div class="apparatus-card apparatus-resource-header-card" style="margin-bottom: 2rem;">
          <div class="apparatus-resource-header-left">
            <div class="apparatus-resource-breadcrumbs">
              <a href="/" class="apparatus-breadcrumb-link" id="apparatus-store-back-btn">
                <i class="ri-arrow-left-s-line"></i> Dashboard
              </a>
              <span class="apparatus-breadcrumb-sep">/</span>
              <span class="apparatus-breadcrumb-current">Store</span>
            </div>
            <h1 class="apparatus-resource-main-title">
              <i class="ri-store-2-line" style="color: rgba(226, 232, 240, 0.78);"></i> Cloud Store &amp; Server Addons
            </h1>
            <p class="apparatus-resource-subtitle">
              Expand your server capacity with instant RAM, CPU, NVMe Storage, and Backup slots using Points or Direct Recharge.
            </p>
          </div>

          <div class="apparatus-resource-header-right">
            <a href="/" class="apparatus-btn apparatus-btn-glass" id="apparatus-store-back-btn-2">
              <i class="ri-dashboard-line"></i> Back to Dashboard
            </a>
          </div>
        </div>

        <!-- Store Catalog: Adding Soon State -->
        <div class="apparatus-card" style="padding: 3.5rem 2rem; text-align: center; border-radius: 16px; background: radial-gradient(ellipse at center, rgba(56, 189, 248, 0.08), transparent 70%), rgba(22, 14, 34, 0.55); border: 1px solid rgba(255, 255, 255, 0.1); margin-bottom: 2rem;">
          <div style="width: 48px; height: 48px; margin: 0 auto 1rem auto; border-radius: 14px; background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.1); display: flex; align-items: center; justify-content: center; font-size: 1.35rem; color: rgba(226, 232, 240, 0.72);">
            <i class="ri-store-2-line"></i>
          </div>
          <h2 style="font-size: 1.6rem; font-weight: 800; color: #ffffff; margin: 0 0 0.5rem 0;">Adding Soon</h2>
          <p style="font-size: 0.95rem; color: rgba(255, 255, 255, 0.65); max-width: 520px; margin: 0 auto 1.5rem auto; line-height: 1.6;">
            We are configuring direct automated add-ons, RAM &amp; CPU upgrades, instant UPI payments, and storage expansions. Stay tuned!
          </p>
          <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
            <a href="/" class="apparatus-btn apparatus-btn-glass" id="apparatus-store-empty-dash-btn" style="padding: 0.7rem 1.4rem; border-radius: 10px; font-weight: 600; text-decoration: none; color: #ffffff;">
              <i class="ri-dashboard-line"></i> Back to Dashboard
            </a>
            <a href="https://discord.arixbyte.com" target="_blank" rel="noopener noreferrer" class="apparatus-btn apparatus-btn-primary" style="padding: 0.7rem 1.4rem; border-radius: 10px; font-weight: 600; text-decoration: none;">
              <i class="ri-discord-fill"></i> Contact Support / Discord
            </a>
          </div>
        </div>

        <!-- Bottom Actions & Support Bar -->
        <div class="apparatus-card" style="padding: 1.5rem 2rem; border-radius: 12px; background: rgba(22, 14, 34, 0.45); border: 1px solid rgba(255, 255, 255, 0.08); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
          <div style="display: flex; align-items: center; gap: 0.85rem;">
            <div style="width: 40px; height: 40px; border-radius: 8px; background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.1); display: flex; align-items: center; justify-content: center; font-size: 1.25rem; color: #cbd5e1;">
              <i class="ri-customer-service-2-line"></i>
            </div>
            <div>
              <div style="font-weight: 700; color: #ffffff; font-size: 0.95rem;">Need Custom Server Specs or Dedicated Hardware?</div>
              <div style="font-size: 0.82rem; color: rgba(255, 255, 255, 0.55);">Contact our infrastructure team on Discord for tailored enterprise solutions.</div>
            </div>
          </div>
          <div style="display: flex; gap: 0.75rem; align-items: center; flex-wrap: wrap;">
            <a href="/" class="apparatus-btn" id="apparatus-store-home-btn" style="padding: 0.6rem 1.25rem; border-radius: 8px; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.12); color: #ffffff; font-weight: 600; font-size: 0.85rem; display: inline-flex; align-items: center; gap: 0.45rem;">
              <i class="ri-arrow-left-line"></i> Back to Dashboard
            </a>
            <a href="https://discord.arixbyte.com" target="_blank" rel="noopener noreferrer" class="apparatus-btn" style="padding: 0.6rem 1.25rem; border-radius: 8px; background: rgba(88, 101, 242, 0.18); border: 1px solid rgba(88, 101, 242, 0.35); color: #c7d2fe; font-weight: 600; font-size: 0.85rem; display: inline-flex; align-items: center; gap: 0.45rem;">
              <i class="ri-discord-line"></i> Contact Support / Discord
            </a>
          </div>
        </div>

      </div>
    `;

    const hero = document.getElementById('apparatus-dashboard-view');
    if (hero && hero.parentNode) {
      hero.parentNode.insertBefore(storeView, hero.nextSibling);
    } else {
      document.body.appendChild(storeView);
    }

    function returnHome(e) {
      if (e) e.preventDefault();
      if (window.location.pathname !== '/' || window.location.hash) {
        history.pushState(null, '', '/');
      }
      applyViewMode();
      smoothScrollToTop();
    }

    const backBtn1 = storeView.querySelector('#apparatus-store-back-btn');
    const backBtn2 = storeView.querySelector('#apparatus-store-back-btn-2');
    const homeBtn = storeView.querySelector('#apparatus-store-home-btn');
    if (backBtn1) backBtn1.addEventListener('click', returnHome);
    if (backBtn2) backBtn2.addEventListener('click', returnHome);
    if (homeBtn) homeBtn.addEventListener('click', returnHome);
  }

  // Initialize the Dedicated Earn & Rewards View (/earn)
  function initEarnView() {
    let earnView = document.getElementById('apparatus-earn-view');
    if (earnView) return;

    earnView = document.createElement('div');
    earnView.id = 'apparatus-earn-view';
    earnView.className = 'apparatus-earn-view';
    earnView.style.display = 'none';

    earnView.innerHTML = `
      <div class="apparatus-dashboard-container">
        
        <!-- Top Earn Header -->
        <div class="apparatus-card apparatus-resource-header-card">
          <div class="apparatus-resource-header-left">
            <div class="apparatus-resource-breadcrumbs">
              <a href="/" class="apparatus-breadcrumb-link" id="apparatus-earn-back-btn">
                <i class="ri-arrow-left-s-line"></i> Dashboard
              </a>
              <span class="apparatus-breadcrumb-sep">/</span>
              <span class="apparatus-breadcrumb-current">Earn &amp; Rewards</span>
            </div>
            <h1 class="apparatus-resource-main-title">
              <i class="ri-copper-coin-line" style="color: #fbbf24;"></i> Earn Points &amp; Rewards
            </h1>
            <p class="apparatus-resource-subtitle">
              Earn bonus points by inviting friends, redeem community promo codes, and rank up on the leaderboard!
            </p>
          </div>

          <div class="apparatus-resource-header-right">
            <a href="/" class="apparatus-btn apparatus-btn-glass" id="apparatus-earn-back-btn-2">
              <i class="ri-dashboard-line"></i> Back to Dashboard
            </a>
          </div>
        </div>

        <!-- Dynamic Earn Content Slot -->
        <div id="apparatus-earn-dynamic-content"></div>

      </div>
    `;

    const hero = document.getElementById('apparatus-dashboard-view');
    if (hero && hero.parentNode) {
      hero.parentNode.insertBefore(earnView, hero.nextSibling);
    } else {
      document.body.appendChild(earnView);
    }

    function returnHome(e) {
      if (e) e.preventDefault();
      if (window.location.pathname !== '/' || window.location.hash) {
        history.pushState(null, '', '/');
      }
      applyViewMode();
      smoothScrollToTop();
    }

    const backBtn1 = earnView.querySelector('#apparatus-earn-back-btn');
    const backBtn2 = earnView.querySelector('#apparatus-earn-back-btn-2');
    if (backBtn1) backBtn1.addEventListener('click', returnHome);
    if (backBtn2) backBtn2.addEventListener('click', returnHome);

    renderEarnPage();
  }

  function renderEarnPage() {
    const container = document.getElementById('apparatus-earn-dynamic-content');
    if (!container) return;

    if (!window.__apparatus_synced_earn_points) {
      window.__apparatus_synced_earn_points = true;
      syncUserPointsFromServer();
    }

    const currentCoins = getUserPoints();
    const user = window.PterodactylUser || {
      username: localStorage.getItem('apparatus_registered_username') || 'Client',
      email: localStorage.getItem('apparatus_registered_email') || 'client@arixbyte.com'
    };
    const myRefCode = getReferralCode(user);
    const isReferralClaimed = localStorage.getItem('apparatus_referral_claimed') === 'true' || !!localStorage.getItem('apparatus_claimed_referral_code');

    function buildLeaderboardRowHtml(u, myUName) {
      const isMe = (u.username || '').toLowerCase() === myUName;
      let badgeHtml = '';
      if (u.rank === 1) {
        badgeHtml = '<span class="apparatus-rank-badge apparatus-rank-1">1</span>';
      } else if (u.rank === 2) {
        badgeHtml = '<span class="apparatus-rank-badge apparatus-rank-2">2</span>';
      } else if (u.rank === 3) {
        badgeHtml = '<span class="apparatus-rank-badge apparatus-rank-3">3</span>';
      } else {
        badgeHtml = '<span class="apparatus-rank-badge apparatus-rank-other">' + u.rank + '</span>';
      }
      const uRef = getReferralCode({ username: u.username });

      return `
        <tr class="${isMe ? 'apparatus-row-me' : ''}">
          <td style="text-align: center;">${badgeHtml}</td>
          <td>
            <div style="display: flex; align-items: center; gap: 0.75rem;">
              <img src="${u.avatar}" alt="${u.username}" style="width: 34px; height: 34px; border-radius: 50%; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1);" />
              <div>
                <div style="font-weight: 700; color: #ffffff; display: flex; align-items: center; gap: 0.4rem;">
                  ${u.name || u.username}
                  ${isMe ? '<span style="font-size: 0.72rem; padding: 0.15rem 0.45rem; border-radius: 6px; background: rgba(34, 197, 94, 0.18); color: #4ade80; font-weight: 800; border: 1px solid rgba(236, 72, 153, 0.35);">YOU</span>' : ''}
                </div>
                <div style="font-size: 0.78rem; color: rgba(255, 255, 255, 0.45);">@${u.username}</div>
              </div>
            </div>
          </td>
          <td>
            <span style="font-size: 0.8rem; padding: 0.2rem 0.55rem; border-radius: 6px; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); color: rgba(255, 255, 255, 0.8);">
              ${u.role || 'Client'}
            </span>
          </td>
          <td>
            <code style="font-family: monospace; font-size: 0.85rem; color: rgba(226, 232, 240, 0.78); background: rgba(34, 197, 94, 0.1); padding: 0.2rem 0.5rem; border-radius: 6px; border: 1px solid rgba(236, 72, 153, 0.2);">${uRef}</code>
          </td>
          <td style="text-align: center; font-weight: 600; color: rgba(255, 255, 255, 0.85);">${u.referrals || 0}</td>
          <td style="text-align: right; font-weight: 800; color: #fbbf24; font-size: 1.05rem;">
            ${(u.points || 0).toLocaleString()} <span style="font-size: 0.78rem; color: rgba(255, 255, 255, 0.5); font-weight: normal;">Pts</span>
          </td>
        </tr>
      `;
    }

    // Community Leaderboard: Only Real Client Users (Admin/Owner accounts excluded)
    const myUName = (user.username || 'client').toLowerCase();
    let communityUsers = [];

    if (!user.root_admin && (user.username || '').toLowerCase() !== 'mudit') {
      communityUsers.push({
        rank: 1,
        username: user.username || 'client',
        name: (user.name_first ? (user.name_first + ' ' + (user.name_last || '')) : (user.username || 'Client Account')),
        avatar: user.avatar || ('https://api.dicebear.com/7.x/thumbs/svg?seed=' + encodeURIComponent(user.username || 'client')),
        points: currentCoins,
        referrals: parseInt(localStorage.getItem('apparatus_my_referrals_count') || '0', 10),
        role: 'Client'
      });
    }

    communityUsers.sort(function (a, b) { return b.points - a.points; });
    communityUsers.forEach(function (u, i) { u.rank = i + 1; });

    // Points & Reward History helper
    function getPointsHistory() {
      let hist = [];
      try {
        const raw = localStorage.getItem('apparatus_points_history');
        if (raw) hist = JSON.parse(raw);
      } catch (e) {
        hist = [];
      }

      if (!Array.isArray(hist) || hist.length === 0) {
        hist = [
          {
            id: 'tx_signup',
            title: 'Welcome Signup Bonus',
            category: 'Signup Bonus',
            desc: 'New member account creation reward',
            amount: '+100 Pts',
            icon: 'ri-gift-line',
            date: localStorage.getItem('apparatus_signup_date') || 'Today',
            status: 'Credited'
          }
        ];

        if (localStorage.getItem('apparatus_referral_claimed') === 'true' || localStorage.getItem('apparatus_claimed_referral_code')) {
          const cCode = localStorage.getItem('apparatus_claimed_referral_code') || localStorage.getItem('apparatus_user_referral_input') || 'AB-MUDI-30DK';
          hist.push({
            id: 'tx_ref_claimed',
            title: 'Referral Code Claimed: ' + cCode,
            category: 'Referral Claimed',
            desc: 'Welcome bonus for applying invite code',
            amount: '+20 Pts',
            icon: 'ri-user-shared-line',
            date: localStorage.getItem('apparatus_signup_date') || 'Today',
            status: 'Credited'
          });
        }

        const myRefs = parseInt(localStorage.getItem('apparatus_my_referrals_count') || '0', 10);
        if (myRefs > 0) {
          hist.push({
            id: 'tx_invites',
            title: 'Invited Members Reward (' + myRefs + ' Users)',
            category: 'User Invited',
            desc: 'Direct referral commissions earned from friends',
            amount: '+' + (myRefs * 10) + ' Pts',
            icon: 'ri-user-add-line',
            date: 'Recent',
            status: 'Credited'
          });
        }

        try {
          const redCodes = JSON.parse(localStorage.getItem('apparatus_redeemed_codes') || '[]');
          if (Array.isArray(redCodes) && redCodes.length > 0) {
            redCodes.forEach(function (rc) {
              hist.push({
                id: 'tx_coupon_' + rc,
                title: 'Coupon Voucher Redeemed: ' + rc,
                category: 'Coupons Redeemed',
                desc: 'Special event promotion code',
                amount: '+50 Pts',
                icon: 'ri-coupon-3-line',
                date: 'Recent',
                status: 'Credited'
              });
            });
          }
        } catch (e) { }

        localStorage.setItem('apparatus_points_history', JSON.stringify(hist));
      }

      return hist;
    }

    const pointsHistory = getPointsHistory();

    container.innerHTML = `
      <!-- Top Telemetry & Balance Highlights -->
      <div class="apparatus-billing-overview" style="margin-bottom: 1.75rem;">
        <div class="apparatus-billing-balances" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.25rem;">
          
          <!-- Points Balance Card -->
          <div class="apparatus-balance-box apparatus-balance-coins">
            <span class="apparatus-balance-label">Your Reward Points</span>
            <div class="apparatus-balance-value">
              <span id="apparatus-earn-metric-coins">${currentCoins.toLocaleString()}</span> <span class="apparatus-balance-unit">Points</span>
            </div>
            <span class="apparatus-balance-note">Redeem points for discounts, RAM upgrades &amp; renewals</span>
          </div>

          <!-- Referral Link & Code Box -->
          <div class="apparatus-referral-card" style="margin: 0; display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <div class="apparatus-referral-header" style="margin-bottom: 0.75rem;">
                <div class="apparatus-referral-header-left">
                  <div class="apparatus-referral-icon"><i class="ri-gift-line"></i></div>
                  <div class="apparatus-referral-titles">
                    <span class="apparatus-referral-title">Your Referral Code</span>
                    <span class="apparatus-referral-subtitle">Share with friends &bull; Earn 10 points per invite</span>
                  </div>
                </div>
              </div>
              <div class="apparatus-referral-box">
                <div class="apparatus-referral-code-wrap">
                  <span class="apparatus-referral-code-tag">SHARE CODE</span>
                  <code class="apparatus-referral-code" id="apparatus-earn-my-ref-code">${myRefCode}</code>
                </div>
                <button type="button" class="apparatus-copy-ref-btn" id="apparatus-earn-copy-ref-btn" title="Copy Referral Code">
                  <i class="ri-file-copy-line"></i>
                  <span>Copy</span>
                </button>
              </div>
            </div>
            <div class="apparatus-referral-note" style="margin-top: 0.6rem;">
              <i class="ri-sparkling-fill" style="color: #fbbf24; font-size: 0.72rem; margin-right: 4px;"></i>
              Bonus rule: You get <strong style="color: #fbbf24; margin: 0 3px;">10 Points</strong>, your friend gets <strong style="color: rgba(226, 232, 240, 0.78); margin: 0 3px;">20 Points</strong> on registration or claiming!
            </div>
          </div>

        </div>
      </div>

      <!-- 2-Column Action Grid: Referral Bonus & Redeem Code -->
      <div class="apparatus-earn-grid-2">
        
        <!-- Box 1: Referral Bonus Claim Box -->
        <div class="apparatus-earn-card">
          ${isReferralClaimed ? `
            <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; height: 100%; min-height: 180px; gap: 0.85rem;">
              <div style="width: 52px; height: 52px; border-radius: 50%; background: rgba(16, 185, 129, 0.15); border: 1px solid rgba(16, 185, 129, 0.35); display: flex; align-items: center; justify-content: center; font-size: 1.7rem; color: #10b981;">
                <i class="ri-checkbox-circle-fill"></i>
              </div>
              <div>
                <div class="apparatus-claimed-badge">
                  <i class="ri-checkbox-circle-fill"></i> Referral Points already claimed
                </div>
                <p style="color: rgba(255, 255, 255, 0.55); font-size: 0.88rem; margin: 0.65rem 0 0 0;">
                  Your welcome referral bonus of 20 points has already been claimed on this account.
                </p>
              </div>
            </div>
          ` : `
            <div style="display: flex; flex-direction: column; justify-content: space-between; height: 100%; min-height: 180px;">
              <div>
                <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.6rem;">
                  <span style="display: flex; align-items: center; justify-content: center; width: 38px; height: 38px; border-radius: 12px; background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.09); color: rgba(226, 232, 240, 0.78); font-size: 1.25rem;">
                    <i class="ri-user-shared-line"></i>
                  </span>
                  <div>
                    <h3 style="margin: 0; font-size: 1.15rem; font-weight: 700; color: #fff;">Have a Referral Code?</h3>
                    <span style="color: rgba(255, 255, 255, 0.5); font-size: 0.82rem;">Claim 20 bonus points if you missed it during sign-up</span>
                  </div>
                </div>
                <p style="color: rgba(255, 255, 255, 0.7); font-size: 0.88rem; line-height: 1.5; margin-bottom: 1.25rem;">
                  Enter the referral code of the friend who invited you. You will receive <strong style="color: rgba(226, 232, 240, 0.78);">+20 Points</strong> and they will receive <strong style="color: #fbbf24;">+10 Points</strong>.
                </p>
              </div>

              <form id="apparatus-claim-referral-form" class="apparatus-earn-input-wrap">
                <input 
                  type="text" 
                  id="apparatus-earn-ref-input" 
                  class="apparatus-earn-input" 
                  placeholder="Enter referral code (e.g. AB-MUDI-3ODK)" 
                  autocomplete="off" 
                  style="text-transform: uppercase; font-family: monospace;" 
                  required 
                />
                <button type="submit" class="apparatus-earn-btn" id="apparatus-claim-ref-submit-btn">
                  <i class="ri-gift-line"></i> Claim 20 Points
                </button>
              </form>
            </div>
          `}
        </div>

        <!-- Box 2: Redeem Promo Code Box (Strict 1 Code Per 1 Person) -->
        <div class="apparatus-earn-card" style="display: flex; flex-direction: column; justify-content: space-between; height: 100%; min-height: 180px;">
          <div>
            <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.6rem;">
              <span style="display: flex; align-items: center; justify-content: center; width: 38px; height: 38px; border-radius: 12px; background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.09); color: rgba(226, 232, 240, 0.78); font-size: 1.25rem;">
                <i class="ri-coupon-3-line"></i>
              </span>
              <div>
                <h3 style="margin: 0; font-size: 1.15rem; font-weight: 700; color: #fff;">Redeem Promo Code</h3>
                <span style="color: rgba(255, 255, 255, 0.5); font-size: 0.82rem;">Strict limit: 1 redemption per person</span>
              </div>
            </div>
            <p style="color: rgba(255, 255, 255, 0.7); font-size: 0.88rem; line-height: 1.5; margin-bottom: 1.25rem;">
              Received an event or promotional code? Redeem it below for free points credited directly to your balance.
            </p>
          </div>

          <form id="apparatus-redeem-promo-form" class="apparatus-earn-input-wrap">
            <input 
              type="text" 
              id="apparatus-earn-promo-input" 
              class="apparatus-earn-input" 
              placeholder="Enter promo code (e.g. JEE25)" 
              autocomplete="off" 
              style="text-transform: uppercase; font-family: monospace;" 
              required 
            />
            <button type="submit" class="apparatus-earn-btn apparatus-earn-btn-cyan" id="apparatus-redeem-promo-submit-btn">
              <i class="ri-check-double-line"></i> Redeem Code
            </button>
          </form>
          <div style="font-size: 0.78rem; color: rgba(255, 255, 255, 0.45); margin-top: 0.4rem;">
            <i class="ri-information-line"></i> Coupon validity applies only to the redemption deadline. Points claimed never expire!
          </div>
        </div>

      </div>

      <!-- Community Leaderboard Section -->
      <div class="apparatus-card apparatus-earn-card" style="padding: 1.75rem; margin-top: 1rem;">
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem; margin-bottom: 1.25rem; border-bottom: 1px solid rgba(255, 255, 255, 0.08); padding-bottom: 1rem;">
          <div>
            <h2 style="font-size: 1.35rem; font-weight: 800; color: #ffffff; margin: 0; display: flex; align-items: center; gap: 0.6rem;">
              <i class="ri-trophy-line" style="color: #fbbf24;"></i> Community Leaderboard
            </h2>
            <span style="color: rgba(255, 255, 255, 0.55); font-size: 0.85rem;">
              Top community users ranked by points and referral earnings. Rank up by inviting new members!
            </span>
          </div>
          <div style="font-size: 0.85rem; color: rgba(255, 255, 255, 0.6); display: flex; align-items: center; gap: 0.5rem; background: rgba(255, 255, 255, 0.04); padding: 0.4rem 0.85rem; border-radius: 8px; border: 1px solid rgba(255, 255, 255, 0.08);">
            <i class="ri-refresh-line"></i> Real-time Rankings
          </div>
        </div>

        <div class="apparatus-leaderboard-container">
          <table class="apparatus-leaderboard-table">
            <thead>
              <tr>
                <th style="width: 70px; text-align: center;">Rank</th>
                <th>Member</th>
                <th>Status</th>
                <th>Referral Code</th>
                <th style="text-align: center;">Referrals</th>
                <th style="text-align: right;">Total Points</th>
              </tr>
            </thead>
            <tbody id="apparatus-leaderboard-tbody">
              ${communityUsers.length > 0 ? communityUsers.map(function (u) { return buildLeaderboardRowHtml(u, myUName); }).join('') : '<tr><td colspan="6" style="text-align: center; padding: 2rem; color: rgba(255,255,255,0.45);">Loading registered community users...</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Points & Reward History Section -->
      <div class="apparatus-card apparatus-earn-card" style="padding: 1.75rem; margin-top: 1.25rem;">
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem; margin-bottom: 1.25rem; border-bottom: 1px solid rgba(255, 255, 255, 0.08); padding-bottom: 1rem;">
          <div>
            <h2 style="font-size: 1.35rem; font-weight: 800; color: #ffffff; margin: 0; display: flex; align-items: center; gap: 0.6rem;">
              <i class="ri-history-line" style="color: rgba(226, 232, 240, 0.78);"></i> Points &amp; Reward History
            </h2>
            <span style="color: rgba(255, 255, 255, 0.55); font-size: 0.85rem;">
              Audit trail of your points activity: Signup bonus, referral earnings, and redeemed coupons.
            </span>
          </div>
          <div style="font-size: 0.82rem; color: rgba(255, 255, 255, 0.6); display: flex; align-items: center; gap: 0.45rem; background: rgba(255, 255, 255, 0.04); padding: 0.35rem 0.75rem; border-radius: 6px; border: 1px solid rgba(255, 255, 255, 0.08);">
            <i class="ri-shield-check-line" style="color: #10b981;"></i> Ledger Verified
          </div>
        </div>

        <div class="apparatus-leaderboard-container">
          <table class="apparatus-leaderboard-table">
            <thead>
              <tr>
                <th>Activity / Event</th>
                <th>Category</th>
                <th>Date</th>
                <th style="text-align: center;">Status</th>
                <th style="text-align: right;">Points Credited</th>
              </tr>
            </thead>
            <tbody id="apparatus-points-history-tbody">
              ${pointsHistory.map(function (item) {
      return `
                  <tr>
                    <td>
                      <div style="display: flex; align-items: center; gap: 0.75rem;">
                        <div style="width: 32px; height: 32px; border-radius: 8px; background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.09); display: flex; align-items: center; justify-content: center; color: rgba(226, 232, 240, 0.78); font-size: 1.1rem;">
                          <i class="${item.icon || 'ri-coin-line'}"></i>
                        </div>
                        <div>
                          <div style="font-weight: 700; color: #ffffff; font-size: 0.92rem;">${item.title}</div>
                          <div style="font-size: 0.78rem; color: rgba(255, 255, 255, 0.45);">${item.desc}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span style="font-size: 0.78rem; padding: 0.2rem 0.55rem; border-radius: 6px; background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.08); color: rgba(255, 255, 255, 0.85); font-weight: 600;">
                        ${item.category}
                      </span>
                    </td>
                    <td style="font-size: 0.85rem; color: rgba(255, 255, 255, 0.65);">${item.date}</td>
                    <td style="text-align: center;">
                      <span style="display: inline-flex; align-items: center; gap: 0.35rem; font-size: 0.78rem; font-weight: 700; color: #34d399; background: rgba(52, 211, 153, 0.1); border: 1px solid rgba(52, 211, 153, 0.25); padding: 0.2rem 0.55rem; border-radius: 6px;">
                        <i class="ri-checkbox-circle-fill"></i> ${item.status || 'Credited'}
                      </span>
                    </td>
                    <td style="text-align: right; font-weight: 800; color: #10b981; font-size: 1.05rem;">
                      ${item.amount}
                    </td>
                  </tr>
                `;
    }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    // Fetch live real users from the Pterodactyl database (Excluding all admins/owners)
    fetch('/auth/leaderboard')
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (data && data.success && Array.isArray(data.users)) {
          const clientUsers = data.users.filter(function (u) {
            return !u.root_admin && (u.role || '').toLowerCase() !== 'owner' && (u.username || '').toLowerCase() !== 'mudit';
          });

          let liveUsers = clientUsers.map(function (u) {
            const isMe = (u.username || '').toLowerCase() === myUName;
            const pts = isMe ? currentCoins : (u.points || 100);
            return {
              username: u.username,
              name: u.name || u.username,
              avatar: u.avatar || ('https://api.dicebear.com/7.x/thumbs/svg?seed=' + encodeURIComponent(u.username)),
              role: 'Client',
              points: pts,
              referrals: isMe ? parseInt(localStorage.getItem('apparatus_my_referrals_count') || '0', 10) : 0
            };
          });

          // Ensure current user is in the list if client
          if (!user.root_admin && (user.username || '').toLowerCase() !== 'mudit' && !liveUsers.some(function (u) { return (u.username || '').toLowerCase() === myUName; })) {
            liveUsers.push({
              username: user.username || 'client',
              name: (user.name_first ? (user.name_first + ' ' + (user.name_last || '')) : (user.username || 'Client Account')),
              avatar: user.avatar || ('https://api.dicebear.com/7.x/thumbs/svg?seed=' + encodeURIComponent(user.username || 'client')),
              role: 'Client',
              points: currentCoins,
              referrals: parseInt(localStorage.getItem('apparatus_my_referrals_count') || '0', 10)
            });
          }

          liveUsers.sort(function (a, b) { return b.points - a.points; });
          liveUsers.forEach(function (u, i) { u.rank = i + 1; });

          const tbody = container.querySelector('#apparatus-leaderboard-tbody');
          if (tbody) {
            if (liveUsers.length === 0) {
              tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem; color: rgba(255,255,255,0.45);">No client accounts registered yet.</td></tr>';
            } else {
              tbody.innerHTML = liveUsers.map(function (u) { return buildLeaderboardRowHtml(u, myUName); }).join('');
            }
          }
        }
      })
      .catch(function () { });

    // 1. Copy referral code
    const copyBtn = container.querySelector('#apparatus-earn-copy-ref-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        const textToCopy = myRefCode;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(textToCopy);
        } else {
          const ta = document.createElement('textarea');
          ta.value = textToCopy;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
        }
        const icon = copyBtn.querySelector('i');
        const span = copyBtn.querySelector('span');
        if (icon) icon.className = 'ri-check-line';
        if (span) span.textContent = 'Copied!';
        copyBtn.classList.add('copied');
        showToast('success', 'Referral Code Copied!', 'Your code ' + textToCopy + ' was copied! Share it to earn 10 Points per referral.');
        setTimeout(function () {
          if (icon) icon.className = 'ri-file-copy-line';
          if (span) span.textContent = 'Copy';
          copyBtn.classList.remove('copied');
        }, 2500);
      });
    }

    // 2. Claim referral bonus form
    const claimRefForm = container.querySelector('#apparatus-claim-referral-form');
    if (claimRefForm) {
      claimRefForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const inputEl = container.querySelector('#apparatus-earn-ref-input');
        const val = (inputEl ? inputEl.value : '').trim().toUpperCase();

        if (!val) {
          showToast('error', 'Missing Code', 'Please enter a valid referral code.');
          return;
        }

        if (val === myRefCode.toUpperCase()) {
          showToast('error', 'Invalid Referral Code', 'You cannot enter your own referral code!');
          return;
        }

        if (localStorage.getItem('apparatus_referral_claimed') === 'true') {
          showToast('info', 'Already Claimed', 'Referral Points already claimed');
          renderEarnPage();
          return;
        }

        // Award points on server and client
        const token = getCsrfToken();
        const claimantUsername = user.username || localStorage.getItem('apparatus_registered_username') || localStorage.getItem('apparatus_profile_username') || 'Client';

        fetch('/auth/referral/claim', {
          method: 'POST',
          credentials: 'same-origin',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'X-CSRF-TOKEN': token,
            'X-Requested-With': 'XMLHttpRequest'
          },
          body: JSON.stringify({
            code: val,
            username: claimantUsername
          })
        })
          .then(function (res) { return res.json(); })
          .then(function (data) {
            if (data && data.success) {
              setUserPoints(data.claimant_points || (getUserPoints() + 20));
              localStorage.setItem('apparatus_referral_claimed', 'true');
              localStorage.setItem('apparatus_claimed_referral_code', val);

              try {
                const hist = getPointsHistory();
                hist.unshift({
                  id: 'tx_' + Date.now(),
                  title: 'Referral Code Claimed: ' + val,
                  category: 'Referral Claimed',
                  desc: 'Applied community referral invite code',
                  amount: '+20 Pts',
                  icon: 'ri-user-shared-line',
                  date: 'Today',
                  status: 'Credited'
                });
                localStorage.setItem('apparatus_points_history', JSON.stringify(hist));
              } catch (e) { }

              const inviterText = data.owner_username ? '@' + data.owner_username : 'your inviter';
              showToast('success', '20 Points Claimed!', '🎉 Referral code applied! +20 Points added to your account and +10 Points to ' + inviterText + '.');
              renderEarnPage();
            } else {
              showToast('error', 'Claim Failed', (data && data.message) ? data.message : 'Could not claim referral code.');
            }
          })
          .catch(function () {
            // Offline fallback
            const curPts = getUserPoints();
            setUserPoints(curPts + 20);
            localStorage.setItem('apparatus_referral_claimed', 'true');
            localStorage.setItem('apparatus_claimed_referral_code', val);
            creditReferralPointsToOwner(val, 10);
            showToast('success', '20 Points Claimed!', '🎉 Referral code applied! +20 Points added to your account and +10 Points to your inviter.');
            renderEarnPage();
          });
      });
    }

    // 3. Redeem promo code form (Strict 1 Code Per 1 Person)
    function executePromoRedeem(e) {
      if (e) {
        try { e.preventDefault(); } catch (err) { }
        try { e.stopPropagation(); } catch (err) { }
      }

      const promoInput = container.querySelector('#apparatus-earn-promo-input') || document.getElementById('apparatus-earn-promo-input');
      const submitBtn = container.querySelector('#apparatus-redeem-promo-submit-btn') || document.getElementById('apparatus-redeem-promo-submit-btn');
      const val = (promoInput ? promoInput.value : '').trim().toUpperCase();

      if (!val) {
        showRedeemModal('error', 'Missing Code', 'Please enter a promo code before clicking Redeem.');
        if (promoInput) promoInput.focus();
        return;
      }

      // Enforce 1 code per 1 person rule
      let redeemed = [];
      try {
        redeemed = JSON.parse(localStorage.getItem('apparatus_redeemed_codes') || '[]');
      } catch (err) {
        redeemed = [];
      }

      if (redeemed.includes(val)) {
        showRedeemModal('error', 'Already Redeemed', 'You have already redeemed code "' + val + '"! (Strict limit: 1 redemption per account).');
        return;
      }

      // Spinner on button
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="ri-loader-4-line ri-spin"></i> Redeeming...';
      }

      function restoreBtn() {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<i class="ri-check-double-line"></i> Redeem Code';
        }
      }

      const token = getCsrfToken();
      const claimantUsername = user.username || localStorage.getItem('apparatus_registered_username') || localStorage.getItem('apparatus_profile_username') || 'Client';

      fetch('/auth/promo/redeem', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-CSRF-TOKEN': token,
          'X-Requested-With': 'XMLHttpRequest'
        },
        body: JSON.stringify({
          code: val,
          username: claimantUsername
        })
      })
        .then(function (res) { return res.json(); })
        .then(function (data) {
          restoreBtn();
          if (data && data.success) {
            if (!redeemed.includes(val)) {
              redeemed.push(val);
              localStorage.setItem('apparatus_redeemed_codes', JSON.stringify(redeemed));
            }
            const addPts = data.added_points || 25;
            const newPts = typeof data.points === 'number' ? data.points : (getUserPoints() + addPts);
            setUserPoints(newPts);
            if (promoInput) promoInput.value = '';

            try {
              const hist = getPointsHistory();
              hist.unshift({
                id: 'tx_' + Date.now(),
                title: 'Coupon Redeemed: ' + val,
                category: 'Coupons Redeemed',
                desc: 'Promotional voucher points credited',
                amount: '+' + addPts + ' Pts',
                icon: 'ri-coupon-3-line',
                date: 'Today',
                status: 'Credited'
              });
              localStorage.setItem('apparatus_points_history', JSON.stringify(hist));
            } catch (e) { }

            showRedeemModal('success', 'Promo Code Redeemed!', '🎉 Successfully redeemed ' + val + '! +' + addPts + ' Points added to your balance.', addPts);
            renderEarnPage();
          } else {
            showRedeemModal('error', 'Redemption Failed', (data && data.message) ? data.message : 'The promo code "' + val + '" is invalid or expired.');
          }
        })
        .catch(function (err) {
          restoreBtn();
          fallbackLocalRedeem(val);
        });
    }

    function fallbackLocalRedeem(val) {
      let redeemed = [];
      try {
        redeemed = JSON.parse(localStorage.getItem('apparatus_redeemed_codes') || '[]');
      } catch (err) {
        redeemed = [];
      }

      if (redeemed.includes(val)) {
        showRedeemModal('error', 'Already Redeemed', 'You have already redeemed code "' + val + '"! (Strict limit: 1 redemption per account).');
        return;
      }

      const allCodes = getPromoCodesList();
      let codeObj = allCodes.find(function (c) {
        return (c.code || '').toUpperCase() === val && c.active !== false;
      });

      if (!codeObj && val === 'JEE25') {
        codeObj = { code: 'JEE25', points: 25, active: true };
      }

      if (!codeObj) {
        showRedeemModal('error', 'Invalid Promo Code', 'The code "' + val + '" is invalid or does not exist.');
        return;
      }

      if (codeObj.expiresAt && new Date(codeObj.expiresAt).getTime() < Date.now()) {
        showRedeemModal('error', 'Code Expired', 'This promo code expired on ' + new Date(codeObj.expiresAt).toLocaleDateString() + '.');
        return;
      }

      if (codeObj.maxUses && (codeObj.usedCount || 0) >= codeObj.maxUses) {
        showRedeemModal('error', 'Usage Limit Reached', 'This promo code has reached its maximum redemption capacity.');
        return;
      }

      codeObj.usedCount = (codeObj.usedCount || 0) + 1;
      savePromoCodesList(allCodes);

      redeemed.push(val);
      localStorage.setItem('apparatus_redeemed_codes', JSON.stringify(redeemed));

      const addPts = codeObj.points || 25;
      const curPts = getUserPoints();
      setUserPoints(curPts + addPts);

      try {
        const hist = getPointsHistory();
        hist.unshift({
          id: 'tx_' + Date.now(),
          title: 'Coupon Redeemed: ' + codeObj.code,
          category: 'Coupons Redeemed',
          desc: 'Promotional voucher points credited',
          amount: '+' + addPts + ' Pts',
          icon: 'ri-coupon-3-line',
          date: 'Today',
          status: 'Credited'
        });
        localStorage.setItem('apparatus_points_history', JSON.stringify(hist));
      } catch (e) { }

      const promoInput = document.getElementById('apparatus-earn-promo-input');
      if (promoInput) promoInput.value = '';

      showRedeemModal('success', 'Promo Code Redeemed!', '🎉 Successfully redeemed ' + codeObj.code + '! +' + addPts + ' Points added to your balance.', addPts);
      renderEarnPage();
    }

    const redeemPromoForm = container.querySelector('#apparatus-redeem-promo-form');
    if (redeemPromoForm) {
      redeemPromoForm.addEventListener('submit', executePromoRedeem);
    }
    const redeemPromoBtn = container.querySelector('#apparatus-redeem-promo-submit-btn');
    if (redeemPromoBtn) {
      redeemPromoBtn.addEventListener('click', executePromoRedeem);
    }
    const promoInputEl = container.querySelector('#apparatus-earn-promo-input');
    if (promoInputEl) {
      promoInputEl.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          executePromoRedeem(e);
        }
      });
    }

    if (!window.__apparatus_promo_click_bound) {
      window.__apparatus_promo_click_bound = true;
      document.addEventListener('click', function (e) {
        const btn = e.target.closest('#apparatus-redeem-promo-submit-btn');
        if (btn) {
          executePromoRedeem(e);
        }
      });
    }
  }

  // Motion and Static Wallpaper Definitions
  const MOTION_THEMES = [
    'desert',
    'cyberpunk', 'motion-cyberpunk',
    'aurora', 'motion-aurora',
    'nebula', 'motion-nebula',
    'shogun', 'motion-shogun'
  ];

  const MOTION_THEME_CONFIG = {
    'desert': {
      folder: 'desert',
      bgColor: '#F7ABAE',
      titleStyle: 'color: #ffffff; text-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);',
      subStyle: 'color: #ffffff; opacity: 0.75; letter-spacing: 0.45em;'
    },
    'cyberpunk': {
      folder: 'cyberpunk',
      bgColor: '#070214',
      titleStyle: 'color: #ffffff; text-shadow: 0 0 35px #00f0ff, 0 0 70px rgba(0, 240, 255, 0.45);',
      subStyle: 'color: #ff007f; text-shadow: 0 0 20px rgba(255, 0, 127, 0.6); letter-spacing: 0.45em;'
    },
    'aurora': {
      folder: 'aurora',
      bgColor: '#021422',
      titleStyle: 'color: #ffffff; text-shadow: 0 0 35px #00ff88, 0 0 70px rgba(0, 255, 136, 0.45);',
      subStyle: 'color: #38bdf8; text-shadow: 0 0 20px rgba(56, 189, 248, 0.6); letter-spacing: 0.45em;'
    },
    'nebula': {
      folder: 'nebula',
      bgColor: '#04000e',
      titleStyle: 'color: #ffffff; text-shadow: 0 0 35px #c084fc, 0 0 70px rgba(192, 132, 252, 0.5);',
      subStyle: 'color: #38bdf8; text-shadow: 0 0 20px rgba(56, 189, 248, 0.6); letter-spacing: 0.45em;'
    },
    'shogun': {
      folder: 'shogun',
      bgColor: '#100107',
      titleStyle: 'color: #ffffff; text-shadow: 0 0 35px #ff5a22, 0 0 70px rgba(255, 90, 34, 0.5);',
      subStyle: 'color: #fbbf24; text-shadow: 0 0 20px rgba(251, 191, 36, 0.6); letter-spacing: 0.45em;'
    }
  };

  function normalizeMotionKey(key) {
    if (!key || key === 'desert') return 'desert';
    const k = String(key).toLowerCase();
    if (k.includes('cyber')) return 'cyberpunk';
    if (k.includes('aurora')) return 'aurora';
    if (k.includes('nebula')) return 'nebula';
    if (k.includes('shogun')) return 'shogun';
    return 'desert';
  }

  const STATIC_WALLPAPERS = {
    'static-obsidian': 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=2560&q=85',
    'static-neondusk': 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?auto=format&fit=crop&w=2560&q=85',
    'static-electric': 'https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?auto=format&fit=crop&w=2560&q=85',
    'static-cybersilk': 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=2560&q=85',
    'static-amethyst': 'https://images.unsplash.com/photo-1618005198920-f0cb6201c115?auto=format&fit=crop&w=2560&q=85',
    'dark': 'dark'
  };

  // Restarts GSAP floating wave animations on active parallax layers
  function restartParallaxAnimations() {
    if (typeof gsap === 'undefined') return;
    const layers = [1, 2, 3, 4, 5, 6, 7];
    layers.forEach(function (layerNum) {
      gsap.killTweensOf('.layer-' + layerNum);
      gsap.to('.layer-' + layerNum, {
        y: -10 - layerNum * 5,
        duration: 3 + layerNum * 0.5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1
      });
    });
    gsap.killTweensOf('.layer-text');
    gsap.to('.layer-text', {
      y: -20,
      duration: 4,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1
    });
  }

  const INLINE_MOTION_SCENES = {
    'cyberpunk': {
      back: `<svg class="parallax-layer layer-bg" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="cyberSky" x1="1024" y1="0" x2="1024" y2="1373" gradientUnits="userSpaceOnUse">
        <stop stop-color="#050212"/>
        <stop offset="0.45" stop-color="#140428"/>
        <stop offset="0.72" stop-color="#2d0847"/>
        <stop offset="0.9" stop-color="#550b64"/>
        <stop offset="1" stop-color="#7a0d78"/>
      </linearGradient>
      <radialGradient id="cyberHorizonGlow" cx="1024" cy="760" r="800" gradientUnits="userSpaceOnUse">
        <stop stop-color="#ff007f" stop-opacity="0.45"/>
        <stop offset="0.4" stop-color="#ff5500" stop-opacity="0.2"/>
        <stop offset="1" stop-color="#050212" stop-opacity="0"/>
      </radialGradient>
    
</defs>

      <rect width="2048" height="1373" fill="url(#cyberSky)"/>
      <rect x="0" y="400" width="2048" height="973" fill="url(#cyberHorizonGlow)"/>
      <g>
        <line x1="1024" y1="760" x2="-500" y2="1373" stroke="#00f0ff" stroke-width="1.5" opacity="0.3"/><line x1="1024" y1="760" x2="-360" y2="1373" stroke="#00f0ff" stroke-width="1.5" opacity="0.3"/><line x1="1024" y1="760" x2="-220" y2="1373" stroke="#00f0ff" stroke-width="1.5" opacity="0.3"/><line x1="1024" y1="760" x2="-80" y2="1373" stroke="#00f0ff" stroke-width="1.5" opacity="0.3"/><line x1="1024" y1="760" x2="60" y2="1373" stroke="#00f0ff" stroke-width="1.5" opacity="0.3"/><line x1="1024" y1="760" x2="200" y2="1373" stroke="#00f0ff" stroke-width="1.5" opacity="0.3"/><line x1="1024" y1="760" x2="340" y2="1373" stroke="#00f0ff" stroke-width="1.5" opacity="0.3"/><line x1="1024" y1="760" x2="480" y2="1373" stroke="#00f0ff" stroke-width="1.5" opacity="0.3"/><line x1="1024" y1="760" x2="620" y2="1373" stroke="#00f0ff" stroke-width="1.5" opacity="0.3"/><line x1="1024" y1="760" x2="760" y2="1373" stroke="#00f0ff" stroke-width="1.5" opacity="0.3"/><line x1="1024" y1="760" x2="900" y2="1373" stroke="#00f0ff" stroke-width="1.5" opacity="0.3"/><line x1="1024" y1="760" x2="1040" y2="1373" stroke="#00f0ff" stroke-width="1.5" opacity="0.3"/><line x1="1024" y1="760" x2="1180" y2="1373" stroke="#00f0ff" stroke-width="1.5" opacity="0.3"/><line x1="1024" y1="760" x2="1320" y2="1373" stroke="#00f0ff" stroke-width="1.5" opacity="0.3"/><line x1="1024" y1="760" x2="1460" y2="1373" stroke="#00f0ff" stroke-width="1.5" opacity="0.3"/><line x1="1024" y1="760" x2="1600" y2="1373" stroke="#00f0ff" stroke-width="1.5" opacity="0.3"/><line x1="1024" y1="760" x2="1740" y2="1373" stroke="#00f0ff" stroke-width="1.5" opacity="0.3"/><line x1="1024" y1="760" x2="1880" y2="1373" stroke="#00f0ff" stroke-width="1.5" opacity="0.3"/><line x1="1024" y1="760" x2="2020" y2="1373" stroke="#00f0ff" stroke-width="1.5" opacity="0.3"/><line x1="1024" y1="760" x2="2160" y2="1373" stroke="#00f0ff" stroke-width="1.5" opacity="0.3"/><line x1="1024" y1="760" x2="2300" y2="1373" stroke="#00f0ff" stroke-width="1.5" opacity="0.3"/><line x1="1024" y1="760" x2="2440" y2="1373" stroke="#00f0ff" stroke-width="1.5" opacity="0.3"/><line x1="1024" y1="760" x2="2580" y2="1373" stroke="#00f0ff" stroke-width="1.5" opacity="0.3"/><line x1="0" y1="770" x2="2048" y2="770" stroke="#ff007f" stroke-width="2" opacity="0.15"/><line x1="0" y1="785" x2="2048" y2="785" stroke="#ff007f" stroke-width="2" opacity="0.16"/><line x1="0" y1="805" x2="2048" y2="805" stroke="#ff007f" stroke-width="2" opacity="0.17"/><line x1="0" y1="835" x2="2048" y2="835" stroke="#ff007f" stroke-width="2" opacity="0.19"/><line x1="0" y1="875" x2="2048" y2="875" stroke="#ff007f" stroke-width="2" opacity="0.22"/><line x1="0" y1="930" x2="2048" y2="930" stroke="#ff007f" stroke-width="2" opacity="0.26"/><line x1="0" y1="1005" x2="2048" y2="1005" stroke="#ff007f" stroke-width="2" opacity="0.31"/><line x1="0" y1="1100" x2="2048" y2="1100" stroke="#ff007f" stroke-width="2" opacity="0.37"/><line x1="0" y1="1220" x2="2048" y2="1220" stroke="#ff007f" stroke-width="2" opacity="0.45"/><line x1="0" y1="1370" x2="2048" y2="1370" stroke="#ff007f" stroke-width="2" opacity="0.55"/>
      </g>
    
</svg>
<svg class="parallax-layer layer-1" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="cyberSunGrad" x1="1024" y1="330" x2="1024" y2="910" gradientUnits="userSpaceOnUse">
        <stop stop-color="#ff007f"/>
        <stop offset="0.4" stop-color="#ff3366"/>
        <stop offset="0.75" stop-color="#ff7700"/>
        <stop offset="1" stop-color="#ffdd00"/>
      </linearGradient>
      <radialGradient id="sunAura" cx="1024" cy="620" r="450" gradientUnits="userSpaceOnUse">
        <stop stop-color="#ff007f" stop-opacity="0.35"/>
        <stop offset="0.5" stop-color="#ff5500" stop-opacity="0.15"/>
        <stop offset="1" stop-color="#050212" stop-opacity="0"/>
      </radialGradient>
      <clipPath id="sunClip">
        <circle cx="1024" cy="620" r="290"/>
      </clipPath>
    
</defs>

      <circle cx="1024" cy="620" r="450" fill="url(#sunAura)"/>
      <g clip-path="url(#sunClip)">
        <rect x="650" y="300" width="750" height="240" fill="url(#cyberSunGrad)"/><rect x="650" y="540" width="750" height="24" fill="url(#cyberSunGrad)"/><rect x="650" y="568" width="750" height="22" fill="url(#cyberSunGrad)"/><rect x="650" y="597" width="750" height="20" fill="url(#cyberSunGrad)"/><rect x="650" y="627" width="750" height="18" fill="url(#cyberSunGrad)"/><rect x="650" y="658" width="750" height="16" fill="url(#cyberSunGrad)"/><rect x="650" y="690" width="750" height="14" fill="url(#cyberSunGrad)"/><rect x="650" y="723" width="750" height="12" fill="url(#cyberSunGrad)"/><rect x="650" y="757" width="750" height="10" fill="url(#cyberSunGrad)"/><rect x="650" y="792" width="750" height="8" fill="url(#cyberSunGrad)"/><rect x="650" y="828" width="750" height="8" fill="url(#cyberSunGrad)"/><rect x="650" y="867" width="750" height="8" fill="url(#cyberSunGrad)"/><rect x="650" y="909" width="750" height="8" fill="url(#cyberSunGrad)"/>
      </g>
      
      <!-- Flying aerocar 1 -->
      <path d="M420 410 L480 405 L490 412 L430 415 Z" fill="#00f0ff" opacity="0.8"/>
      <line x1="320" y1="413" x2="420" y2="410" stroke="#00f0ff" stroke-width="2" opacity="0.6"/>
      <!-- Flying aerocar 2 -->
      <path d="M1580 340 L1630 336 L1640 342 L1590 344 Z" fill="#ff007f" opacity="0.8"/>
      <line x1="1640" y1="340" x2="1760" y2="337" stroke="#ff007f" stroke-width="2" opacity="0.6"/>
      <!-- Flying aerocar 3 -->
      <path d="M820 280 L860 277 L868 282 L828 284 Z" fill="#00f0ff" opacity="0.6"/>
      <line x1="740" y1="282" x2="820" y2="280" stroke="#00f0ff" stroke-width="1.5" opacity="0.4"/>
    
    
</svg>
<svg class="parallax-layer layer-2" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="cyberSkylineDistant" x1="1024" y1="500" x2="1024" y2="1373" gradientUnits="userSpaceOnUse">
        <stop stop-color="#140628" stop-opacity="0.9"/>
        <stop offset="1" stop-color="#220b3e"/>
      </linearGradient>
    
</defs>

      <path d="M0 1373 V820 L40 810 L45 680 L50 680 L55 810 L90 820 L120 780 L125 580 L130 580 L135 780 L180 790 L210 750 L213 520 L217 520 L220 750 L260 770 L300 740 L305 630 L310 630 L315 740 L380 770 L410 790 L450 730 L455 600 L460 600 L465 730 L520 780 L560 820 L600 790 L630 760 L633 550 L637 550 L640 760 L690 770 L720 750 L725 610 L730 610 L735 750 L780 780 L820 800 L1220 800 L1260 770 L1265 620 L1270 620 L1275 770 L1320 750 L1323 540 L1327 540 L1330 750 L1380 770 L1420 740 L1425 590 L1430 590 L1435 740 L1490 780 L1530 810 L1580 780 L1610 750 L1613 510 L1617 510 L1620 750 L1670 770 L1710 730 L1715 620 L1720 620 L1725 730 L1780 760 L1820 790 L1860 740 L1865 570 L1870 570 L1875 740 L1930 770 L1970 810 L2048 820 V1373 H0 Z" fill="url(#cyberSkylineDistant)"/>
      
      <circle cx="48" cy="678" r="3" fill="#ff0055"/>
      <circle cx="128" cy="578" r="3.5" fill="#00f0ff"/>
      <circle cx="215" cy="518" r="4" fill="#ff0055"/>
      <circle cx="308" cy="628" r="3" fill="#ffbf00"/>
      <circle cx="458" cy="598" r="3" fill="#00f0ff"/>
      <circle cx="635" cy="548" r="3.5" fill="#ff0055"/>
      <circle cx="728" cy="608" r="3" fill="#00f0ff"/>
      <circle cx="1268" cy="618" r="3" fill="#ff0055"/>
      <circle cx="1325" cy="538" r="4" fill="#00f0ff"/>
      <circle cx="1428" cy="588" r="3" fill="#ffbf00"/>
      <circle cx="1615" cy="508" r="4" fill="#ff0055"/>
      <circle cx="1718" cy="618" r="3" fill="#00f0ff"/>
      <circle cx="1868" cy="568" r="3.5" fill="#ff0055"/>
    
    
</svg>
<svg class="parallax-layer layer-3" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="cyberMidTowers" x1="1024" y1="650" x2="1024" y2="1373" gradientUnits="userSpaceOnUse">
    <stop stop-color="#1b0a33"/>
    <stop offset="0.6" stop-color="#280e46"/>
    <stop offset="1" stop-color="#3d1463"/>
  </linearGradient>
  <pattern id="cyberWindows" width="24" height="28" patternUnits="userSpaceOnUse">
    <rect x="3" y="3" width="7" height="9" rx="1" fill="#00f0ff" opacity="0.75"/>
    <rect x="13" y="3" width="7" height="9" rx="1" fill="#ffdd55" opacity="0.6"/>
    <rect x="3" y="15" width="7" height="9" rx="1" fill="#ff007f" opacity="0.6"/>
    <rect x="13" y="15" width="7" height="9" rx="1" fill="#00f0ff" opacity="0.8"/>
  </pattern>
</defs>
<!-- Tower blocks with stepbacks -->
<polygon points="20,1373 20,830 80,830 80,800 140,800 140,780 200,780 200,850 220,850 220,1373" fill="url(#cyberMidTowers)"/>
<polygon points="20,1373 20,830 80,830 80,800 140,800 140,780 200,780 200,850 220,850 220,1373" fill="url(#cyberWindows)" opacity="0.5"/>

<polygon points="230,1373 230,760 290,760 290,720 350,720 350,760 380,760 380,1373" fill="url(#cyberMidTowers)"/>
<polygon points="230,1373 230,760 290,760 290,720 350,720 350,760 380,760 380,1373" fill="url(#cyberWindows)" opacity="0.45"/>

<polygon points="400,1373 400,810 470,810 470,770 530,770 530,830 570,830 570,1373" fill="url(#cyberMidTowers)"/>
<polygon points="400,1373 400,810 470,810 470,770 530,770 530,830 570,830 570,1373" fill="url(#cyberWindows)" opacity="0.5"/>

<polygon points="590,1373 590,790 660,790 660,750 710,750 710,810 750,810 750,1373" fill="url(#cyberMidTowers)"/>
<polygon points="590,1373 590,790 660,790 660,750 710,750 710,810 750,810 750,1373" fill="url(#cyberWindows)" opacity="0.45"/>

<!-- Skybridge left -->
<rect x="180" y="820" width="120" height="12" fill="#00f0ff" opacity="0.6"/>
<rect x="360" y="780" width="70" height="10" fill="#ff007f" opacity="0.7"/>

<!-- Right cluster -->
<polygon points="1280,1373 1280,810 1340,810 1340,750 1410,750 1410,830 1450,830 1450,1373" fill="url(#cyberMidTowers)"/>
<polygon points="1280,1373 1280,810 1340,810 1340,750 1410,750 1410,830 1450,830 1450,1373" fill="url(#cyberWindows)" opacity="0.45"/>

<polygon points="1470,1373 1470,760 1530,760 1530,710 1600,710 1600,770 1650,770 1650,1373" fill="url(#cyberMidTowers)"/>
<polygon points="1470,1373 1470,760 1530,760 1530,710 1600,710 1600,770 1650,770 1650,1373" fill="url(#cyberWindows)" opacity="0.5"/>

<polygon points="1670,1373 1670,820 1740,820 1740,770 1810,770 1810,840 1860,840 1860,1373" fill="url(#cyberMidTowers)"/>
<polygon points="1670,1373 1670,820 1740,820 1740,770 1810,770 1810,840 1860,840 1860,1373" fill="url(#cyberWindows)" opacity="0.45"/>

<polygon points="1880,1373 1880,790 1950,790 1950,740 2020,740 2020,1373" fill="url(#cyberMidTowers)"/>
<polygon points="1880,1373 1880,790 1950,790 1950,740 2020,740 2020,1373" fill="url(#cyberWindows)" opacity="0.5"/>

<!-- Skybridge right -->
<rect x="1430" y="780" width="60" height="10" fill="#00f0ff" opacity="0.7"/>
<rect x="1620" y="790" width="80" height="12" fill="#ff007f" opacity="0.6"/>
</svg>`,
      front: `<svg class="parallax-layer layer-4" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="cyberLayer4Grad" x1="1024" y1="800" x2="1024" y2="1373" gradientUnits="userSpaceOnUse">
        <stop stop-color="#120524"/>
        <stop offset="0.7" stop-color="#1e0836"/>
        <stop offset="1" stop-color="#290b47"/>
      </linearGradient>
      <linearGradient id="maglevGlow" x1="0" y1="960" x2="2048" y2="960" gradientUnits="userSpaceOnUse">
        <stop stop-color="#00f0ff"/>
        <stop offset="0.5" stop-color="#ff007f"/>
        <stop offset="1" stop-color="#00f0ff"/>
      </linearGradient>
    
</defs>

      <!-- Left massive tower -->
      <polygon points="0,1373 0,860 180,820 280,820 280,870 340,870 340,1373" fill="url(#cyberLayer4Grad)"/>
      <line x1="180" y1="820" x2="180" y2="1373" stroke="#00f0ff" stroke-width="2" opacity="0.6"/>

      <!-- Center-left tower -->
      <polygon points="460,1373 460,890 560,870 660,870 660,930 720,930 720,1373" fill="url(#cyberLayer4Grad)"/>
      <line x1="560" y1="870" x2="560" y2="1373" stroke="#ff007f" stroke-width="2" opacity="0.6"/>

      <!-- Center-right tower -->
      <polygon points="1320,1373 1320,910 1390,880 1480,880 1480,940 1560,940 1560,1373" fill="url(#cyberLayer4Grad)"/>
      <line x1="1390" y1="880" x2="1390" y2="1373" stroke="#00f0ff" stroke-width="2" opacity="0.6"/>

      <!-- Right massive tower -->
      <polygon points="1680,1373 1680,840 1780,800 1900,800 1900,860 2048,860 2048,1373" fill="url(#cyberLayer4Grad)"/>
      <line x1="1780" y1="800" x2="1780" y2="1373" stroke="#ff007f" stroke-width="2" opacity="0.6"/>
    

      <!-- Monorail support pillars -->
      <rect x="220" y="960" width="30" height="413" fill="#0d041a"/>
      <rect x="580" y="980" width="30" height="393" fill="#0d041a"/>
      <rect x="1000" y="995" width="32" height="378" fill="#0d041a"/>
      <rect x="1440" y="980" width="30" height="393" fill="#0d041a"/>
      <rect x="1820" y="960" width="30" height="413" fill="#0d041a"/>

      <!-- Track beam -->
      <path d="M-50 970 Q1024 1020 2098 970 L2098 995 Q1024 1045 -50 995 Z" fill="#140624"/>
      <!-- Glowing light rail top -->
      <path d="M-50 968 Q1024 1018 2098 968" stroke="url(#maglevGlow)" stroke-width="4" fill="none"/>
      <!-- Glowing light rail bottom -->
      <path d="M-50 995 Q1024 1045 2098 995" stroke="#00f0ff" stroke-width="2" fill="none" opacity="0.8"/>

      <!-- High-speed Maglev Train crossing track -->
      <g>
        <!-- Train body -->
        <path d="M850 975 Q960 985 1070 985 Q1180 985 1250 977 L1248 992 Q1180 1000 1070 1000 Q960 1000 852 990 Z" fill="#e0f7fa"/>
        <!-- Window strip -->
        <path d="M880 979 L1220 982 L1218 986 L880 983 Z" fill="#00f0ff"/>
        <!-- Motion blur trail -->
        <line x1="720" y1="980" x2="850" y2="980" stroke="#00f0ff" stroke-width="3" opacity="0.6"/>
        <line x1="680" y1="984" x2="850" y2="984" stroke="#ff007f" stroke-width="2" opacity="0.5"/>
      </g>
    
</svg>
<svg class="parallax-layer layer-5" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="cyberLayer5Grad" x1="1024" y1="920" x2="1024" y2="1373" gradientUnits="userSpaceOnUse">
        <stop stop-color="#0b0318"/>
        <stop offset="0.6" stop-color="#150628"/>
        <stop offset="1" stop-color="#1f0836"/>
      </linearGradient>
    
</defs>

      <!-- Left side complex -->
      <polygon points="0,1373 0,980 140,980 140,950 260,950 320,1020 320,1373" fill="url(#cyberLayer5Grad)"/>
      <!-- Rooftop water tank -->
      <rect x="60" y="930" width="50" height="50" rx="4" fill="#080212"/>
      <line x1="70" y1="980" x2="60" y2="1010" stroke="#00f0ff" stroke-width="2"/>
      <line x1="100" y1="980" x2="110" y2="1010" stroke="#00f0ff" stroke-width="2"/>
      <!-- AC ducts -->
      <rect x="160" y="920" width="70" height="30" fill="#0c0418"/>
      <circle cx="195" cy="935" r="10" stroke="#ff007f" stroke-width="2" fill="none"/>

      <!-- Large Neon Billboard Left: "ARIX" -->
      <g>
        <rect x="420" y="950" width="180" height="70" rx="6" fill="#05010d" stroke="#00f0ff" stroke-width="3"/>
        <text x="510" y="998" font-family="'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="34" fill="#00f0ff" text-anchor="middle" letter-spacing="4">ARIX</text>
        <!-- Support scaffolding -->
        <line x1="440" y1="1020" x2="430" y2="1080" stroke="#00f0ff" stroke-width="2" opacity="0.6"/>
        <line x1="580" y1="1020" x2="590" y2="1080" stroke="#00f0ff" stroke-width="2" opacity="0.6"/>
        <line x1="440" y1="1020" x2="590" y2="1080" stroke="#00f0ff" stroke-width="1.5" opacity="0.4"/>
      </g>

      <!-- Center satellite dishes -->
      <path d="M960 1060 Q990 1020 1030 1030 L1000 1070 Z" fill="#080212" stroke="#00f0ff" stroke-width="1.5"/>
      <line x1="995" y1="1070" x2="995" y2="1110" stroke="#ff007f" stroke-width="2"/>

      <!-- Large Neon Sign Right: "CYBER" -->
      <g>
        <rect x="1460" y="960" width="200" height="75" rx="6" fill="#05010d" stroke="#ff007f" stroke-width="3"/>
        <text x="1560" y="1010" font-family="'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="32" fill="#ff007f" text-anchor="middle" letter-spacing="5">CYBER</text>
        <line x1="1490" y1="1035" x2="1480" y2="1090" stroke="#ff007f" stroke-width="2" opacity="0.6"/>
        <line x1="1630" y1="1035" x2="1640" y2="1090" stroke="#ff007f" stroke-width="2" opacity="0.6"/>
      </g>

      <!-- Right side complex -->
      <polygon points="1740,1373 1740,1030 1820,970 1940,970 1940,1010 2048,1010 2048,1373" fill="url(#cyberLayer5Grad)"/>
    
</svg>
<svg class="parallax-layer layer-6" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="cyberLayer6Grad" x1="1024" y1="980" x2="1024" y2="1373" gradientUnits="userSpaceOnUse">
        <stop stop-color="#06020e"/>
        <stop offset="0.6" stop-color="#0f031c"/>
        <stop offset="1" stop-color="#18052a"/>
      </linearGradient>
    
</defs>

      <!-- Left foreground high-rise flank -->
      <polygon points="0,1373 0,1020 180,990 280,1040 380,1040 380,1373" fill="url(#cyberLayer6Grad)"/>

      <!-- Vertical Neon Signboard Left (Glowing Cyan & Pink) -->
      <g>
        <rect x="220" y="1030" width="36" height="220" rx="4" fill="#04010a" stroke="#00f0ff" stroke-width="2.5"/>
        <text x="238" y="1070" font-family="'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="24" fill="#00f0ff" text-anchor="middle">ク</text>
        <text x="238" y="1115" font-family="'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="24" fill="#00f0ff" text-anchor="middle">ラ</text>
        <text x="238" y="1160" font-family="'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="24" fill="#00f0ff" text-anchor="middle">ウ</text>
        <text x="238" y="1205" font-family="'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="24" fill="#00f0ff" text-anchor="middle">ド</text>
      </g>

      <!-- Right foreground high-rise flank -->
      <polygon points="1680,1373 1680,1050 1780,1010 1920,1010 2048,1040 2048,1373" fill="url(#cyberLayer6Grad)"/>

      <!-- Vertical Neon Signboard Right (Glowing Magenta & Yellow) -->
      <g>
        <rect x="1800" y="1020" width="36" height="240" rx="4" fill="#04010a" stroke="#ff007f" stroke-width="2.5"/>
        <text x="1818" y="1065" font-family="'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="24" fill="#ff007f" text-anchor="middle">電</text>
        <text x="1818" y="1115" font-family="'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="24" fill="#ff007f" text-anchor="middle">脳</text>
        <text x="1818" y="1165" font-family="'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="24" fill="#ff007f" text-anchor="middle">都</text>
        <text x="1818" y="1215" font-family="'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="24" fill="#ff007f" text-anchor="middle">市</text>
      </g>

      <!-- Crane Arm silhouette on top of building -->
      <path d="M1720 1050 L1720 940 L1600 890 L1840 890 L1720 940" stroke="#00f0ff" stroke-width="2" fill="none" opacity="0.7"/>
      <line x1="1650" y1="890" x2="1650" y2="950" stroke="#00f0ff" stroke-width="1.5" opacity="0.6"/>

      <!-- Catenary high-voltage power cables spanning across -->
      <path d="M0 1060 Q500 1140 1000 1110 Q1500 1080 2048 1070" stroke="#00f0ff" stroke-width="1.8" fill="none" opacity="0.4"/>
      <path d="M0 1090 Q500 1170 1000 1140 Q1500 1110 2048 1100" stroke="#ff007f" stroke-width="1.5" fill="none" opacity="0.35"/>
    
</svg>
<svg class="parallax-layer layer-7" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="cyberLayer7Grad" x1="1024" y1="1100" x2="1024" y2="1373" gradientUnits="userSpaceOnUse">
        <stop stop-color="#020006"/>
        <stop offset="1" stop-color="#080210"/>
      </linearGradient>
      <radialGradient id="droneGlow" cx="620" cy="1130" r="30" gradientUnits="userSpaceOnUse">
        <stop stop-color="#00f0ff"/>
        <stop offset="0.5" stop-color="#00f0ff" stop-opacity="0.4"/>
        <stop offset="1" stop-color="#020006" stop-opacity="0"/>
      </radialGradient>
    
</defs>

      <!-- Foreground rooftop ledge with edge profile -->
      <polygon points="0,1373 0,1190 480,1190 540,1230 1520,1230 1580,1190 2048,1190 2048,1373" fill="url(#cyberLayer7Grad)"/>

      <!-- Industrial safety railing along the roof edge -->
      <g stroke="#1a0a2a" stroke-width="4">
        <line x1="0" y1="1150" x2="480" y2="1150"/>
        <line x1="0" y1="1170" x2="480" y2="1170"/>
        <line x1="80" y1="1150" x2="80" y2="1190"/>
        <line x1="200" y1="1150" x2="200" y2="1190"/>
        <line x1="320" y1="1150" x2="320" y2="1190"/>
        <line x1="440" y1="1150" x2="440" y2="1190"/>

        <line x1="1580" y1="1150" x2="2048" y2="1150"/>
        <line x1="1580" y1="1170" x2="2048" y2="1170"/>
        <line x1="1640" y1="1150" x2="1640" y2="1190"/>
        <line x1="1760" y1="1150" x2="1760" y2="1190"/>
        <line x1="1880" y1="1150" x2="1880" y2="1190"/>
        <line x1="2000" y1="1150" x2="2000" y2="1190"/>
      </g>

      <!-- Hovering Cyber Surveillance Drone -->
      <g>
        <!-- Drone chassis -->
        <rect x="580" y="1120" width="80" height="20" rx="5" fill="#04010a"/>
        <!-- Rotor arms -->
        <line x1="560" y1="1115" x2="600" y2="1125" stroke="#1f0a33" stroke-width="3"/>
        <line x1="680" y1="1115" x2="640" y2="1125" stroke="#1f0a33" stroke-width="3"/>
        <!-- Rotor discs -->
        <ellipse cx="550" cy="1115" rx="25" ry="3" fill="#00f0ff" opacity="0.6"/>
        <ellipse cx="690" cy="1115" rx="25" ry="3" fill="#00f0ff" opacity="0.6"/>
        <!-- Glowing sensor eye -->
        <circle cx="620" cy="1130" r="16" fill="url(#droneGlow)"/>
        <circle cx="620" cy="1130" r="5" fill="#00f0ff"/>
      </g>

      <!-- Foreground thick cables framing top-left and top-right -->
      <path d="M0 0 Q400 120 700 80" stroke="#04010a" stroke-width="5" fill="none"/>
      <path d="M0 30 Q450 160 720 110" stroke="#04010a" stroke-width="4" fill="none"/>
      <path d="M1400 70 Q1700 140 2048 20" stroke="#04010a" stroke-width="5" fill="none"/>
    
</svg>`
    },
    'aurora': {
      back: `<svg class="parallax-layer layer-bg" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="auroraSky" x1="1024" y1="0" x2="1024" y2="1373" gradientUnits="userSpaceOnUse">
        <stop stop-color="#01060f"/>
        <stop offset="0.45" stop-color="#021422"/>
        <stop offset="0.75" stop-color="#042638"/>
        <stop offset="1" stop-color="#073a4d"/>
      </linearGradient>
    
</defs>

      <rect width="2048" height="1373" fill="url(#auroraSky)"/>
      <g>
        <circle cx="53" cy="29" r="0.8" fill="#e6f7ff" opacity="0.30"/><circle cx="180" cy="112" r="2.4" fill="#e6f7ff" opacity="0.37"/><circle cx="307" cy="195" r="2.2" fill="#e6f7ff" opacity="0.44"/><circle cx="434" cy="278" r="2.1" fill="#e6f7ff" opacity="0.51"/><circle cx="561" cy="361" r="1.9" fill="#e6f7ff" opacity="0.58"/><circle cx="688" cy="444" r="1.7" fill="#e6f7ff" opacity="0.65"/><circle cx="815" cy="527" r="1.5" fill="#e6f7ff" opacity="0.72"/><circle cx="942" cy="610" r="1.3" fill="#e6f7ff" opacity="0.79"/><circle cx="1069" cy="693" r="1.2" fill="#e6f7ff" opacity="0.86"/><circle cx="1196" cy="76" r="1.0" fill="#e6f7ff" opacity="0.93"/><circle cx="1323" cy="159" r="0.8" fill="#e6f7ff" opacity="0.30"/><circle cx="1450" cy="242" r="2.4" fill="#e6f7ff" opacity="0.37"/><circle cx="1577" cy="325" r="2.2" fill="#e6f7ff" opacity="0.44"/><circle cx="1704" cy="408" r="2.1" fill="#e6f7ff" opacity="0.51"/><circle cx="1831" cy="491" r="1.9" fill="#e6f7ff" opacity="0.58"/><circle cx="1958" cy="574" r="1.7" fill="#e6f7ff" opacity="0.65"/><circle cx="37" cy="657" r="1.5" fill="#e6f7ff" opacity="0.72"/><circle cx="164" cy="40" r="1.3" fill="#e6f7ff" opacity="0.79"/><circle cx="291" cy="123" r="1.2" fill="#e6f7ff" opacity="0.86"/><circle cx="418" cy="206" r="1.0" fill="#e6f7ff" opacity="0.93"/><circle cx="545" cy="289" r="0.8" fill="#e6f7ff" opacity="0.30"/><circle cx="672" cy="372" r="2.4" fill="#e6f7ff" opacity="0.37"/><circle cx="799" cy="455" r="2.2" fill="#e6f7ff" opacity="0.44"/><circle cx="926" cy="538" r="2.1" fill="#e6f7ff" opacity="0.51"/><circle cx="1053" cy="621" r="1.9" fill="#e6f7ff" opacity="0.58"/><circle cx="1180" cy="4" r="1.7" fill="#e6f7ff" opacity="0.65"/><circle cx="1307" cy="87" r="1.5" fill="#e6f7ff" opacity="0.72"/><circle cx="1434" cy="170" r="1.3" fill="#e6f7ff" opacity="0.79"/><circle cx="1561" cy="253" r="1.2" fill="#e6f7ff" opacity="0.86"/><circle cx="1688" cy="336" r="1.0" fill="#e6f7ff" opacity="0.93"/><circle cx="1815" cy="419" r="0.8" fill="#e6f7ff" opacity="0.30"/><circle cx="1942" cy="502" r="2.4" fill="#e6f7ff" opacity="0.37"/><circle cx="21" cy="585" r="2.2" fill="#e6f7ff" opacity="0.44"/><circle cx="148" cy="668" r="2.1" fill="#e6f7ff" opacity="0.51"/><circle cx="275" cy="51" r="1.9" fill="#e6f7ff" opacity="0.58"/><circle cx="402" cy="134" r="1.7" fill="#e6f7ff" opacity="0.65"/><circle cx="529" cy="217" r="1.5" fill="#e6f7ff" opacity="0.72"/><circle cx="656" cy="300" r="1.3" fill="#e6f7ff" opacity="0.79"/><circle cx="783" cy="383" r="1.2" fill="#e6f7ff" opacity="0.86"/><circle cx="910" cy="466" r="1.0" fill="#e6f7ff" opacity="0.93"/><circle cx="1037" cy="549" r="0.8" fill="#e6f7ff" opacity="0.30"/><circle cx="1164" cy="632" r="2.4" fill="#e6f7ff" opacity="0.37"/><circle cx="1291" cy="15" r="2.2" fill="#e6f7ff" opacity="0.44"/><circle cx="1418" cy="98" r="2.1" fill="#e6f7ff" opacity="0.51"/><circle cx="1545" cy="181" r="1.9" fill="#e6f7ff" opacity="0.58"/><circle cx="1672" cy="264" r="1.7" fill="#e6f7ff" opacity="0.65"/><circle cx="1799" cy="347" r="1.5" fill="#e6f7ff" opacity="0.72"/><circle cx="1926" cy="430" r="1.3" fill="#e6f7ff" opacity="0.79"/><circle cx="5" cy="513" r="1.2" fill="#e6f7ff" opacity="0.86"/><circle cx="132" cy="596" r="1.0" fill="#e6f7ff" opacity="0.93"/><circle cx="259" cy="679" r="0.8" fill="#e6f7ff" opacity="0.30"/><circle cx="386" cy="62" r="2.4" fill="#e6f7ff" opacity="0.37"/><circle cx="513" cy="145" r="2.2" fill="#e6f7ff" opacity="0.44"/><circle cx="640" cy="228" r="2.1" fill="#e6f7ff" opacity="0.51"/><circle cx="767" cy="311" r="1.9" fill="#e6f7ff" opacity="0.58"/><circle cx="894" cy="394" r="1.7" fill="#e6f7ff" opacity="0.65"/><circle cx="1021" cy="477" r="1.5" fill="#e6f7ff" opacity="0.72"/><circle cx="1148" cy="560" r="1.3" fill="#e6f7ff" opacity="0.79"/><circle cx="1275" cy="643" r="1.2" fill="#e6f7ff" opacity="0.86"/><circle cx="1402" cy="26" r="1.0" fill="#e6f7ff" opacity="0.93"/><circle cx="1529" cy="109" r="0.8" fill="#e6f7ff" opacity="0.30"/><circle cx="1656" cy="192" r="2.4" fill="#e6f7ff" opacity="0.37"/><circle cx="1783" cy="275" r="2.2" fill="#e6f7ff" opacity="0.44"/><circle cx="1910" cy="358" r="2.1" fill="#e6f7ff" opacity="0.51"/><circle cx="2037" cy="441" r="1.9" fill="#e6f7ff" opacity="0.58"/><circle cx="116" cy="524" r="1.7" fill="#e6f7ff" opacity="0.65"/><circle cx="243" cy="607" r="1.5" fill="#e6f7ff" opacity="0.72"/><circle cx="370" cy="690" r="1.3" fill="#e6f7ff" opacity="0.79"/><circle cx="497" cy="73" r="1.2" fill="#e6f7ff" opacity="0.86"/><circle cx="624" cy="156" r="1.0" fill="#e6f7ff" opacity="0.93"/><circle cx="751" cy="239" r="0.8" fill="#e6f7ff" opacity="0.30"/><circle cx="878" cy="322" r="2.4" fill="#e6f7ff" opacity="0.37"/><circle cx="1005" cy="405" r="2.2" fill="#e6f7ff" opacity="0.44"/><circle cx="1132" cy="488" r="2.1" fill="#e6f7ff" opacity="0.51"/><circle cx="1259" cy="571" r="1.9" fill="#e6f7ff" opacity="0.58"/><circle cx="1386" cy="654" r="1.7" fill="#e6f7ff" opacity="0.65"/><circle cx="1513" cy="37" r="1.5" fill="#e6f7ff" opacity="0.72"/><circle cx="1640" cy="120" r="1.3" fill="#e6f7ff" opacity="0.79"/><circle cx="1767" cy="203" r="1.2" fill="#e6f7ff" opacity="0.86"/><circle cx="1894" cy="286" r="1.0" fill="#e6f7ff" opacity="0.93"/><circle cx="2021" cy="369" r="0.8" fill="#e6f7ff" opacity="0.30"/><circle cx="100" cy="452" r="2.4" fill="#e6f7ff" opacity="0.37"/><circle cx="227" cy="535" r="2.2" fill="#e6f7ff" opacity="0.44"/><circle cx="354" cy="618" r="2.1" fill="#e6f7ff" opacity="0.51"/><circle cx="481" cy="1" r="1.9" fill="#e6f7ff" opacity="0.58"/><circle cx="608" cy="84" r="1.7" fill="#e6f7ff" opacity="0.65"/><circle cx="735" cy="167" r="1.5" fill="#e6f7ff" opacity="0.72"/><circle cx="862" cy="250" r="1.3" fill="#e6f7ff" opacity="0.79"/><circle cx="989" cy="333" r="1.2" fill="#e6f7ff" opacity="0.86"/><circle cx="1116" cy="416" r="1.0" fill="#e6f7ff" opacity="0.93"/><circle cx="1243" cy="499" r="0.8" fill="#e6f7ff" opacity="0.30"/><circle cx="1370" cy="582" r="2.4" fill="#e6f7ff" opacity="0.37"/><circle cx="1497" cy="665" r="2.2" fill="#e6f7ff" opacity="0.44"/><circle cx="1624" cy="48" r="2.1" fill="#e6f7ff" opacity="0.51"/><circle cx="1751" cy="131" r="1.9" fill="#e6f7ff" opacity="0.58"/><circle cx="1878" cy="214" r="1.7" fill="#e6f7ff" opacity="0.65"/><circle cx="2005" cy="297" r="1.5" fill="#e6f7ff" opacity="0.72"/><circle cx="84" cy="380" r="1.3" fill="#e6f7ff" opacity="0.79"/><circle cx="211" cy="463" r="1.2" fill="#e6f7ff" opacity="0.86"/><circle cx="338" cy="546" r="1.0" fill="#e6f7ff" opacity="0.93"/><circle cx="465" cy="629" r="0.8" fill="#e6f7ff" opacity="0.30"/><circle cx="592" cy="12" r="2.4" fill="#e6f7ff" opacity="0.37"/><circle cx="719" cy="95" r="2.2" fill="#e6f7ff" opacity="0.44"/><circle cx="846" cy="178" r="2.1" fill="#e6f7ff" opacity="0.51"/><circle cx="973" cy="261" r="1.9" fill="#e6f7ff" opacity="0.58"/><circle cx="1100" cy="344" r="1.7" fill="#e6f7ff" opacity="0.65"/><circle cx="1227" cy="427" r="1.5" fill="#e6f7ff" opacity="0.72"/><circle cx="1354" cy="510" r="1.3" fill="#e6f7ff" opacity="0.79"/><circle cx="1481" cy="593" r="1.2" fill="#e6f7ff" opacity="0.86"/><circle cx="1608" cy="676" r="1.0" fill="#e6f7ff" opacity="0.93"/><circle cx="1735" cy="59" r="0.8" fill="#e6f7ff" opacity="0.30"/><circle cx="1862" cy="142" r="2.4" fill="#e6f7ff" opacity="0.37"/><circle cx="1989" cy="225" r="2.2" fill="#e6f7ff" opacity="0.44"/><circle cx="68" cy="308" r="2.1" fill="#e6f7ff" opacity="0.51"/><circle cx="195" cy="391" r="1.9" fill="#e6f7ff" opacity="0.58"/><circle cx="322" cy="474" r="1.7" fill="#e6f7ff" opacity="0.65"/><circle cx="449" cy="557" r="1.5" fill="#e6f7ff" opacity="0.72"/><circle cx="576" cy="640" r="1.3" fill="#e6f7ff" opacity="0.79"/><circle cx="703" cy="23" r="1.2" fill="#e6f7ff" opacity="0.86"/><circle cx="830" cy="106" r="1.0" fill="#e6f7ff" opacity="0.93"/><circle cx="957" cy="189" r="0.8" fill="#e6f7ff" opacity="0.30"/><circle cx="1084" cy="272" r="2.4" fill="#e6f7ff" opacity="0.37"/><circle cx="1211" cy="355" r="2.2" fill="#e6f7ff" opacity="0.44"/><circle cx="1338" cy="438" r="2.1" fill="#e6f7ff" opacity="0.51"/><circle cx="1465" cy="521" r="1.9" fill="#e6f7ff" opacity="0.58"/><circle cx="1592" cy="604" r="1.7" fill="#e6f7ff" opacity="0.65"/><circle cx="1719" cy="687" r="1.5" fill="#e6f7ff" opacity="0.72"/><circle cx="1846" cy="70" r="1.3" fill="#e6f7ff" opacity="0.79"/><circle cx="1973" cy="153" r="1.2" fill="#e6f7ff" opacity="0.86"/><circle cx="52" cy="236" r="1.0" fill="#e6f7ff" opacity="0.93"/><circle cx="179" cy="319" r="0.8" fill="#e6f7ff" opacity="0.30"/><circle cx="306" cy="402" r="2.4" fill="#e6f7ff" opacity="0.37"/><circle cx="433" cy="485" r="2.2" fill="#e6f7ff" opacity="0.44"/><circle cx="560" cy="568" r="2.1" fill="#e6f7ff" opacity="0.51"/><circle cx="687" cy="651" r="1.9" fill="#e6f7ff" opacity="0.58"/><circle cx="814" cy="34" r="1.7" fill="#e6f7ff" opacity="0.65"/><circle cx="941" cy="117" r="1.5" fill="#e6f7ff" opacity="0.72"/><circle cx="1068" cy="200" r="1.3" fill="#e6f7ff" opacity="0.79"/><circle cx="1195" cy="283" r="1.2" fill="#e6f7ff" opacity="0.86"/><circle cx="1322" cy="366" r="1.0" fill="#e6f7ff" opacity="0.93"/><circle cx="1449" cy="449" r="0.8" fill="#e6f7ff" opacity="0.30"/><circle cx="1576" cy="532" r="2.4" fill="#e6f7ff" opacity="0.37"/><circle cx="1703" cy="615" r="2.2" fill="#e6f7ff" opacity="0.44"/><circle cx="1830" cy="698" r="2.1" fill="#e6f7ff" opacity="0.51"/><circle cx="1957" cy="81" r="1.9" fill="#e6f7ff" opacity="0.58"/><circle cx="36" cy="164" r="1.7" fill="#e6f7ff" opacity="0.65"/><circle cx="163" cy="247" r="1.5" fill="#e6f7ff" opacity="0.72"/><circle cx="290" cy="330" r="1.3" fill="#e6f7ff" opacity="0.79"/><circle cx="417" cy="413" r="1.2" fill="#e6f7ff" opacity="0.86"/><circle cx="544" cy="496" r="1.0" fill="#e6f7ff" opacity="0.93"/><circle cx="671" cy="579" r="0.8" fill="#e6f7ff" opacity="0.30"/><circle cx="798" cy="662" r="2.4" fill="#e6f7ff" opacity="0.37"/><circle cx="925" cy="45" r="2.2" fill="#e6f7ff" opacity="0.44"/><circle cx="1052" cy="128" r="2.1" fill="#e6f7ff" opacity="0.51"/><circle cx="1179" cy="211" r="1.9" fill="#e6f7ff" opacity="0.58"/><circle cx="1306" cy="294" r="1.7" fill="#e6f7ff" opacity="0.65"/><circle cx="1433" cy="377" r="1.5" fill="#e6f7ff" opacity="0.72"/><circle cx="1560" cy="460" r="1.3" fill="#e6f7ff" opacity="0.79"/><circle cx="1687" cy="543" r="1.2" fill="#e6f7ff" opacity="0.86"/><circle cx="1814" cy="626" r="1.0" fill="#e6f7ff" opacity="0.93"/>
      </g>
    
</svg>
<svg class="parallax-layer layer-1" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="auroraCurtain1" x1="200" y1="150" x2="1800" y2="600" gradientUnits="userSpaceOnUse">
        <stop stop-color="#00ff88" stop-opacity="0.85"/>
        <stop offset="0.4" stop-color="#00e5ff" stop-opacity="0.9"/>
        <stop offset="0.7" stop-color="#38bdf8" stop-opacity="0.6"/>
        <stop offset="1" stop-color="#a855f7" stop-opacity="0.3"/>
      </linearGradient>
      <linearGradient id="auroraCurtain2" x1="100" y1="250" x2="1900" y2="650" gradientUnits="userSpaceOnUse">
        <stop stop-color="#10b981" stop-opacity="0.75"/>
        <stop offset="0.5" stop-color="#06b6d4" stop-opacity="0.85"/>
        <stop offset="1" stop-color="#8b5cf6" stop-opacity="0.4"/>
      </linearGradient>
      <radialGradient id="moonGlow" cx="1720" cy="240" r="120" gradientUnits="userSpaceOnUse">
        <stop stop-color="#e0f2fe" stop-opacity="0.3"/>
        <stop offset="1" stop-color="#021422" stop-opacity="0"/>
      </radialGradient>
    
</defs>

      <!-- Crescent moon with halo -->
      <circle cx="1720" cy="240" r="100" fill="url(#moonGlow)"/>
      <circle cx="1720" cy="240" r="32" fill="#f0f9ff"/>
      <circle cx="1732" cy="235" r="28" fill="#021422"/>

      <!-- Aurora Wave Ribbon 1 (Top Harmonic) -->
      <path d="M-100 360 Q380 140 850 310 Q1320 480 1780 260 Q1980 180 2150 280 L2150 580 Q1780 480 1320 620 Q850 490 -100 580 Z" fill="url(#auroraCurtain1)" opacity="0.8"/>

      <!-- Aurora Wave Ribbon 2 (Lower Harmonic) -->
      <path d="M-100 440 Q450 220 980 390 Q1510 560 2150 340 L2150 680 Q1510 680 980 540 Q450 720 -100 640 Z" fill="url(#auroraCurtain2)" opacity="0.65"/>
    
</svg>
<svg class="parallax-layer layer-2" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="auroraGlaciers" x1="1024" y1="480" x2="1024" y2="1373" gradientUnits="userSpaceOnUse">
        <stop stop-color="#0a2538"/>
        <stop offset="0.5" stop-color="#0f344c"/>
        <stop offset="1" stop-color="#154260"/>
      </linearGradient>
      <linearGradient id="snowGlow" x1="1024" y1="480" x2="1024" y2="850" gradientUnits="userSpaceOnUse">
        <stop stop-color="#a7f3d0" stop-opacity="0.8"/>
        <stop offset="1" stop-color="#0a2538" stop-opacity="0"/>
      </linearGradient>
    
</defs>

      <path d="
      M0 1373 
      V760 L90 710 L160 740 L260 660 L380 720 L510 590 L620 680 L760 520 L870 660 L990 560 
      L1120 690 L1260 530 L1380 670 L1520 570 L1650 710 L1780 610 L1910 730 L2048 640 
      V1373 H0 Z
    " fill="url(#auroraGlaciers)"/>
      
      <polygon points="510,590 480,680 510,700 550,670" fill="url(#snowGlow)"/>
      <polygon points="760,520 720,620 760,650 800,610" fill="url(#snowGlow)"/>
      <polygon points="990,560 950,650 990,670 1030,640" fill="url(#snowGlow)"/>
      <polygon points="1260,530 1220,630 1260,660 1300,620" fill="url(#snowGlow)"/>
      <polygon points="1520,570 1480,660 1520,680 1560,650" fill="url(#snowGlow)"/>
      <polygon points="1780,610 1740,690 1780,710 1820,680" fill="url(#snowGlow)"/>
    
    
</svg>
<svg class="parallax-layer layer-3" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="auroraMidCliffs" x1="1024" y1="680" x2="1024" y2="1373" gradientUnits="userSpaceOnUse">
        <stop stop-color="#081e2b"/>
        <stop offset="0.6" stop-color="#0d2b3c"/>
        <stop offset="1" stop-color="#12384e"/>
      </linearGradient>
    
</defs>
<path d="
      M0 1373 
      V840 L120 790 L240 850 L380 770 L520 840 L680 750 L840 830 L980 760 
      L1140 840 L1310 750 L1480 840 L1660 760 L1840 850 L2048 780 
      V1373 H0 Z
    " fill="url(#auroraMidCliffs)"/>
</svg>`,
      front: `<svg class="parallax-layer layer-4" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="fjordWater" x1="1024" y1="840" x2="1024" y2="1373" gradientUnits="userSpaceOnUse">
        <stop stop-color="#051824"/>
        <stop offset="0.5" stop-color="#092332"/>
        <stop offset="1" stop-color="#0f3448"/>
      </linearGradient>
      <linearGradient id="waterReflection" x1="0" y1="900" x2="2048" y2="900" gradientUnits="userSpaceOnUse">
        <stop stop-color="#00ff88" stop-opacity="0.15"/>
        <stop offset="0.3" stop-color="#00e5ff" stop-opacity="0.3"/>
        <stop offset="0.7" stop-color="#00ff88" stop-opacity="0.35"/>
        <stop offset="1" stop-color="#00e5ff" stop-opacity="0.15"/>
      </linearGradient>
    
</defs>

      <rect y="840" width="2048" height="533" fill="url(#fjordWater)"/>
      <g>
        <ellipse cx="1024" cy="860" rx="400" ry="2" fill="url(#waterReflection)"/><ellipse cx="450" cy="864" rx="160" ry="1.5" fill="url(#waterReflection)"/><ellipse cx="1600" cy="866" rx="160" ry="1.5" fill="url(#waterReflection)"/><ellipse cx="1024" cy="872" rx="496" ry="2" fill="url(#waterReflection)"/><ellipse cx="450" cy="876" rx="198" ry="1.5" fill="url(#waterReflection)"/><ellipse cx="1600" cy="878" rx="198" ry="1.5" fill="url(#waterReflection)"/><ellipse cx="1024" cy="884" rx="592" ry="2" fill="url(#waterReflection)"/><ellipse cx="450" cy="888" rx="237" ry="1.5" fill="url(#waterReflection)"/><ellipse cx="1600" cy="890" rx="237" ry="1.5" fill="url(#waterReflection)"/><ellipse cx="1024" cy="896" rx="688" ry="2" fill="url(#waterReflection)"/><ellipse cx="450" cy="900" rx="275" ry="1.5" fill="url(#waterReflection)"/><ellipse cx="1600" cy="902" rx="275" ry="1.5" fill="url(#waterReflection)"/><ellipse cx="1024" cy="908" rx="784" ry="2" fill="url(#waterReflection)"/><ellipse cx="450" cy="912" rx="314" ry="1.5" fill="url(#waterReflection)"/><ellipse cx="1600" cy="914" rx="314" ry="1.5" fill="url(#waterReflection)"/><ellipse cx="1024" cy="920" rx="880" ry="2" fill="url(#waterReflection)"/><ellipse cx="450" cy="924" rx="352" ry="1.5" fill="url(#waterReflection)"/><ellipse cx="1600" cy="926" rx="352" ry="1.5" fill="url(#waterReflection)"/><ellipse cx="1024" cy="932" rx="976" ry="2" fill="url(#waterReflection)"/><ellipse cx="450" cy="936" rx="390" ry="1.5" fill="url(#waterReflection)"/><ellipse cx="1600" cy="938" rx="390" ry="1.5" fill="url(#waterReflection)"/><ellipse cx="1024" cy="944" rx="1072" ry="2" fill="url(#waterReflection)"/><ellipse cx="450" cy="948" rx="429" ry="1.5" fill="url(#waterReflection)"/><ellipse cx="1600" cy="950" rx="429" ry="1.5" fill="url(#waterReflection)"/><ellipse cx="1024" cy="956" rx="1168" ry="2" fill="url(#waterReflection)"/><ellipse cx="450" cy="960" rx="467" ry="1.5" fill="url(#waterReflection)"/><ellipse cx="1600" cy="962" rx="467" ry="1.5" fill="url(#waterReflection)"/>
      </g>
    
</svg>
<svg class="parallax-layer layer-5" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="auroraPinesMid" x1="1024" y1="860" x2="1024" y2="1373" gradientUnits="userSpaceOnUse">
        <stop stop-color="#041520"/>
        <stop offset="0.5" stop-color="#07202e"/>
        <stop offset="1" stop-color="#0a2a3b"/>
      </linearGradient>
    
</defs>
<path d="M0 1373 V920 L-10 930 L0 904 L10 930 L20 930 L30 904 L40 930 L50 930 L60 908 L70 930 L80 930 L90 910 L100 930 L110 930 L120 908 L130 930 L140 930 L150 902 L160 930 L170 930 L180 896 L190 930 L200 930 L210 894 L220 930 L230 930 L240 900 L250 930 L260 930 L270 909 L280 930 L290 930 L300 917 L310 930 L320 930 L330 921 L340 930 L350 930 L360 918 L370 930 L380 930 L390 915 L400 930 L410 930 L420 914 L430 930 L440 930 L450 918 L460 930 L470 930 L480 926 L490 930 L500 930 L510 930 L520 930 L530 930 L540 928 L550 930 L560 930 L570 920 L580 930 L590 930 L600 911 L610 930 L620 930 L630 904 L640 930 L650 930 L660 904 L670 930 L680 930 L690 908 L700 930 L710 930 L720 910 L730 930 L740 930 L750 908 L760 930 L770 930 L780 902 L790 930 L800 930 L810 895 L820 930 L830 930 L840 894 L850 930 L860 930 L870 900 L880 930 L890 930 L900 910 L910 930 L920 930 L930 917 L940 930 L950 930 L960 921 L970 930 L980 930 L990 918 L1000 930 L1010 930 L1020 914 L1030 930 L1040 930 L1050 914 L1060 930 L1070 930 L1080 919 L1090 930 L1100 930 L1110 926 L1120 930 L1130 930 L1140 930 L1150 930 L1160 930 L1170 927 L1180 930 L1190 930 L1200 919 L1210 930 L1220 930 L1230 910 L1240 930 L1250 930 L1260 904 L1270 930 L1280 930 L1290 904 L1300 930 L1310 930 L1320 908 L1330 930 L1340 930 L1350 910 L1360 930 L1370 930 L1380 908 L1390 930 L1400 930 L1410 901 L1420 930 L1430 930 L1440 895 L1450 930 L1460 930 L1470 894 L1480 930 L1490 930 L1500 900 L1510 930 L1520 930 L1530 910 L1540 930 L1550 930 L1560 918 L1570 930 L1580 930 L1590 920 L1600 930 L1610 930 L1620 918 L1630 930 L1640 930 L1650 914 L1660 930 L1670 930 L1680 914 L1690 930 L1700 930 L1710 919 L1720 930 L1730 930 L1740 926 L1750 930 L1760 930 L1770 930 L1780 930 L1790 930 L1800 927 L1810 930 L1820 930 L1830 918 L1840 930 L1850 930 L1860 910 L1870 930 L1880 930 L1890 904 L1900 930 L1910 930 L1920 904 L1930 930 L1940 930 L1950 908 L1960 930 L1970 930 L1980 910 L1990 930 L2000 930 L2010 908 L2020 930 L2030 930 L2040 901 L2050 930 L2060 930 L2070 895 L2080 930 V1373 H0 Z" fill="url(#auroraPinesMid)"/>
</svg>
<svg class="parallax-layer layer-6" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="auroraCliffsClose" x1="1024" y1="960" x2="1024" y2="1373" gradientUnits="userSpaceOnUse">
        <stop stop-color="#030e16"/>
        <stop offset="0.5" stop-color="#051722"/>
        <stop offset="1" stop-color="#08202d"/>
      </linearGradient>
    
</defs>

      <!-- Left granite crag -->
      <path d="M0 1373 V940 Q180 960 320 1020 Q440 1080 540 1140 L500 1373 H0 Z" fill="url(#auroraCliffsClose)"/>
      <!-- Wind-swept pine on left rock -->
      <polygon points="280,1020 270,960 280,960 275,920 285,920 280,880 290,920 285,920 295,960 285,960 300,1020" fill="#02080d"/>

      <!-- Right granite crag -->
      <path d="M2048 1373 V950 Q1860 970 1720 1030 Q1600 1090 1500 1160 L1560 1373 H2048 Z" fill="url(#auroraCliffsClose)"/>
      <!-- Wind-swept pine on right rock -->
      <polygon points="1760,1020 1750,950 1760,950 1755,910 1765,910 1760,870 1770,910 1765,910 1775,950 1765,950 1780,1020" fill="#02080d"/>
    
</svg>
<svg class="parallax-layer layer-7" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="cabinWindowGlow" x1="1680" y1="1170" x2="1710" y2="1200" gradientUnits="userSpaceOnUse">
        <stop stop-color="#ffbf00"/>
        <stop offset="1" stop-color="#ff7700"/>
      </linearGradient>
      <radialGradient id="windowHalo" cx="1695" cy="1185" r="45" gradientUnits="userSpaceOnUse">
        <stop stop-color="#ffaa00" stop-opacity="0.4"/>
        <stop offset="1" stop-color="#02080c" stop-opacity="0"/>
      </radialGradient>
    
</defs>

      <!-- Tall ancient pine tree left -->
      <polygon points="120,1373 110,1100 60,1120 110,1040 70,1055 110,980 80,990 110,920 90,930 115,860 125,860 145,930 130,920 155,990 130,980 165,1055 130,1040 180,1120 130,1100 140,1373" fill="#01060a"/>
      <!-- Secondary pine left -->
      <polygon points="40,1373 30,1150 0,1165 30,1100 5,1115 30,1050 15,1060 35,990 45,990 60,1060 45,1050 70,1115 45,1100 80,1165 50,1150 60,1373" fill="#01060a"/>
    

      <!-- Foreground shore -->
      <path d="M0 1373 L0 1260 Q500 1240 1024 1250 Q1600 1260 2048 1220 L2048 1373 Z" fill="#01060a"/>

      <!-- Right foreground pine -->
      <polygon points="1920,1373 1910,1060 1860,1080 1910,1000 1870,1015 1910,940 1880,950 1910,880 1890,890 1915,820 1925,820 1945,890 1930,880 1955,950 1930,940 1965,1015 1930,1000 1980,1080 1930,1060 1940,1373" fill="#01060a"/>

      <!-- Cozy wooden cabin -->
      <g>
        <!-- Cabin roof -->
        <polygon points="1640,1160 1700,1110 1760,1160" fill="#01060a"/>
        <!-- Cabin body -->
        <rect x="1650" y="1160" width="100" height="70" fill="#01060a"/>
        <!-- Window halo and warm glowing window -->
        <circle cx="1695" cy="1185" r="45" fill="url(#windowHalo)"/>
        <rect x="1680" y="1170" width="30" height="30" rx="3" fill="url(#cabinWindowGlow)"/>
        <!-- Window cross pane -->
        <line x1="1695" y1="1170" x2="1695" y2="1200" stroke="#01060a" stroke-width="2"/>
        <line x1="1680" y1="1185" x2="1710" y2="1185" stroke="#01060a" stroke-width="2"/>
      </g>
    
</svg>`
    },
    'nebula': {
      back: `<svg class="parallax-layer layer-bg" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="spaceVoid" x1="1024" y1="0" x2="1024" y2="1373" gradientUnits="userSpaceOnUse">
        <stop stop-color="#020008"/>
        <stop offset="0.5" stop-color="#08021c"/>
        <stop offset="1" stop-color="#140532"/>
      </linearGradient>
    
</defs>

      <rect width="2048" height="1373" fill="url(#spaceVoid)"/>
      <g>
        <circle cx="31" cy="47" r="0.8" fill="#c084fc" opacity="0.35"/><circle cx="188" cy="156" r="1.4" fill="#ffffff" opacity="0.77"/><circle cx="345" cy="265" r="2.0" fill="#ffffff" opacity="0.59"/><circle cx="502" cy="374" r="2.6" fill="#ffffff" opacity="0.41"/><circle cx="659" cy="483" r="1.2" fill="#c084fc" opacity="0.83"/><circle cx="816" cy="592" r="1.8" fill="#ffffff" opacity="0.65"/><circle cx="973" cy="701" r="2.4" fill="#ffffff" opacity="0.47"/><circle cx="1130" cy="810" r="1.0" fill="#ffffff" opacity="0.89"/><circle cx="1287" cy="919" r="1.6" fill="#c084fc" opacity="0.71"/><circle cx="1444" cy="1028" r="2.2" fill="#ffffff" opacity="0.53"/><circle cx="1601" cy="1137" r="0.8" fill="#ffffff" opacity="0.35"/><circle cx="1758" cy="1246" r="1.4" fill="#ffffff" opacity="0.77"/><circle cx="1915" cy="1355" r="2.0" fill="#c084fc" opacity="0.59"/><circle cx="24" cy="91" r="2.6" fill="#ffffff" opacity="0.41"/><circle cx="181" cy="200" r="1.2" fill="#ffffff" opacity="0.83"/><circle cx="338" cy="309" r="1.8" fill="#ffffff" opacity="0.65"/><circle cx="495" cy="418" r="2.4" fill="#c084fc" opacity="0.47"/><circle cx="652" cy="527" r="1.0" fill="#ffffff" opacity="0.89"/><circle cx="809" cy="636" r="1.6" fill="#ffffff" opacity="0.71"/><circle cx="966" cy="745" r="2.2" fill="#ffffff" opacity="0.53"/><circle cx="1123" cy="854" r="0.8" fill="#c084fc" opacity="0.35"/><circle cx="1280" cy="963" r="1.4" fill="#ffffff" opacity="0.77"/><circle cx="1437" cy="1072" r="2.0" fill="#ffffff" opacity="0.59"/><circle cx="1594" cy="1181" r="2.6" fill="#ffffff" opacity="0.41"/><circle cx="1751" cy="1290" r="1.2" fill="#c084fc" opacity="0.83"/><circle cx="1908" cy="26" r="1.8" fill="#ffffff" opacity="0.65"/><circle cx="17" cy="135" r="2.4" fill="#ffffff" opacity="0.47"/><circle cx="174" cy="244" r="1.0" fill="#ffffff" opacity="0.89"/><circle cx="331" cy="353" r="1.6" fill="#c084fc" opacity="0.71"/><circle cx="488" cy="462" r="2.2" fill="#ffffff" opacity="0.53"/><circle cx="645" cy="571" r="0.8" fill="#ffffff" opacity="0.35"/><circle cx="802" cy="680" r="1.4" fill="#ffffff" opacity="0.77"/><circle cx="959" cy="789" r="2.0" fill="#c084fc" opacity="0.59"/><circle cx="1116" cy="898" r="2.6" fill="#ffffff" opacity="0.41"/><circle cx="1273" cy="1007" r="1.2" fill="#ffffff" opacity="0.83"/><circle cx="1430" cy="1116" r="1.8" fill="#ffffff" opacity="0.65"/><circle cx="1587" cy="1225" r="2.4" fill="#c084fc" opacity="0.47"/><circle cx="1744" cy="1334" r="1.0" fill="#ffffff" opacity="0.89"/><circle cx="1901" cy="70" r="1.6" fill="#ffffff" opacity="0.71"/><circle cx="10" cy="179" r="2.2" fill="#ffffff" opacity="0.53"/><circle cx="167" cy="288" r="0.8" fill="#c084fc" opacity="0.35"/><circle cx="324" cy="397" r="1.4" fill="#ffffff" opacity="0.77"/><circle cx="481" cy="506" r="2.0" fill="#ffffff" opacity="0.59"/><circle cx="638" cy="615" r="2.6" fill="#ffffff" opacity="0.41"/><circle cx="795" cy="724" r="1.2" fill="#c084fc" opacity="0.83"/><circle cx="952" cy="833" r="1.8" fill="#ffffff" opacity="0.65"/><circle cx="1109" cy="942" r="2.4" fill="#ffffff" opacity="0.47"/><circle cx="1266" cy="1051" r="1.0" fill="#ffffff" opacity="0.89"/><circle cx="1423" cy="1160" r="1.6" fill="#c084fc" opacity="0.71"/><circle cx="1580" cy="1269" r="2.2" fill="#ffffff" opacity="0.53"/><circle cx="1737" cy="5" r="0.8" fill="#ffffff" opacity="0.35"/><circle cx="1894" cy="114" r="1.4" fill="#ffffff" opacity="0.77"/><circle cx="3" cy="223" r="2.0" fill="#c084fc" opacity="0.59"/><circle cx="160" cy="332" r="2.6" fill="#ffffff" opacity="0.41"/><circle cx="317" cy="441" r="1.2" fill="#ffffff" opacity="0.83"/><circle cx="474" cy="550" r="1.8" fill="#ffffff" opacity="0.65"/><circle cx="631" cy="659" r="2.4" fill="#c084fc" opacity="0.47"/><circle cx="788" cy="768" r="1.0" fill="#ffffff" opacity="0.89"/><circle cx="945" cy="877" r="1.6" fill="#ffffff" opacity="0.71"/><circle cx="1102" cy="986" r="2.2" fill="#ffffff" opacity="0.53"/><circle cx="1259" cy="1095" r="0.8" fill="#c084fc" opacity="0.35"/><circle cx="1416" cy="1204" r="1.4" fill="#ffffff" opacity="0.77"/><circle cx="1573" cy="1313" r="2.0" fill="#ffffff" opacity="0.59"/><circle cx="1730" cy="49" r="2.6" fill="#ffffff" opacity="0.41"/><circle cx="1887" cy="158" r="1.2" fill="#c084fc" opacity="0.83"/><circle cx="2044" cy="267" r="1.8" fill="#ffffff" opacity="0.65"/><circle cx="153" cy="376" r="2.4" fill="#ffffff" opacity="0.47"/><circle cx="310" cy="485" r="1.0" fill="#ffffff" opacity="0.89"/><circle cx="467" cy="594" r="1.6" fill="#c084fc" opacity="0.71"/><circle cx="624" cy="703" r="2.2" fill="#ffffff" opacity="0.53"/><circle cx="781" cy="812" r="0.8" fill="#ffffff" opacity="0.35"/><circle cx="938" cy="921" r="1.4" fill="#ffffff" opacity="0.77"/><circle cx="1095" cy="1030" r="2.0" fill="#c084fc" opacity="0.59"/><circle cx="1252" cy="1139" r="2.6" fill="#ffffff" opacity="0.41"/><circle cx="1409" cy="1248" r="1.2" fill="#ffffff" opacity="0.83"/><circle cx="1566" cy="1357" r="1.8" fill="#ffffff" opacity="0.65"/><circle cx="1723" cy="93" r="2.4" fill="#c084fc" opacity="0.47"/><circle cx="1880" cy="202" r="1.0" fill="#ffffff" opacity="0.89"/><circle cx="2037" cy="311" r="1.6" fill="#ffffff" opacity="0.71"/><circle cx="146" cy="420" r="2.2" fill="#ffffff" opacity="0.53"/><circle cx="303" cy="529" r="0.8" fill="#c084fc" opacity="0.35"/><circle cx="460" cy="638" r="1.4" fill="#ffffff" opacity="0.77"/><circle cx="617" cy="747" r="2.0" fill="#ffffff" opacity="0.59"/><circle cx="774" cy="856" r="2.6" fill="#ffffff" opacity="0.41"/><circle cx="931" cy="965" r="1.2" fill="#c084fc" opacity="0.83"/><circle cx="1088" cy="1074" r="1.8" fill="#ffffff" opacity="0.65"/><circle cx="1245" cy="1183" r="2.4" fill="#ffffff" opacity="0.47"/><circle cx="1402" cy="1292" r="1.0" fill="#ffffff" opacity="0.89"/><circle cx="1559" cy="28" r="1.6" fill="#c084fc" opacity="0.71"/><circle cx="1716" cy="137" r="2.2" fill="#ffffff" opacity="0.53"/><circle cx="1873" cy="246" r="0.8" fill="#ffffff" opacity="0.35"/><circle cx="2030" cy="355" r="1.4" fill="#ffffff" opacity="0.77"/><circle cx="139" cy="464" r="2.0" fill="#c084fc" opacity="0.59"/><circle cx="296" cy="573" r="2.6" fill="#ffffff" opacity="0.41"/><circle cx="453" cy="682" r="1.2" fill="#ffffff" opacity="0.83"/><circle cx="610" cy="791" r="1.8" fill="#ffffff" opacity="0.65"/><circle cx="767" cy="900" r="2.4" fill="#c084fc" opacity="0.47"/><circle cx="924" cy="1009" r="1.0" fill="#ffffff" opacity="0.89"/><circle cx="1081" cy="1118" r="1.6" fill="#ffffff" opacity="0.71"/><circle cx="1238" cy="1227" r="2.2" fill="#ffffff" opacity="0.53"/><circle cx="1395" cy="1336" r="0.8" fill="#c084fc" opacity="0.35"/><circle cx="1552" cy="72" r="1.4" fill="#ffffff" opacity="0.77"/><circle cx="1709" cy="181" r="2.0" fill="#ffffff" opacity="0.59"/><circle cx="1866" cy="290" r="2.6" fill="#ffffff" opacity="0.41"/><circle cx="2023" cy="399" r="1.2" fill="#c084fc" opacity="0.83"/><circle cx="132" cy="508" r="1.8" fill="#ffffff" opacity="0.65"/><circle cx="289" cy="617" r="2.4" fill="#ffffff" opacity="0.47"/><circle cx="446" cy="726" r="1.0" fill="#ffffff" opacity="0.89"/><circle cx="603" cy="835" r="1.6" fill="#c084fc" opacity="0.71"/><circle cx="760" cy="944" r="2.2" fill="#ffffff" opacity="0.53"/><circle cx="917" cy="1053" r="0.8" fill="#ffffff" opacity="0.35"/><circle cx="1074" cy="1162" r="1.4" fill="#ffffff" opacity="0.77"/><circle cx="1231" cy="1271" r="2.0" fill="#c084fc" opacity="0.59"/><circle cx="1388" cy="7" r="2.6" fill="#ffffff" opacity="0.41"/><circle cx="1545" cy="116" r="1.2" fill="#ffffff" opacity="0.83"/><circle cx="1702" cy="225" r="1.8" fill="#ffffff" opacity="0.65"/><circle cx="1859" cy="334" r="2.4" fill="#c084fc" opacity="0.47"/><circle cx="2016" cy="443" r="1.0" fill="#ffffff" opacity="0.89"/><circle cx="125" cy="552" r="1.6" fill="#ffffff" opacity="0.71"/><circle cx="282" cy="661" r="2.2" fill="#ffffff" opacity="0.53"/><circle cx="439" cy="770" r="0.8" fill="#c084fc" opacity="0.35"/><circle cx="596" cy="879" r="1.4" fill="#ffffff" opacity="0.77"/><circle cx="753" cy="988" r="2.0" fill="#ffffff" opacity="0.59"/><circle cx="910" cy="1097" r="2.6" fill="#ffffff" opacity="0.41"/><circle cx="1067" cy="1206" r="1.2" fill="#c084fc" opacity="0.83"/><circle cx="1224" cy="1315" r="1.8" fill="#ffffff" opacity="0.65"/><circle cx="1381" cy="51" r="2.4" fill="#ffffff" opacity="0.47"/><circle cx="1538" cy="160" r="1.0" fill="#ffffff" opacity="0.89"/><circle cx="1695" cy="269" r="1.6" fill="#c084fc" opacity="0.71"/><circle cx="1852" cy="378" r="2.2" fill="#ffffff" opacity="0.53"/><circle cx="2009" cy="487" r="0.8" fill="#ffffff" opacity="0.35"/><circle cx="118" cy="596" r="1.4" fill="#ffffff" opacity="0.77"/><circle cx="275" cy="705" r="2.0" fill="#c084fc" opacity="0.59"/><circle cx="432" cy="814" r="2.6" fill="#ffffff" opacity="0.41"/><circle cx="589" cy="923" r="1.2" fill="#ffffff" opacity="0.83"/><circle cx="746" cy="1032" r="1.8" fill="#ffffff" opacity="0.65"/><circle cx="903" cy="1141" r="2.4" fill="#c084fc" opacity="0.47"/><circle cx="1060" cy="1250" r="1.0" fill="#ffffff" opacity="0.89"/><circle cx="1217" cy="1359" r="1.6" fill="#ffffff" opacity="0.71"/><circle cx="1374" cy="95" r="2.2" fill="#ffffff" opacity="0.53"/><circle cx="1531" cy="204" r="0.8" fill="#c084fc" opacity="0.35"/><circle cx="1688" cy="313" r="1.4" fill="#ffffff" opacity="0.77"/><circle cx="1845" cy="422" r="2.0" fill="#ffffff" opacity="0.59"/><circle cx="2002" cy="531" r="2.6" fill="#ffffff" opacity="0.41"/><circle cx="111" cy="640" r="1.2" fill="#c084fc" opacity="0.83"/><circle cx="268" cy="749" r="1.8" fill="#ffffff" opacity="0.65"/><circle cx="425" cy="858" r="2.4" fill="#ffffff" opacity="0.47"/><circle cx="582" cy="967" r="1.0" fill="#ffffff" opacity="0.89"/><circle cx="739" cy="1076" r="1.6" fill="#c084fc" opacity="0.71"/><circle cx="896" cy="1185" r="2.2" fill="#ffffff" opacity="0.53"/><circle cx="1053" cy="1294" r="0.8" fill="#ffffff" opacity="0.35"/><circle cx="1210" cy="30" r="1.4" fill="#ffffff" opacity="0.77"/><circle cx="1367" cy="139" r="2.0" fill="#c084fc" opacity="0.59"/><circle cx="1524" cy="248" r="2.6" fill="#ffffff" opacity="0.41"/><circle cx="1681" cy="357" r="1.2" fill="#ffffff" opacity="0.83"/><circle cx="1838" cy="466" r="1.8" fill="#ffffff" opacity="0.65"/><circle cx="1995" cy="575" r="2.4" fill="#c084fc" opacity="0.47"/><circle cx="104" cy="684" r="1.0" fill="#ffffff" opacity="0.89"/><circle cx="261" cy="793" r="1.6" fill="#ffffff" opacity="0.71"/><circle cx="418" cy="902" r="2.2" fill="#ffffff" opacity="0.53"/><circle cx="575" cy="1011" r="0.8" fill="#c084fc" opacity="0.35"/><circle cx="732" cy="1120" r="1.4" fill="#ffffff" opacity="0.77"/><circle cx="889" cy="1229" r="2.0" fill="#ffffff" opacity="0.59"/><circle cx="1046" cy="1338" r="2.6" fill="#ffffff" opacity="0.41"/><circle cx="1203" cy="74" r="1.2" fill="#c084fc" opacity="0.83"/><circle cx="1360" cy="183" r="1.8" fill="#ffffff" opacity="0.65"/><circle cx="1517" cy="292" r="2.4" fill="#ffffff" opacity="0.47"/><circle cx="1674" cy="401" r="1.0" fill="#ffffff" opacity="0.89"/><circle cx="1831" cy="510" r="1.6" fill="#c084fc" opacity="0.71"/><circle cx="1988" cy="619" r="2.2" fill="#ffffff" opacity="0.53"/><circle cx="97" cy="728" r="0.8" fill="#ffffff" opacity="0.35"/><circle cx="254" cy="837" r="1.4" fill="#ffffff" opacity="0.77"/><circle cx="411" cy="946" r="2.0" fill="#c084fc" opacity="0.59"/><circle cx="568" cy="1055" r="2.6" fill="#ffffff" opacity="0.41"/><circle cx="725" cy="1164" r="1.2" fill="#ffffff" opacity="0.83"/><circle cx="882" cy="1273" r="1.8" fill="#ffffff" opacity="0.65"/><circle cx="1039" cy="9" r="2.4" fill="#c084fc" opacity="0.47"/><circle cx="1196" cy="118" r="1.0" fill="#ffffff" opacity="0.89"/><circle cx="1353" cy="227" r="1.6" fill="#ffffff" opacity="0.71"/><circle cx="1510" cy="336" r="2.2" fill="#ffffff" opacity="0.53"/><circle cx="1667" cy="445" r="0.8" fill="#c084fc" opacity="0.35"/><circle cx="1824" cy="554" r="1.4" fill="#ffffff" opacity="0.77"/><circle cx="1981" cy="663" r="2.0" fill="#ffffff" opacity="0.59"/><circle cx="90" cy="772" r="2.6" fill="#ffffff" opacity="0.41"/><circle cx="247" cy="881" r="1.2" fill="#c084fc" opacity="0.83"/><circle cx="404" cy="990" r="1.8" fill="#ffffff" opacity="0.65"/><circle cx="561" cy="1099" r="2.4" fill="#ffffff" opacity="0.47"/><circle cx="718" cy="1208" r="1.0" fill="#ffffff" opacity="0.89"/><circle cx="875" cy="1317" r="1.6" fill="#c084fc" opacity="0.71"/><circle cx="1032" cy="53" r="2.2" fill="#ffffff" opacity="0.53"/><circle cx="1189" cy="162" r="0.8" fill="#ffffff" opacity="0.35"/><circle cx="1346" cy="271" r="1.4" fill="#ffffff" opacity="0.77"/><circle cx="1503" cy="380" r="2.0" fill="#c084fc" opacity="0.59"/><circle cx="1660" cy="489" r="2.6" fill="#ffffff" opacity="0.41"/><circle cx="1817" cy="598" r="1.2" fill="#ffffff" opacity="0.83"/><circle cx="1974" cy="707" r="1.8" fill="#ffffff" opacity="0.65"/><circle cx="83" cy="816" r="2.4" fill="#c084fc" opacity="0.47"/><circle cx="240" cy="925" r="1.0" fill="#ffffff" opacity="0.89"/><circle cx="397" cy="1034" r="1.6" fill="#ffffff" opacity="0.71"/><circle cx="554" cy="1143" r="2.2" fill="#ffffff" opacity="0.53"/><circle cx="711" cy="1252" r="0.8" fill="#c084fc" opacity="0.35"/><circle cx="868" cy="1361" r="1.4" fill="#ffffff" opacity="0.77"/><circle cx="1025" cy="97" r="2.0" fill="#ffffff" opacity="0.59"/><circle cx="1182" cy="206" r="2.6" fill="#ffffff" opacity="0.41"/><circle cx="1339" cy="315" r="1.2" fill="#c084fc" opacity="0.83"/><circle cx="1496" cy="424" r="1.8" fill="#ffffff" opacity="0.65"/><circle cx="1653" cy="533" r="2.4" fill="#ffffff" opacity="0.47"/><circle cx="1810" cy="642" r="1.0" fill="#ffffff" opacity="0.89"/><circle cx="1967" cy="751" r="1.6" fill="#c084fc" opacity="0.71"/><circle cx="76" cy="860" r="2.2" fill="#ffffff" opacity="0.53"/><circle cx="233" cy="969" r="0.8" fill="#ffffff" opacity="0.35"/><circle cx="390" cy="1078" r="1.4" fill="#ffffff" opacity="0.77"/><circle cx="547" cy="1187" r="2.0" fill="#c084fc" opacity="0.59"/><circle cx="704" cy="1296" r="2.6" fill="#ffffff" opacity="0.41"/><circle cx="861" cy="32" r="1.2" fill="#ffffff" opacity="0.83"/><circle cx="1018" cy="141" r="1.8" fill="#ffffff" opacity="0.65"/><circle cx="1175" cy="250" r="2.4" fill="#c084fc" opacity="0.47"/><circle cx="1332" cy="359" r="1.0" fill="#ffffff" opacity="0.89"/><circle cx="1489" cy="468" r="1.6" fill="#ffffff" opacity="0.71"/><circle cx="1646" cy="577" r="2.2" fill="#ffffff" opacity="0.53"/><circle cx="1803" cy="686" r="0.8" fill="#c084fc" opacity="0.35"/><circle cx="1960" cy="795" r="1.4" fill="#ffffff" opacity="0.77"/><circle cx="69" cy="904" r="2.0" fill="#ffffff" opacity="0.59"/><circle cx="226" cy="1013" r="2.6" fill="#ffffff" opacity="0.41"/><circle cx="383" cy="1122" r="1.2" fill="#c084fc" opacity="0.83"/><circle cx="540" cy="1231" r="1.8" fill="#ffffff" opacity="0.65"/><circle cx="697" cy="1340" r="2.4" fill="#ffffff" opacity="0.47"/><circle cx="854" cy="76" r="1.0" fill="#ffffff" opacity="0.89"/><circle cx="1011" cy="185" r="1.6" fill="#c084fc" opacity="0.71"/><circle cx="1168" cy="294" r="2.2" fill="#ffffff" opacity="0.53"/><circle cx="1325" cy="403" r="0.8" fill="#ffffff" opacity="0.35"/><circle cx="1482" cy="512" r="1.4" fill="#ffffff" opacity="0.77"/><circle cx="1639" cy="621" r="2.0" fill="#c084fc" opacity="0.59"/><circle cx="1796" cy="730" r="2.6" fill="#ffffff" opacity="0.41"/><circle cx="1953" cy="839" r="1.2" fill="#ffffff" opacity="0.83"/><circle cx="62" cy="948" r="1.8" fill="#ffffff" opacity="0.65"/><circle cx="219" cy="1057" r="2.4" fill="#c084fc" opacity="0.47"/><circle cx="376" cy="1166" r="1.0" fill="#ffffff" opacity="0.89"/><circle cx="533" cy="1275" r="1.6" fill="#ffffff" opacity="0.71"/><circle cx="690" cy="11" r="2.2" fill="#ffffff" opacity="0.53"/>
      </g>
    
</svg>
<svg class="parallax-layer layer-1" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <radialGradient id="nebulaCore" cx="700" cy="520" r="600" gradientUnits="userSpaceOnUse">
        <stop stop-color="#c084fc" stop-opacity="0.8"/>
        <stop offset="0.35" stop-color="#9333ea" stop-opacity="0.5"/>
        <stop offset="0.7" stop-color="#3b82f6" stop-opacity="0.25"/>
        <stop offset="1" stop-color="#08021c" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="nebulaCyan" cx="1300" cy="450" r="500" gradientUnits="userSpaceOnUse">
        <stop stop-color="#06b6d4" stop-opacity="0.7"/>
        <stop offset="0.4" stop-color="#3b82f6" stop-opacity="0.35"/>
        <stop offset="1" stop-color="#08021c" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="galaxyNucleus" cx="420" cy="300" r="160" gradientUnits="userSpaceOnUse">
        <stop stop-color="#ffffff"/>
        <stop offset="0.2" stop-color="#fde047" stop-opacity="0.9"/>
        <stop offset="0.6" stop-color="#ec4899" stop-opacity="0.5"/>
        <stop offset="1" stop-color="#020008" stop-opacity="0"/>
      </radialGradient>
    
</defs>

      <!-- Main cosmic nebula clouds -->
      <ellipse cx="700" cy="520" rx="600" ry="380" fill="url(#nebulaCore)" transform="rotate(-15 700 520)"/>
      <ellipse cx="1300" cy="450" rx="520" ry="320" fill="url(#nebulaCyan)" transform="rotate(18 1300 450)"/>

      <!-- Distant tilted spiral galaxy -->
      <g transform="rotate(-28 420 300)">
        <ellipse cx="420" cy="300" rx="160" ry="45" fill="url(#galaxyNucleus)"/>
        <ellipse cx="420" cy="300" rx="220" ry="25" stroke="#ec4899" stroke-width="6" fill="none" opacity="0.6"/>
        <ellipse cx="420" cy="300" rx="280" ry="15" stroke="#38bdf8" stroke-width="4" fill="none" opacity="0.4"/>
      </g>
    
</svg>
<svg class="parallax-layer layer-2" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="planetSphere" x1="1400" y1="360" x2="1680" y2="680" gradientUnits="userSpaceOnUse">
        <stop stop-color="#e0e7ff"/>
        <stop offset="0.25" stop-color="#a5b4fc"/>
        <stop offset="0.55" stop-color="#6366f1"/>
        <stop offset="0.85" stop-color="#312e81"/>
        <stop offset="1" stop-color="#0f0e2b"/>
      </linearGradient>
      <linearGradient id="ringGrad" x1="1100" y1="520" x2="2000" y2="520" gradientUnits="userSpaceOnUse">
        <stop stop-color="#c084fc" stop-opacity="0.9"/>
        <stop offset="0.4" stop-color="#38bdf8" stop-opacity="0.8"/>
        <stop offset="0.7" stop-color="#818cf8" stop-opacity="0.85"/>
        <stop offset="1" stop-color="#c084fc" stop-opacity="0.9"/>
      </linearGradient>
    
</defs>

      <g transform="rotate(-16 1560 520)">
        <!-- Back half of rings -->
        <ellipse cx="1560" cy="520" rx="320" ry="58" stroke="url(#ringGrad)" stroke-width="26" fill="none" opacity="0.85"/>
        <ellipse cx="1560" cy="520" rx="360" ry="66" stroke="#38bdf8" stroke-width="12" fill="none" opacity="0.5"/>

        <!-- Gas giant planet sphere -->
        <circle cx="1560" cy="520" r="150" fill="url(#planetSphere)"/>
        
        <!-- Planet atmospheric shadow and cloud band lines -->
        <path d="M1410 520 Q1560 560 1710 520" stroke="#312e81" stroke-width="12" fill="none" opacity="0.6"/>
        <path d="M1410 470 Q1560 510 1710 470" stroke="#4338ca" stroke-width="8" fill="none" opacity="0.5"/>

        <!-- Front half of rings overlapping the planet -->
        <path d="M1240 520 A320 58 0 0 0 1880 520" stroke="url(#ringGrad)" stroke-width="26" fill="none" opacity="0.95"/>
        <path d="M1200 520 A360 66 0 0 0 1920 520" stroke="#38bdf8" stroke-width="12" fill="none" opacity="0.6"/>
      </g>

      <!-- Orbiting Moons -->
      <circle cx="1240" cy="460" r="18" fill="#e2e8f0"/>
      <circle cx="1244" cy="458" r="16" fill="#1e1b4b"/>
      <circle cx="1820" cy="680" r="10" fill="#cbd5e1"/>
    
</svg>
<svg class="parallax-layer layer-3" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="asteroidRock" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#475569"/>
        <stop offset="0.6" stop-color="#1e293b"/>
        <stop offset="1" stop-color="#0f172a"/>
      </linearGradient>
    
</defs>
<g><polygon points="320,658 342,673 335,702 307,698 298,680" fill="url(#asteroidRock)" stroke="#64748b" stroke-width="1.5"/><polygon points="380,706 394,716 390,734 372,731 366,720" fill="url(#asteroidRock)" stroke="#64748b" stroke-width="1.5"/><polygon points="460,642 478,655 473,678 449,674 442,660" fill="url(#asteroidRock)" stroke="#64748b" stroke-width="1.5"/><polygon points="540,698 552,706 548,722 533,720 528,710" fill="url(#asteroidRock)" stroke="#64748b" stroke-width="1.5"/><polygon points="680,614 706,632 698,666 664,661 654,640" fill="url(#asteroidRock)" stroke="#64748b" stroke-width="1.5"/><polygon points="780,674 796,685 791,706 770,703 764,690" fill="url(#asteroidRock)" stroke="#64748b" stroke-width="1.5"/><polygon points="920,610 940,624 934,650 908,646 900,630" fill="url(#asteroidRock)" stroke="#64748b" stroke-width="1.5"/><polygon points="1050,655 1065,666 1060,685 1041,682 1035,670" fill="url(#asteroidRock)" stroke="#64748b" stroke-width="1.5"/><polygon points="1180,616 1204,633 1197,664 1166,659 1156,640" fill="url(#asteroidRock)" stroke="#64748b" stroke-width="1.5"/><polygon points="1320,682 1338,695 1333,718 1309,714 1302,700" fill="url(#asteroidRock)" stroke="#64748b" stroke-width="1.5"/><polygon points="1450,636 1464,646 1460,664 1442,661 1436,650" fill="url(#asteroidRock)" stroke="#64748b" stroke-width="1.5"/><polygon points="1750,700 1770,714 1764,740 1738,736 1730,720" fill="url(#asteroidRock)" stroke="#64748b" stroke-width="1.5"/></g>
</svg>`,
      front: `<svg class="parallax-layer layer-4" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="crystalFacet1" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#c084fc"/>
        <stop offset="1" stop-color="#1e1b4b"/>
      </linearGradient>
      <linearGradient id="crystalFacet2" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#38bdf8"/>
        <stop offset="1" stop-color="#0f172a"/>
      </linearGradient>
    
</defs>

      <!-- Large floating crystalline asteroid left -->
      <g transform="translate(180, 780)">
        <polygon points="0,0 80,-40 140,20 60,80 -20,50" fill="url(#crystalFacet1)" stroke="#c084fc" stroke-width="2"/>
        <polygon points="0,0 60,80 -20,50" fill="#0f0728" opacity="0.6"/>
      </g>
      <!-- Large floating crystalline asteroid right -->
      <g transform="translate(1620, 800)">
        <polygon points="0,-20 90,-50 150,30 70,90 -10,40" fill="url(#crystalFacet2)" stroke="#38bdf8" stroke-width="2"/>
        <polygon points="0,-20 70,90 -10,40" fill="#030b1c" opacity="0.6"/>
      </g>
    
</svg>
<svg class="parallax-layer layer-5" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="lunarSurface" x1="1024" y1="840" x2="1024" y2="1373" gradientUnits="userSpaceOnUse">
        <stop stop-color="#0e0722"/>
        <stop offset="0.5" stop-color="#180c38"/>
        <stop offset="1" stop-color="#241250"/>
      </linearGradient>
    
</defs>
<path d="
      M0 1373 
      V960 Q180 920 380 950 Q560 980 740 920 Q920 860 1120 930 
      Q1340 1000 1560 910 Q1780 840 2048 930 
      V1373 H0 Z
    " fill="url(#lunarSurface)"/>
</svg>
<svg class="parallax-layer layer-6" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="stationGrad" x1="1024" y1="920" x2="1024" y2="1373" gradientUnits="userSpaceOnUse">
        <stop stop-color="#080214"/>
        <stop offset="1" stop-color="#14062a"/>
      </linearGradient>
    
</defs>

      <!-- Orbital space station silhouette -->
      <g transform="translate(860, 940)">
        <!-- Central hub -->
        <rect x="140" y="40" width="60" height="120" rx="8" fill="url(#stationGrad)" stroke="#38bdf8" stroke-width="2"/>
        <!-- Habitation ring -->
        <ellipse cx="170" cy="100" rx="140" ry="24" stroke="#c084fc" stroke-width="8" fill="none"/>
        <ellipse cx="170" cy="100" rx="140" ry="24" stroke="#38bdf8" stroke-width="2" fill="none"/>
        <!-- Solar panel wings -->
        <rect x="0" y="75" width="120" height="50" fill="#0f172a" stroke="#00f0ff" stroke-width="1.5"/>
        <line x1="40" y1="75" x2="40" y2="125" stroke="#00f0ff" stroke-width="1"/>
        <line x1="80" y1="75" x2="80" y2="125" stroke="#00f0ff" stroke-width="1"/>
        <rect x="220" y="75" width="120" height="50" fill="#0f172a" stroke="#00f0ff" stroke-width="1.5"/>
        <line x1="260" y1="75" x2="260" y2="125" stroke="#00f0ff" stroke-width="1"/>
        <line x1="300" y1="75" x2="300" y2="125" stroke="#00f0ff" stroke-width="1"/>
        <!-- Communications spire & beacon -->
        <line x1="170" y1="40" x2="170" y2="0" stroke="#c084fc" stroke-width="3"/>
        <circle cx="170" cy="0" r="4" fill="#00f0ff"/>
        <!-- Thruster glows -->
        <circle cx="160" cy="165" r="5" fill="#00f0ff"/>
        <circle cx="180" cy="165" r="5" fill="#00f0ff"/>
      </g>
    
</svg>
<svg class="parallax-layer layer-7" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="cockpitStrut" x1="1024" y1="1050" x2="1024" y2="1373" gradientUnits="userSpaceOnUse">
        <stop stop-color="#030008"/>
        <stop offset="1" stop-color="#0a0218"/>
      </linearGradient>
    
</defs>

      <!-- Cockpit bottom console rim -->
      <polygon points="0,1373 0,1180 340,1150 780,1220 1268,1220 1708,1150 2048,1180 2048,1373" fill="url(#cockpitStrut)"/>
      <!-- Diagonal windshield structural pillars -->
      <polygon points="0,0 80,0 420,1160 340,1160" fill="url(#cockpitStrut)"/>
      <polygon points="2048,0 1968,0 1628,1160 1708,1160" fill="url(#cockpitStrut)"/>
      <!-- Small instrument lights on console -->
      <circle cx="820" cy="1250" r="4" fill="#00f0ff"/>
      <circle cx="850" cy="1250" r="4" fill="#22c55e"/>
      <circle cx="880" cy="1250" r="4" fill="#ff007f"/>
      <circle cx="1180" cy="1250" r="4" fill="#ffbb00"/>
      <circle cx="1210" cy="1250" r="4" fill="#00f0ff"/>
    
</svg>`
    },
    'shogun': {
      back: `<svg class="parallax-layer layer-bg" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="shogunSky" x1="1024" y1="0" x2="1024" y2="1373" gradientUnits="userSpaceOnUse">
        <stop stop-color="#0f0106"/>
        <stop offset="0.35" stop-color="#2a0410"/>
        <stop offset="0.6" stop-color="#5c0a1f"/>
        <stop offset="0.82" stop-color="#a81a2f"/>
        <stop offset="0.94" stop-color="#ea580c"/>
        <stop offset="1" stop-color="#fbbf24"/>
      </linearGradient>
    
</defs>
<rect width="2048" height="1373" fill="url(#shogunSky)"/>
</svg>
<svg class="parallax-layer layer-1" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="shogunSun" x1="1024" y1="420" x2="1024" y2="1020" gradientUnits="userSpaceOnUse">
        <stop stop-color="#e11d48"/>
        <stop offset="0.6" stop-color="#f43f5e"/>
        <stop offset="1" stop-color="#fb7185"/>
      </linearGradient>
      <radialGradient id="sunGlowShogun" cx="1024" cy="700" r="420" gradientUnits="userSpaceOnUse">
        <stop stop-color="#e11d48" stop-opacity="0.45"/>
        <stop offset="0.6" stop-color="#ea580c" stop-opacity="0.2"/>
        <stop offset="1" stop-color="#0f0106" stop-opacity="0"/>
      </radialGradient>
    
</defs>

      <circle cx="1024" cy="700" r="420" fill="url(#sunGlowShogun)"/>
      <circle cx="1024" cy="700" r="280" fill="url(#shogunSun)"/>
      
      <!-- Flying crane 1 -->
      <path d="M840 460 Q860 445 880 460 Q910 420 930 460 L870 470 Z" fill="#0f0106"/>
      <!-- Flying crane 2 -->
      <path d="M960 410 Q975 398 990 410 Q1015 375 1030 410 L985 418 Z" fill="#0f0106"/>
      <!-- Flying crane 3 -->
      <path d="M1120 450 Q1135 438 1150 450 Q1175 415 1190 450 L1145 458 Z" fill="#0f0106"/>
    
    
</svg>
<svg class="parallax-layer layer-2" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="fujiMountain" x1="1024" y1="560" x2="1024" y2="1373" gradientUnits="userSpaceOnUse">
        <stop stop-color="#2d0614"/>
        <stop offset="0.6" stop-color="#450b20"/>
        <stop offset="1" stop-color="#621230"/>
      </linearGradient>
      <linearGradient id="fujiSnow" x1="1024" y1="560" x2="1024" y2="760" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fff1f2"/>
        <stop offset="0.5" stop-color="#fecdd3"/>
        <stop offset="1" stop-color="#fda4af" stop-opacity="0.8"/>
      </linearGradient>
    
</defs>

      <path d="
      M0 1373 
      V920 L580 920 
      Q840 840 960 620 L1024 590 L1088 620 Q1208 840 1468 920 
      L2048 920 V1373 H0 Z
    " fill="url(#fujiMountain)"/>
      
      <path d="M960 620 L1024 590 L1088 620 Q1060 680 1050 710 L1030 670 L1018 730 L1000 680 L980 720 Z" fill="url(#fujiSnow)"/>
    
    
</svg>
<svg class="parallax-layer layer-3" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="hakoneHills" x1="1024" y1="780" x2="1024" y2="1373" gradientUnits="userSpaceOnUse">
        <stop stop-color="#22040e"/>
        <stop offset="0.5" stop-color="#380819"/>
        <stop offset="1" stop-color="#4f0d25"/>
      </linearGradient>
    
</defs>
<path d="
      M0 1373 
      V880 Q240 830 480 870 Q720 910 960 850 Q1200 790 1440 860 Q1680 920 2048 860 
      V1373 H0 Z
    " fill="url(#hakoneHills)"/>
</svg>`,
      front: `<svg class="parallax-layer layer-4" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="lakeAshi" x1="1024" y1="900" x2="1024" y2="1373" gradientUnits="userSpaceOnUse">
        <stop stop-color="#140209"/>
        <stop offset="0.5" stop-color="#250412"/>
        <stop offset="1" stop-color="#3a071d"/>
      </linearGradient>
      <linearGradient id="lakeGlow" x1="0" y1="960" x2="2048" y2="960" gradientUnits="userSpaceOnUse">
        <stop stop-color="#f43f5e" stop-opacity="0.1"/>
        <stop offset="0.4" stop-color="#fbbf24" stop-opacity="0.35"/>
        <stop offset="0.6" stop-color="#f43f5e" stop-opacity="0.4"/>
        <stop offset="1" stop-color="#fbbf24" stop-opacity="0.1"/>
      </linearGradient>
    
</defs>

      <rect y="900" width="2048" height="473" fill="url(#lakeAshi)"/>
      <g>
        <ellipse cx="1024" cy="920" rx="350" ry="2.5" fill="url(#lakeGlow)"/><ellipse cx="1024" cy="934" rx="462" ry="2.5" fill="url(#lakeGlow)"/><ellipse cx="1024" cy="948" rx="574" ry="2.5" fill="url(#lakeGlow)"/><ellipse cx="1024" cy="962" rx="686" ry="2.5" fill="url(#lakeGlow)"/><ellipse cx="1024" cy="976" rx="798" ry="2.5" fill="url(#lakeGlow)"/><ellipse cx="1024" cy="990" rx="910" ry="2.5" fill="url(#lakeGlow)"/><ellipse cx="1024" cy="1004" rx="1022" ry="2.5" fill="url(#lakeGlow)"/><ellipse cx="1024" cy="1018" rx="1134" ry="2.5" fill="url(#lakeGlow)"/>
      </g>
    
</svg>
<svg class="parallax-layer layer-5" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="pagodaRidge" x1="1024" y1="940" x2="1024" y2="1373" gradientUnits="userSpaceOnUse">
        <stop stop-color="#100107"/>
        <stop offset="0.6" stop-color="#1e030f"/>
        <stop offset="1" stop-color="#2e0618"/>
      </linearGradient>
    
</defs>

      <path d="
      M0 1373 V980 Q300 960 600 970 Q900 980 1200 960 Q1600 950 2048 980 V1373 H0 Z
    " fill="url(#pagodaRidge)"/>
      
      <g>
        <!-- Spire finial (sorin) -->
        <line x1="480" y1="800" x2="480" y2="840" stroke="#0a0104" stroke-width="3"/>
        <circle cx="480" cy="800" r="3" fill="#fbbf24"/>
        <!-- Tier 5 -->
        <polygon points="450,852 480,840 510,852" fill="#0a0104"/>
        <rect x="468" y="852" width="24" height="15" fill="#0a0104"/>
        <!-- Tier 4 -->
        <polygon points="442,875 480,864 518,875" fill="#0a0104"/>
        <rect x="464" y="875" width="32" height="16" fill="#0a0104"/>
        <!-- Tier 3 -->
        <polygon points="434,900 480,888 526,900" fill="#0a0104"/>
        <rect x="460" y="900" width="40" height="18" fill="#0a0104"/>
        <!-- Tier 2 -->
        <polygon points="426,928 480,915 534,928" fill="#0a0104"/>
        <rect x="456" y="928" width="48" height="20" fill="#0a0104"/>
        <!-- Tier 1 Base -->
        <polygon points="418,958 480,944 542,958" fill="#0a0104"/>
        <rect x="452" y="958" width="56" height="25" fill="#0a0104"/>
      </g>
    
    
</svg>
<svg class="parallax-layer layer-6" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="toriiGrad" x1="1024" y1="940" x2="1024" y2="1373" gradientUnits="userSpaceOnUse">
        <stop stop-color="#0a0104"/>
        <stop offset="1" stop-color="#18020a"/>
      </linearGradient>
    
</defs>

      <!-- Left shoreline rock outcrop with stone lantern (toro) -->
      <path d="M0 1373 V1040 Q160 1020 280 1090 Q400 1160 480 1373 H0 Z" fill="url(#toriiGrad)"/>
      <path d="M1200 1373 Q1320 1080 1620 1080 Q1880 1080 2048 1040 V1373 H1200 Z" fill="url(#toriiGrad)"/>
      
      <g>
        <!-- Top curved lintel (kasagi) -->
        <path d="M1350 928 Q1460 910 1570 928 L1565 942 Q1460 926 1355 942 Z" fill="#b91c1c"/>
        <!-- Sub-lintel (shimaki) -->
        <rect x="1365" y="940" width="190" height="10" fill="#b91c1c"/>
        <!-- Tie beam (nuki) -->
        <rect x="1375" y="970" width="170" height="12" fill="#b91c1c"/>
        <!-- Central strut (gakuzuka) with tablet -->
        <rect x="1452" y="946" width="16" height="28" fill="#0a0104"/>
        <!-- Main pillars (hashira) slightly leaning inward -->
        <polygon points="1395,948 1407,948 1412,1100 1392,1100" fill="#991b1b"/>
        <polygon points="1513,948 1525,948 1528,1100 1508,1100" fill="#991b1b"/>
        <!-- Torii water reflection -->
        <ellipse cx="1460" cy="1105" rx="70" ry="4" fill="#fbbf24" opacity="0.3"/>
      </g>
    
    
</svg>
<svg class="parallax-layer layer-7" viewBox="0 0 2048 1373" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>

      <linearGradient id="sakuraPetal" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#fff1f2"/>
        <stop offset="0.6" stop-color="#fbcfe8"/>
        <stop offset="1" stop-color="#f43f5e"/>
      </linearGradient>
    
</defs>

      <path d="M2048 0 Q1800 60 1640 180 Q1480 300 1380 260 Q1300 230 1200 290 Q1120 340 1050 320" stroke="#080104" stroke-width="18" stroke-linecap="round" fill="none"/>
      <!-- Sub-branches -->
      <path d="M1640 180 Q1560 120 1480 140" stroke="#080104" stroke-width="9" stroke-linecap="round" fill="none"/>
      <path d="M1480 300 Q1420 380 1340 410" stroke="#080104" stroke-width="8" stroke-linecap="round" fill="none"/>
      <path d="M1200 290 Q1160 380 1100 420" stroke="#080104" stroke-width="7" stroke-linecap="round" fill="none"/>
    
<circle cx="1656.0" cy="180.0" r="9" fill="url(#sakuraPetal)"/><circle cx="1644.9" cy="195.2" r="9" fill="url(#sakuraPetal)"/><circle cx="1627.1" cy="189.4" r="9" fill="url(#sakuraPetal)"/><circle cx="1627.1" cy="170.6" r="9" fill="url(#sakuraPetal)"/><circle cx="1644.9" cy="164.8" r="9" fill="url(#sakuraPetal)"/><circle cx="1640" cy="180" r="4" fill="#fbbf24"/><circle cx="1576.0" cy="120.0" r="9" fill="url(#sakuraPetal)"/><circle cx="1564.9" cy="135.2" r="9" fill="url(#sakuraPetal)"/><circle cx="1547.1" cy="129.4" r="9" fill="url(#sakuraPetal)"/><circle cx="1547.1" cy="110.6" r="9" fill="url(#sakuraPetal)"/><circle cx="1564.9" cy="104.8" r="9" fill="url(#sakuraPetal)"/><circle cx="1560" cy="120" r="4" fill="#fbbf24"/><circle cx="1496.0" cy="140.0" r="9" fill="url(#sakuraPetal)"/><circle cx="1484.9" cy="155.2" r="9" fill="url(#sakuraPetal)"/><circle cx="1467.1" cy="149.4" r="9" fill="url(#sakuraPetal)"/><circle cx="1467.1" cy="130.6" r="9" fill="url(#sakuraPetal)"/><circle cx="1484.9" cy="124.8" r="9" fill="url(#sakuraPetal)"/><circle cx="1480" cy="140" r="4" fill="#fbbf24"/><circle cx="1536.0" cy="220.0" r="9" fill="url(#sakuraPetal)"/><circle cx="1524.9" cy="235.2" r="9" fill="url(#sakuraPetal)"/><circle cx="1507.1" cy="229.4" r="9" fill="url(#sakuraPetal)"/><circle cx="1507.1" cy="210.6" r="9" fill="url(#sakuraPetal)"/><circle cx="1524.9" cy="204.8" r="9" fill="url(#sakuraPetal)"/><circle cx="1520" cy="220" r="4" fill="#fbbf24"/><circle cx="1436.0" cy="380.0" r="9" fill="url(#sakuraPetal)"/><circle cx="1424.9" cy="395.2" r="9" fill="url(#sakuraPetal)"/><circle cx="1407.1" cy="389.4" r="9" fill="url(#sakuraPetal)"/><circle cx="1407.1" cy="370.6" r="9" fill="url(#sakuraPetal)"/><circle cx="1424.9" cy="364.8" r="9" fill="url(#sakuraPetal)"/><circle cx="1420" cy="380" r="4" fill="#fbbf24"/><circle cx="1356.0" cy="410.0" r="9" fill="url(#sakuraPetal)"/><circle cx="1344.9" cy="425.2" r="9" fill="url(#sakuraPetal)"/><circle cx="1327.1" cy="419.4" r="9" fill="url(#sakuraPetal)"/><circle cx="1327.1" cy="400.6" r="9" fill="url(#sakuraPetal)"/><circle cx="1344.9" cy="394.8" r="9" fill="url(#sakuraPetal)"/><circle cx="1340" cy="410" r="4" fill="#fbbf24"/><circle cx="1396.0" cy="260.0" r="9" fill="url(#sakuraPetal)"/><circle cx="1384.9" cy="275.2" r="9" fill="url(#sakuraPetal)"/><circle cx="1367.1" cy="269.4" r="9" fill="url(#sakuraPetal)"/><circle cx="1367.1" cy="250.6" r="9" fill="url(#sakuraPetal)"/><circle cx="1384.9" cy="244.8" r="9" fill="url(#sakuraPetal)"/><circle cx="1380" cy="260" r="4" fill="#fbbf24"/><circle cx="1216.0" cy="290.0" r="9" fill="url(#sakuraPetal)"/><circle cx="1204.9" cy="305.2" r="9" fill="url(#sakuraPetal)"/><circle cx="1187.1" cy="299.4" r="9" fill="url(#sakuraPetal)"/><circle cx="1187.1" cy="280.6" r="9" fill="url(#sakuraPetal)"/><circle cx="1204.9" cy="274.8" r="9" fill="url(#sakuraPetal)"/><circle cx="1200" cy="290" r="4" fill="#fbbf24"/><circle cx="1176.0" cy="380.0" r="9" fill="url(#sakuraPetal)"/><circle cx="1164.9" cy="395.2" r="9" fill="url(#sakuraPetal)"/><circle cx="1147.1" cy="389.4" r="9" fill="url(#sakuraPetal)"/><circle cx="1147.1" cy="370.6" r="9" fill="url(#sakuraPetal)"/><circle cx="1164.9" cy="364.8" r="9" fill="url(#sakuraPetal)"/><circle cx="1160" cy="380" r="4" fill="#fbbf24"/><circle cx="1116.0" cy="420.0" r="9" fill="url(#sakuraPetal)"/><circle cx="1104.9" cy="435.2" r="9" fill="url(#sakuraPetal)"/><circle cx="1087.1" cy="429.4" r="9" fill="url(#sakuraPetal)"/><circle cx="1087.1" cy="410.6" r="9" fill="url(#sakuraPetal)"/><circle cx="1104.9" cy="404.8" r="9" fill="url(#sakuraPetal)"/><circle cx="1100" cy="420" r="4" fill="#fbbf24"/><circle cx="1066.0" cy="320.0" r="9" fill="url(#sakuraPetal)"/><circle cx="1054.9" cy="335.2" r="9" fill="url(#sakuraPetal)"/><circle cx="1037.1" cy="329.4" r="9" fill="url(#sakuraPetal)"/><circle cx="1037.1" cy="310.6" r="9" fill="url(#sakuraPetal)"/><circle cx="1054.9" cy="304.8" r="9" fill="url(#sakuraPetal)"/><circle cx="1050" cy="320" r="4" fill="#fbbf24"/><circle cx="1036.0" cy="360.0" r="9" fill="url(#sakuraPetal)"/><circle cx="1024.9" cy="375.2" r="9" fill="url(#sakuraPetal)"/><circle cx="1007.1" cy="369.4" r="9" fill="url(#sakuraPetal)"/><circle cx="1007.1" cy="350.6" r="9" fill="url(#sakuraPetal)"/><circle cx="1024.9" cy="344.8" r="9" fill="url(#sakuraPetal)"/><circle cx="1020" cy="360" r="4" fill="#fbbf24"/><circle cx="1296.0" cy="240.0" r="9" fill="url(#sakuraPetal)"/><circle cx="1284.9" cy="255.2" r="9" fill="url(#sakuraPetal)"/><circle cx="1267.1" cy="249.4" r="9" fill="url(#sakuraPetal)"/><circle cx="1267.1" cy="230.6" r="9" fill="url(#sakuraPetal)"/><circle cx="1284.9" cy="224.8" r="9" fill="url(#sakuraPetal)"/><circle cx="1280" cy="240" r="4" fill="#fbbf24"/>
<ellipse cx="920" cy="480" rx="10" ry="5" fill="url(#sakuraPetal)" transform="rotate(-25 920 480)" opacity="0.85"/><ellipse cx="840" cy="560" rx="10" ry="5" fill="url(#sakuraPetal)" transform="rotate(15 840 560)" opacity="0.85"/><ellipse cx="760" cy="680" rx="10" ry="5" fill="url(#sakuraPetal)" transform="rotate(-40 760 680)" opacity="0.85"/><ellipse cx="680" cy="790" rx="10" ry="5" fill="url(#sakuraPetal)" transform="rotate(30 680 790)" opacity="0.85"/><ellipse cx="560" cy="920" rx="10" ry="5" fill="url(#sakuraPetal)" transform="rotate(-15 560 920)" opacity="0.85"/><ellipse cx="1280" cy="520" rx="10" ry="5" fill="url(#sakuraPetal)" transform="rotate(35 1280 520)" opacity="0.85"/><ellipse cx="1380" cy="640" rx="10" ry="5" fill="url(#sakuraPetal)" transform="rotate(-20 1380 640)" opacity="0.85"/><ellipse cx="1480" cy="760" rx="10" ry="5" fill="url(#sakuraPetal)" transform="rotate(45 1480 760)" opacity="0.85"/>
<path d="M0 1373 V1260 Q600 1240 1024 1250 Q1500 1260 2048 1230 V1373 H0 Z" fill="#060103"/>
</svg>`
    },
  };

  // Renders dynamic multi-layered vector SVG scenes for motion themes (all 7+ layers)
  function renderMotionTheme(theme) {
    const parallaxEl = document.getElementById('apparatus-parallax');
    const wrapper = document.getElementById('apparatus-desert-wrapper');
    if (!parallaxEl) return;

    const normKey = normalizeMotionKey(theme);
    const cfg = MOTION_THEME_CONFIG[normKey] || MOTION_THEME_CONFIG['desert'];

    let bgTitle = document.getElementById('apparatus-bg-title');
    let bgSubtitle = document.getElementById('apparatus-bg-subtitle');
    const titleText = (bgTitle && bgTitle.textContent) || 'ARIXBYTE';
    const subText = (bgSubtitle && bgSubtitle.textContent) || 'CLOUD & INFRASTRUCTURES';

    if (wrapper) {
      wrapper.style.backgroundColor = cfg.bgColor;
      document.documentElement.style.setProperty('--apparatus-bg-color', cfg.bgColor);
    }

    const scene = INLINE_MOTION_SCENES[normKey];
    if (scene) {
      parallaxEl.innerHTML = `
        ${scene.back}
        <div class="parallax-layer layer-text">
          <h1 class="background-title" id="apparatus-bg-title" style="${cfg.titleStyle}">${titleText}</h1>
          <p class="background-subtitle" id="apparatus-bg-subtitle" style="${cfg.subStyle}">${subText}</p>
        </div>
        ${scene.front}
      `;
    } else {
      // Default: Desert Sunset
      const folder = 'desert';
      parallaxEl.innerHTML = `
        <img src="/themes/apparatus/${folder}/img-bg.svg" onerror="if(!this.dataset.retried){this.dataset.retried=1;this.src='/${folder}/img-bg.svg';}" alt="" class="parallax-layer layer-bg" />
        <img src="/themes/apparatus/${folder}/img-1.svg" onerror="if(!this.dataset.retried){this.dataset.retried=1;this.src='/${folder}/img-1.svg';}" alt="" class="parallax-layer layer-1" />
        <img src="/themes/apparatus/${folder}/img-2.svg" onerror="if(!this.dataset.retried){this.dataset.retried=1;this.src='/${folder}/img-2.svg';}" alt="" class="parallax-layer layer-2" />
        <img src="/themes/apparatus/${folder}/img-3.svg" onerror="if(!this.dataset.retried){this.dataset.retried=1;this.src='/${folder}/img-3.svg';}" alt="" class="parallax-layer layer-3" />
        
        <div class="parallax-layer layer-text">
          <h1 class="background-title" id="apparatus-bg-title" style="${cfg.titleStyle}">${titleText}</h1>
          <p class="background-subtitle" id="apparatus-bg-subtitle" style="${cfg.subStyle}">${subText}</p>
        </div>

        <img src="/themes/apparatus/${folder}/img-4.svg" onerror="if(!this.dataset.retried){this.dataset.retried=1;this.src='/${folder}/img-4.svg';}" alt="" class="parallax-layer layer-4" />
        <img src="/themes/apparatus/${folder}/img-5.svg" onerror="if(!this.dataset.retried){this.dataset.retried=1;this.src='/${folder}/img-5.svg';}" alt="" class="parallax-layer layer-5" />
        <img src="/themes/apparatus/${folder}/img-6.svg" onerror="if(!this.dataset.retried){this.dataset.retried=1;this.src='/${folder}/img-6.svg';}" alt="" class="parallax-layer layer-6" />
        <img src="/themes/apparatus/${folder}/img-7.svg" onerror="if(!this.dataset.retried){this.dataset.retried=1;this.src='/${folder}/img-7.svg';}" alt="" class="parallax-layer layer-7" />
      `;
    }

    restartParallaxAnimations();
  }

  // Wallpaper Engine Switcher (Motion Parallax vs Static HD)
  function applyWallpaper(wp) {
    const customBg = document.getElementById('apparatus-custom-bg');
    const parallaxEl = document.getElementById('apparatus-parallax');
    const isMotion = !wp || MOTION_THEMES.includes(wp) || ['desert', 'cyberpunk', 'aurora', 'nebula', 'shogun'].some(k => String(wp).includes(k));

    if (isMotion) {
      const motionKey = (!wp || wp === 'desert') ? 'desert' : normalizeMotionKey(wp);
      document.body.classList.remove('apparatus-has-custom-wallpaper');
      document.body.classList.add('apparatus-has-motion-wallpaper');
      if (customBg) {
        customBg.style.display = 'none';
        customBg.style.backgroundImage = 'none';
      }
      if (parallaxEl) {
        parallaxEl.style.display = 'block';
        parallaxEl.style.opacity = '1';
        parallaxEl.style.visibility = 'visible';
      }
      renderMotionTheme(motionKey);
    } else {
      document.body.classList.remove('apparatus-has-motion-wallpaper');
      document.body.classList.add('apparatus-has-custom-wallpaper');
      if (parallaxEl) {
        parallaxEl.style.display = 'none';
        parallaxEl.style.opacity = '0';
      }
      if (customBg) {
        customBg.style.display = 'block';
        if (wp === 'dark') {
          customBg.style.background = 'radial-gradient(circle at 50% 20%, #1e1933 0%, #0d0b14 100%)';
          customBg.style.backgroundImage = '';
        } else {
          const imgUrl = STATIC_WALLPAPERS[wp] || wp;
          customBg.style.background = '#0a0a10';
          customBg.style.backgroundImage = 'url("' + imgUrl + '")';
        }
      }
    }
  }

  // Global Settings Application
  function applyGlobalStoredSettings() {
    // 1. Privacy Mode: DEFAULT IS TRUE (BLURRED)
    const isPrivacy = localStorage.getItem('apparatus_privacy') !== 'false';
    if (isPrivacy) {
      document.body.classList.add('apparatus-privacy-active');
    } else {
      document.body.classList.remove('apparatus-privacy-active');
    }

    // 2. Wallpaper
    const wp = localStorage.getItem('apparatus_wallpaper') || 'desert';
    applyWallpaper(wp);

    // 3. Frosted Glass Blur
    const blur = localStorage.getItem('apparatus_glass_blur') || '16px';
    document.documentElement.style.setProperty('--apparatus-glass-blur', blur);

    // 4. Low-Spec Mode
    const isLowSpec = localStorage.getItem('apparatus_low_spec') === 'true';
    if (isLowSpec) {
      document.body.classList.add('apparatus-low-spec');
    } else {
      document.body.classList.remove('apparatus-low-spec');
    }

    // 5. Reduce Motion
    const isReduceMotion = localStorage.getItem('apparatus_reduce_motion') === 'true';
    if (isReduceMotion) {
      document.body.classList.add('apparatus-reduce-motion');
    } else {
      document.body.classList.remove('apparatus-reduce-motion');
    }

    // 6. Parallax Motion
    const isParallax = localStorage.getItem('apparatus_parallax') !== 'false';
    if (!isParallax) {
      document.body.classList.add('apparatus-no-parallax');
    } else {
      document.body.classList.remove('apparatus-no-parallax');
    }
  }

  // Synchronize Settings Page UI elements with storage
  function renderSettingsPage() {
    const isPrivacy = localStorage.getItem('apparatus_privacy') !== 'false';
    const privToggle = document.getElementById('apparatus-setting-privacy-toggle');
    const privBadge = document.getElementById('apparatus-privacy-status-badge');
    if (privToggle) privToggle.checked = isPrivacy;
    if (privBadge) {
      privBadge.textContent = isPrivacy ? 'Blurred (Active)' : 'Visible (Disabled)';
      privBadge.className = 'apparatus-setting-badge apparatus-badge-privacy ' + (isPrivacy ? 'active' : 'inactive');
    }

    const currentWp = localStorage.getItem('apparatus_wallpaper') || 'desert';
    const wpCards = document.querySelectorAll('.apparatus-wp-preset-card');
    let matchedPreset = false;
    wpCards.forEach(function (c) {
      const cardWp = c.getAttribute('data-wp');
      const isCardMotion = MOTION_THEMES.includes(cardWp);
      const isCurMotion = MOTION_THEMES.includes(currentWp);
      if (cardWp === currentWp || (isCardMotion && isCurMotion && normalizeMotionKey(cardWp) === normalizeMotionKey(currentWp))) {
        c.classList.add('active');
        matchedPreset = true;
      } else {
        c.classList.remove('active');
      }
    });

    const customWpInput = document.getElementById('apparatus-custom-wp-input');
    if (customWpInput) {
      if (!matchedPreset && !MOTION_THEMES.includes(currentWp) && !STATIC_WALLPAPERS[currentWp]) {
        customWpInput.value = currentWp;
      } else {
        customWpInput.value = '';
      }
    }

    const currentBlur = localStorage.getItem('apparatus_glass_blur') || '16px';
    const blurBtns = document.querySelectorAll('.apparatus-blur-opt-btn');
    blurBtns.forEach(function (b) {
      if (b.getAttribute('data-blur') === currentBlur) b.classList.add('active');
      else b.classList.remove('active');
    });

    const parallaxToggle = document.getElementById('apparatus-setting-parallax-toggle');
    if (parallaxToggle) parallaxToggle.checked = localStorage.getItem('apparatus_parallax') !== 'false';

    const lowSpecToggle = document.getElementById('apparatus-setting-lowspec-toggle');
    if (lowSpecToggle) lowSpecToggle.checked = localStorage.getItem('apparatus_low_spec') === 'true';

    const redMotionToggle = document.getElementById('apparatus-setting-reducemotion-toggle');
    if (redMotionToggle) redMotionToggle.checked = localStorage.getItem('apparatus_reduce_motion') === 'true';

    const soundToggle = document.getElementById('apparatus-setting-sound-toggle');
    if (soundToggle) soundToggle.checked = localStorage.getItem('apparatus_sound') === 'true';

    const toastToggle = document.getElementById('apparatus-setting-toasts-toggle');
    if (toastToggle) toastToggle.checked = localStorage.getItem('apparatus_toast_enabled') !== 'false';
  }

  // Initialize the Dedicated Panel Settings View

  // SEO & Metadata Dynamic Manager
  function applySeoMetadata() {
    try {
      const savedSeo = localStorage.getItem('apparatus_seo_settings');
      if (!savedSeo) return;
      const seo = JSON.parse(savedSeo);

      if (seo.title) {
        document.title = seo.title;
      }
      if (seo.description) {
        let metaDesc = document.querySelector('meta[name="description"]');
        if (!metaDesc) {
          metaDesc = document.createElement('meta');
          metaDesc.name = 'description';
          document.head.appendChild(metaDesc);
        }
        metaDesc.content = seo.description;

        let ogDesc = document.querySelector('meta[property="og:description"]');
        if (!ogDesc) {
          ogDesc = document.createElement('meta');
          ogDesc.setAttribute('property', 'og:description');
          document.head.appendChild(ogDesc);
        }
        ogDesc.content = seo.description;
      }
      if (seo.keywords) {
        let metaKw = document.querySelector('meta[name="keywords"]');
        if (!metaKw) {
          metaKw = document.createElement('meta');
          metaKw.name = 'keywords';
          document.head.appendChild(metaKw);
        }
        metaKw.content = seo.keywords;
      }
      if (seo.ogTitle) {
        let ogTitle = document.querySelector('meta[property="og:title"]');
        if (!ogTitle) {
          ogTitle = document.createElement('meta');
          ogTitle.setAttribute('property', 'og:title');
          document.head.appendChild(ogTitle);
        }
        ogTitle.content = seo.ogTitle;
      }
      if (seo.ogImage) {
        let ogImg = document.querySelector('meta[property="og:image"]');
        if (!ogImg) {
          ogImg = document.createElement('meta');
          ogImg.setAttribute('property', 'og:image');
          document.head.appendChild(ogImg);
        }
        ogImg.content = seo.ogImage;
      }
      if (seo.favicon) {
        let iconLink = document.querySelector('link[rel*="icon"]');
        if (!iconLink) {
          iconLink = document.createElement('link');
          iconLink.rel = 'shortcut icon';
          document.head.appendChild(iconLink);
        }
        iconLink.href = seo.favicon;
      }
      if (seo.robots) {
        let metaRobots = document.querySelector('meta[name="robots"]');
        if (!metaRobots) {
          metaRobots = document.createElement('meta');
          metaRobots.name = 'robots';
          document.head.appendChild(metaRobots);
        }
        metaRobots.content = seo.robots;
      }
    } catch (e) { }
  }

  function initSettingsView() {
    let setView = document.getElementById('apparatus-settings-view');
    if (setView) return;

    setView = document.createElement('div');
    setView.id = 'apparatus-settings-view';
    setView.className = 'apparatus-settings-view';
    setView.style.display = 'none';

    setView.innerHTML = `
      <div class="apparatus-dashboard-container">
        ${buildPanelTopbarMarkup('set')}

        <!-- Top Settings Header -->
        <div class="dz-acct-head" style="margin-top: 0.25rem;">
          <div>
            <h1>Panel settings</h1>
            <p>Configure client privacy, visual appearance, and interface preferences.</p>
          </div>
          <a href="/" class="apparatus-topbar-pill" id="apparatus-set-back-btn-2" style="height: 36px; font-size: 0.8rem;">
            <i class="ri-arrow-left-s-line"></i> Back to Dashboard
          </a>
        </div>

        <!-- Settings Cards Grid -->
        <div class="apparatus-settings-grid">
          
          <!-- CARD 1: PRIVACY PROTECTION (HIGHLIGHTED) -->
          <div class="apparatus-card apparatus-setting-card apparatus-setting-card-privacy">
            <div class="apparatus-setting-card-head">
              <div class="apparatus-setting-icon-box" style="background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.09); color: rgba(226, 232, 240, 0.78);">
                <i class="ri-eye-off-line"></i>
              </div>
              <div class="apparatus-setting-title-meta">
                <div class="apparatus-setting-title-row">
                  <h2 class="apparatus-setting-title">Privacy</h2>
                </div>
                <p class="apparatus-setting-desc">Configure privacy settings for sensitive information across the panel.</p>
              </div>
              <div class="apparatus-setting-toggle-wrap">
                <label class="apparatus-switch">
                  <input type="checkbox" id="apparatus-setting-privacy-toggle" checked>
                  <span class="apparatus-slider"></span>
                </label>
              </div>
            </div>

            <div class="apparatus-setting-body">
              <p class="apparatus-setting-explanation">
                Automatically obscures sensitive metrics including IP addresses, ports, account email, currency balances, and referral codes across all pages.
                <strong>Hover your cursor over any blurred element to temporarily reveal it.</strong>
              </p>
            </div>
          </div>

          <!-- CARD 2: APPEARANCE & WALLPAPERS -->
          <div class="apparatus-card apparatus-setting-card">
            <div class="apparatus-setting-card-head">
              <div class="apparatus-setting-icon-box" style="background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.09); color: rgba(226, 232, 240, 0.78);">
                <i class="ri-palette-line"></i>
              </div>
              <div class="apparatus-setting-title-meta">
                <h2 class="apparatus-setting-title">Appearance &amp; Theme Wallpapers</h2>
                <p class="apparatus-setting-desc">Choose from animated multi-layer motion scenes or curated ultra-HD static backgrounds.</p>
              </div>
            </div>

            <div class="apparatus-setting-body">
              
              <!-- CATEGORY 1: MOTION BACKGROUNDS -->
              <div class="apparatus-wp-section">
                <div class="apparatus-wp-section-head">
                  <div class="apparatus-wp-section-title-wrap">
                    <span class="apparatus-setting-sublabel" style="margin-bottom: 0;">Motion Backgrounds</span>
                  </div>
                  <span class="apparatus-wp-section-hint">Multi-layered vector scenes with continuous floating waves and 3D mouse parallax tracking.</span>
                </div>

                <div class="apparatus-wallpaper-presets-grid" id="apparatus-motion-presets">
                  
                  <!-- Motion 1: Desert Sunset (Default) -->
                  <div class="apparatus-wp-preset-card active" data-wp="desert">
                    <div class="apparatus-wp-preview apparatus-wp-preview-desert"></div>
                    <div class="apparatus-wp-meta">
                      <span class="apparatus-wp-name">Desert Sunset</span>
                      <span class="apparatus-wp-type">Warm Dunes &amp; Solar Rings</span>
                    </div>
                  </div>

                  <!-- Motion 2: Cyberpunk Metropolis -->
                  <div class="apparatus-wp-preset-card" data-wp="cyberpunk">
                    <div class="apparatus-wp-preview apparatus-wp-preview-cyberpunk"></div>
                    <div class="apparatus-wp-meta">
                      <span class="apparatus-wp-name">Cyberpunk Metropolis</span>
                      <span class="apparatus-wp-type">Neo-Tokyo Synthwave &amp; Maglev</span>
                    </div>
                  </div>

                  <!-- Motion 3: Mystic Nordic Aurora -->
                  <div class="apparatus-wp-preset-card" data-wp="aurora">
                    <div class="apparatus-wp-preview apparatus-wp-preview-aurora"></div>
                    <div class="apparatus-wp-meta">
                      <span class="apparatus-wp-name">Mystic Nordic Aurora</span>
                      <span class="apparatus-wp-type">Borealis Fjord &amp; Glacial Peaks</span>
                    </div>
                  </div>

                  <!-- Motion 4: Cosmic Space Odyssey -->
                  <div class="apparatus-wp-preset-card" data-wp="nebula">
                    <div class="apparatus-wp-preview apparatus-wp-preview-nebula"></div>
                    <div class="apparatus-wp-meta">
                      <span class="apparatus-wp-name">Cosmic Space Odyssey</span>
                      <span class="apparatus-wp-type">Ringed Exoplanet &amp; Galaxy</span>
                    </div>
                  </div>

                  <!-- Motion 5: Crimson Shogun -->
                  <div class="apparatus-wp-preset-card" data-wp="shogun">
                    <div class="apparatus-wp-preview apparatus-wp-preview-shogun"></div>
                    <div class="apparatus-wp-meta">
                      <span class="apparatus-wp-name">Crimson Shogun</span>
                      <span class="apparatus-wp-type">Mount Fuji, Torii &amp; Sakura</span>
                    </div>
                  </div>

                </div>
              </div>

              <!-- CATEGORY 2: STATIC BACKGROUNDS -->
              <div class="apparatus-wp-section" style="margin-top: 1.75rem;">
                <div class="apparatus-wp-section-head">
                  <div class="apparatus-wp-section-title-wrap">
                    <span class="apparatus-setting-sublabel" style="margin-bottom: 0;">Static Backgrounds</span>
                  </div>
                  <span class="apparatus-wp-section-hint">High-resolution photographic &amp; render backdrops optimized for frosted glass readability.</span>
                </div>

                <div class="apparatus-wallpaper-presets-grid" id="apparatus-static-presets">
                  
                  <!-- Static 1: Obsidian Glass (User favorite) -->
                  <div class="apparatus-wp-preset-card" data-wp="static-obsidian">
                    <div class="apparatus-wp-preview" style="background-image: url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=350&q=70');"></div>
                    <div class="apparatus-wp-meta">
                      <span class="apparatus-wp-name">Obsidian Glass</span>
                      <span class="apparatus-wp-type">Dark Fluid Minimalist</span>
                    </div>
                  </div>

                  <!-- Static 2: Neon Dusk Waves -->
                  <div class="apparatus-wp-preset-card" data-wp="static-neondusk">
                    <div class="apparatus-wp-preview" style="background-image: url('https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?auto=format&fit=crop&w=350&q=70');"></div>
                    <div class="apparatus-wp-meta">
                      <span class="apparatus-wp-name">Neon Dusk</span>
                      <span class="apparatus-wp-type">Sunset Fluid Ribbon</span>
                    </div>
                  </div>

                  <!-- Static 3: Electric Horizon -->
                  <div class="apparatus-wp-preset-card" data-wp="static-electric">
                    <div class="apparatus-wp-preview" style="background-image: url('https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?auto=format&fit=crop&w=350&q=70');"></div>
                    <div class="apparatus-wp-meta">
                      <span class="apparatus-wp-name">Electric Horizon</span>
                      <span class="apparatus-wp-type">Cyan &amp; Violet 3D Flow</span>
                    </div>
                  </div>

                  <!-- Static 4: Cyber Silk -->
                  <div class="apparatus-wp-preset-card" data-wp="static-cybersilk">
                    <div class="apparatus-wp-preview" style="background-image: url('https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=350&q=70');"></div>
                    <div class="apparatus-wp-meta">
                      <span class="apparatus-wp-name">Cyber Silk</span>
                      <span class="apparatus-wp-type">Vibrant Satin Curves</span>
                    </div>
                  </div>

                  <!-- Static 5: Amethyst Liquid -->
                  <div class="apparatus-wp-preset-card" data-wp="static-amethyst">
                    <div class="apparatus-wp-preview" style="background-image: url('https://images.unsplash.com/photo-1618005198920-f0cb6201c115?auto=format&fit=crop&w=350&q=70');"></div>
                    <div class="apparatus-wp-meta">
                      <span class="apparatus-wp-name">Amethyst Liquid</span>
                      <span class="apparatus-wp-type">Deep Purple Waves</span>
                    </div>
                  </div>

                  <!-- Static 6: Pure Dark Glass -->
                  <div class="apparatus-wp-preset-card" data-wp="dark">
                    <div class="apparatus-wp-preview apparatus-wp-preview-dark"></div>
                    <div class="apparatus-wp-meta">
                      <span class="apparatus-wp-name">Pure Dark Glass</span>
                      <span class="apparatus-wp-type">Minimal Stealth Radial</span>
                    </div>
                  </div>

                </div>
              </div>

              <!-- Custom Wallpaper URL Input -->
              <div class="apparatus-setting-sublabel" style="margin-top: 1.5rem;">Custom Wallpaper Image URL</div>
              <div class="apparatus-custom-wp-bar">
                <input type="url" id="apparatus-custom-wp-input" class="apparatus-input" placeholder="https://images.unsplash.com/... or direct image link (.png, .jpg, .webp)">
                <button type="button" class="apparatus-btn apparatus-btn-primary" id="apparatus-apply-custom-wp-btn">
                  <i class="ri-check-line"></i> Apply
                </button>
                <button type="button" class="apparatus-btn apparatus-btn-glass" id="apparatus-reset-wp-btn" title="Reset to Desert Sunset">
                  <i class="ri-refresh-line"></i> Reset
                </button>
              </div>

              <!-- Frosted Glass Blur Presets & Parallax -->
              <div class="apparatus-setting-sub-grid" style="margin-top: 1.5rem;">
                <div class="apparatus-setting-sub-item">
                  <div class="apparatus-setting-sublabel">Frosted Glass Blur Density</div>
                  <div class="apparatus-blur-btn-group" id="apparatus-blur-btn-group">
                    <button type="button" class="apparatus-blur-opt-btn" data-blur="8px">Soft (8px)</button>
                    <button type="button" class="apparatus-blur-opt-btn active" data-blur="16px">Standard (16px)</button>
                    <button type="button" class="apparatus-blur-opt-btn" data-blur="28px">Deep Frost (28px)</button>
                  </div>
                </div>

                <div class="apparatus-setting-sub-item">
                  <div class="apparatus-setting-sublabel">Interactive Parallax Motion</div>
                  <div class="apparatus-setting-row-inline">
                    <div>
                      <span class="apparatus-setting-sub-title">3D Mouse Tilt &amp; Waves</span>
                      <p class="apparatus-setting-sub-desc">Responsive multi-depth parallax animation when moving the mouse.</p>
                    </div>
                    <label class="apparatus-switch">
                      <input type="checkbox" id="apparatus-setting-parallax-toggle" checked>
                      <span class="apparatus-slider"></span>
                    </label>
                  </div>
                </div>
              </div>

            </div>
          </div>

          <!-- CARD 3: PERFORMANCE & GRAPHICS -->
          <div class="apparatus-card apparatus-setting-card">
            <div class="apparatus-setting-card-head">
              <div class="apparatus-setting-icon-box" style="background: rgba(52, 211, 153, 0.15); color: #34d399;">
                <i class="ri-speed-up-line"></i>
              </div>
              <div class="apparatus-setting-title-meta">
                <h2 class="apparatus-setting-title">Performance &amp; Accessibility</h2>
                <p class="apparatus-setting-desc">Optimize rendering pipeline, reduce GPU overhead, and configure motion preferences.</p>
              </div>
            </div>

            <div class="apparatus-setting-body">
              <div class="apparatus-setting-list">
                
                <div class="apparatus-setting-row">
                  <div class="apparatus-setting-info">
                    <div class="apparatus-setting-row-title">
                      <i class="ri-battery-charge-line" style="color: #34d399;"></i> Low-Spec / Battery Saver Mode
                    </div>
                    <div class="apparatus-setting-row-desc">
                      Disables backdrop blur filters and heavy GPU compositing to maximize battery life and framerate on low-end hardware.
                    </div>
                  </div>
                  <div class="apparatus-setting-ctrl">
                    <label class="apparatus-switch">
                      <input type="checkbox" id="apparatus-setting-lowspec-toggle">
                      <span class="apparatus-slider"></span>
                    </label>
                  </div>
                </div>

                <div class="apparatus-setting-row">
                  <div class="apparatus-setting-info">
                    <div class="apparatus-setting-row-title">
                      <i class="ri-stop-circle-line" style="color: rgba(226, 232, 240, 0.78);"></i> Reduce Motion
                    </div>
                    <div class="apparatus-setting-row-desc">
                      Minimizes card transitions and floating wave animations for users sensitive to motion.
                    </div>
                  </div>
                  <div class="apparatus-setting-ctrl">
                    <label class="apparatus-switch">
                      <input type="checkbox" id="apparatus-setting-reducemotion-toggle">
                      <span class="apparatus-slider"></span>
                    </label>
                  </div>
                </div>

              </div>
            </div>
          </div>

          <!-- CARD 4: NOTIFICATIONS & AUDIO FEEDBACK -->
          <div class="apparatus-card apparatus-setting-card">
            <div class="apparatus-setting-card-head">
              <div class="apparatus-setting-icon-box" style="background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.09); color: rgba(226, 232, 240, 0.78);">
                <i class="ri-volume-up-line"></i>
              </div>
              <div class="apparatus-setting-title-meta">
                <h2 class="apparatus-setting-title">Audio &amp; Notification Preferences</h2>
                <p class="apparatus-setting-desc">Configure tactile audio feedback and popup toast behavior.</p>
              </div>
            </div>

            <div class="apparatus-setting-body">
              <div class="apparatus-setting-list">
                
                <div class="apparatus-setting-row">
                  <div class="apparatus-setting-info">
                    <div class="apparatus-setting-row-title">
                      <i class="ri-music-2-line" style="color: rgba(226, 232, 240, 0.78);"></i> Tactile Interface Click Sound
                    </div>
                    <div class="apparatus-setting-row-desc">
                      Plays a subtle, ultra-low latency acoustic click via Web Audio API on button and navigation clicks.
                    </div>
                  </div>
                  <div class="apparatus-setting-ctrl" style="display: flex; align-items: center; gap: 0.75rem;">
                    <button type="button" class="apparatus-btn apparatus-btn-glass apparatus-btn-sm" id="apparatus-test-sound-btn">
                      <i class="ri-play-line"></i> Test Click
                    </button>
                    <label class="apparatus-switch">
                      <input type="checkbox" id="apparatus-setting-sound-toggle">
                      <span class="apparatus-slider"></span>
                    </label>
                  </div>
                </div>

                <div class="apparatus-setting-row">
                  <div class="apparatus-setting-info">
                    <div class="apparatus-setting-row-title">
                      <i class="ri-notification-3-line" style="color: rgba(226, 232, 240, 0.78);"></i> System Toast Alerts
                    </div>
                    <div class="apparatus-setting-row-desc">
                      Show status toasts for actions such as copied text, settings saved, and daily rewards.
                    </div>
                  </div>
                  <div class="apparatus-setting-ctrl">
                    <label class="apparatus-switch">
                      <input type="checkbox" id="apparatus-setting-toasts-toggle" checked>
                      <span class="apparatus-slider"></span>
                    </label>
                  </div>
                </div>

              </div>
            </div>
          </div>

          <!-- CARD 5: GLASS TRANSPARENCY & OPACITY LINE SLIDER -->
          <div class="apparatus-card apparatus-setting-card">
            <div class="apparatus-setting-card-head">
              <div class="apparatus-setting-icon-box" style="background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.09); color: rgba(226, 232, 240, 0.78);">
                <i class="ri-contrast-2-line"></i>
              </div>
              <div class="apparatus-setting-title-meta">
                <div class="apparatus-setting-title-row">
                  <h2 class="apparatus-setting-title">Glass Transparency &amp; Opacity</h2>
                </div>
                <p class="apparatus-setting-desc">Select card glass transparency. 50% is the default luxury frosted glass.</p>
              </div>
            </div>

            <div class="apparatus-setting-body">
              <div class="apparatus-slider-line-container">
                <div class="apparatus-slider-line-labels">
                  <span><i class="ri-blur-off-line"></i> Crystal Glass (25%)</span>
                  <span><i class="ri-contrast-drop-line"></i> Default Transparent (50%)</span>
                  <span><i class="ri-shield-fill"></i> Darker Glass (75%)</span>
                </div>
                <div class="apparatus-slider-line-track">
                  <input type="range" min="15" max="85" value="50" step="1" class="apparatus-line-slider" id="apparatus-card-opacity-slider">
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    `;

    const app = document.getElementById('app') || document.body;
    const resView = document.getElementById('apparatus-resource-view');
    const dash = document.getElementById('apparatus-dashboard-view');
    if (resView && resView.parentNode) {
      resView.parentNode.insertBefore(setView, resView.nextSibling);
    } else if (dash && dash.parentNode) {
      dash.parentNode.insertBefore(setView, dash.nextSibling);
    } else if (app) {
      app.appendChild(setView);
    }

    wirePanelTopbarEvents(setView, 'set');
    // Attach back buttons
    const backBtn1 = document.getElementById('apparatus-set-back-btn');
    const backBtn2 = document.getElementById('apparatus-set-back-btn-2');
    function goBackFromSettings(e) {
      e.preventDefault();
      if (window.location.pathname !== '/' || window.location.hash) {
        history.pushState(null, '', '/');
      }
      applyViewMode();
      smoothScrollToTop();
    }
    if (backBtn1) backBtn1.addEventListener('click', goBackFromSettings);
    if (backBtn2) backBtn2.addEventListener('click', goBackFromSettings);

    // 1. Privacy Toggle Event
    const privToggle = document.getElementById('apparatus-setting-privacy-toggle');
    const privBadge = document.getElementById('apparatus-privacy-status-badge');
    if (privToggle) {
      privToggle.checked = localStorage.getItem('apparatus_privacy') !== 'false';
      privToggle.addEventListener('change', function () {
        const isBlurred = privToggle.checked;
        localStorage.setItem('apparatus_privacy', isBlurred ? 'true' : 'false');
        if (isBlurred) {
          document.body.classList.add('apparatus-privacy-active');
          if (privBadge) {
            privBadge.textContent = 'Blurred (Active)';
            privBadge.className = 'apparatus-setting-badge apparatus-badge-privacy active';
          }
          showToast('success', 'Privacy Filter Enabled', 'Sensitive info like IP addresses and balances are now obscured.');
        } else {
          document.body.classList.remove('apparatus-privacy-active');
          if (privBadge) {
            privBadge.textContent = 'Visible (Disabled)';
            privBadge.className = 'apparatus-setting-badge apparatus-badge-privacy inactive';
          }
          showToast('info', 'Privacy Filter Disabled', 'Sensitive information is now visible.');
        }
      });
    }

    // 2. Wallpaper Presets Events
    const wpCards = setView.querySelectorAll('.apparatus-wp-preset-card');
    const customWpInput = setView.querySelector('#apparatus-custom-wp-input');
    wpCards.forEach(function (card) {
      card.addEventListener('click', function () {
        const wpVal = card.getAttribute('data-wp');
        wpCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        if (customWpInput && !MOTION_THEMES.includes(wpVal) && !STATIC_WALLPAPERS[wpVal]) {
          customWpInput.value = wpVal;
        } else if (customWpInput) {
          customWpInput.value = '';
        }
        localStorage.setItem('apparatus_wallpaper', wpVal);
        applyWallpaper(wpVal);
        const name = card.querySelector('.apparatus-wp-name') ? card.querySelector('.apparatus-wp-name').textContent : 'Wallpaper';
        showToast('success', 'Theme Updated', 'Applied ' + name + '.');
      });
    });

    // Glass Card Opacity / Transparency Line Slider Event
    const opacitySlider = setView.querySelector('#apparatus-card-opacity-slider');
    const opacityBadge = setView.querySelector('#apparatus-opacity-val-badge');
    const curOpacity = localStorage.getItem('apparatus_card_opacity') || '50';
    if (opacitySlider) {
      opacitySlider.value = curOpacity;
      if (opacityBadge) opacityBadge.textContent = curOpacity + '% ' + (curOpacity === '50' ? '(Default Transparent)' : 'Opacity');
      opacitySlider.addEventListener('input', function () {
        const val = this.value;
        if (opacityBadge) opacityBadge.textContent = val + '% ' + (val === '50' ? '(Default Transparent)' : 'Opacity');
        document.querySelectorAll('.apparatus-card, .apparatus-user-profile-card, .sc-mjlt6f-2, div[class*="ContentBox___StyledDiv"], div[class*="TitledGreyBox"]').forEach(function (c) {
          c.style.setProperty('background', 'rgba(14, 10, 22, ' + (val / 100) + ')', 'important');
        });
      });
      opacitySlider.addEventListener('change', function () {
        const val = this.value;
        if (val === '50') {
          localStorage.removeItem('apparatus_card_opacity');
          document.querySelectorAll('.apparatus-card, .apparatus-user-profile-card, .sc-mjlt6f-2, div[class*="ContentBox___StyledDiv"], div[class*="TitledGreyBox"]').forEach(function (c) {
            c.style.removeProperty('background');
          });
          showToast('success', 'Default Glass Restored', 'Restored 50% luxury frosted glass.');
        } else {
          localStorage.setItem('apparatus_card_opacity', val);
          showToast('success', 'Transparency Updated', 'Applied ' + val + '% glass opacity.');
        }
      });
    }

    // Custom Wallpaper Apply & Reset
    const applyWpBtn = setView.querySelector('#apparatus-apply-custom-wp-btn');
    if (applyWpBtn && customWpInput) {
      applyWpBtn.addEventListener('click', function () {
        const url = customWpInput.value.trim();
        if (!url) {
          showToast('error', 'Invalid URL', 'Please enter a valid image URL.');
          return;
        }
        localStorage.setItem('apparatus_wallpaper', url);
        applyWallpaper(url);
        wpCards.forEach(c => c.classList.remove('active'));
        showToast('success', 'Custom Wallpaper Applied', 'Custom background loaded successfully.');
      });
    }

    const resetWpBtn = setView.querySelector('#apparatus-reset-wp-btn');
    if (resetWpBtn) {
      resetWpBtn.addEventListener('click', function () {
        localStorage.setItem('apparatus_wallpaper', 'desert');
        applyWallpaper('desert');
        if (customWpInput) customWpInput.value = '';
        wpCards.forEach(function (c) {
          if (c.getAttribute('data-wp') === 'desert') c.classList.add('active');
          else c.classList.remove('active');
        });
        showToast('info', 'Wallpaper Reset', 'Restored Desert Sunset Parallax.');
      });
    }

    // 3. Frosted Glass Blur Density Buttons
    const blurBtns = setView.querySelectorAll('.apparatus-blur-opt-btn');
    blurBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        blurBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const bVal = btn.getAttribute('data-blur');
        localStorage.setItem('apparatus_glass_blur', bVal);
        document.documentElement.style.setProperty('--apparatus-glass-blur', bVal);
        showToast('success', 'Glass Blur Updated', 'Frosted glass blur set to ' + bVal + '.');
      });
    });

    // 4. Parallax Toggle
    const parallaxToggle = setView.querySelector('#apparatus-setting-parallax-toggle');
    if (parallaxToggle) {
      parallaxToggle.checked = localStorage.getItem('apparatus_parallax') !== 'false';
      parallaxToggle.addEventListener('change', function () {
        const isEnabled = parallaxToggle.checked;
        localStorage.setItem('apparatus_parallax', isEnabled ? 'true' : 'false');
        if (isEnabled) {
          document.body.classList.remove('apparatus-no-parallax');
          showToast('success', 'Parallax Active', 'Interactive 3D mouse parallax is enabled.');
        } else {
          document.body.classList.add('apparatus-no-parallax');
          showToast('info', 'Parallax Paused', 'Interactive parallax motion is paused.');
        }
      });
    }

    // 5. Low-Spec Mode Toggle
    const lowSpecToggle = setView.querySelector('#apparatus-setting-lowspec-toggle');
    if (lowSpecToggle) {
      lowSpecToggle.checked = localStorage.getItem('apparatus_low_spec') === 'true';
      lowSpecToggle.addEventListener('change', function () {
        const isLow = lowSpecToggle.checked;
        localStorage.setItem('apparatus_low_spec', isLow ? 'true' : 'false');
        if (isLow) {
          document.body.classList.add('apparatus-low-spec');
          showToast('success', 'Battery Saver Enabled', 'Backdrop blur disabled for maximum performance.');
        } else {
          document.body.classList.remove('apparatus-low-spec');
          showToast('info', 'Normal Graphics Restored', 'Backdrop glass blur re-enabled.');
        }
      });
    }

    // 6. Reduce Motion Toggle
    const redMotionToggle = setView.querySelector('#apparatus-setting-reducemotion-toggle');
    if (redMotionToggle) {
      redMotionToggle.checked = localStorage.getItem('apparatus_reduce_motion') === 'true';
      redMotionToggle.addEventListener('change', function () {
        const isRed = redMotionToggle.checked;
        localStorage.setItem('apparatus_reduce_motion', isRed ? 'true' : 'false');
        if (isRed) {
          document.body.classList.add('apparatus-reduce-motion');
          showToast('info', 'Reduced Motion Active', 'Animations minimized for accessibility.');
        } else {
          document.body.classList.remove('apparatus-reduce-motion');
          showToast('info', 'Animations Restored', 'Standard smooth transitions active.');
        }
      });
    }

    // 7. Tactile Sound Toggle & Test
    const soundToggle = setView.querySelector('#apparatus-setting-sound-toggle');
    if (soundToggle) {
      soundToggle.checked = localStorage.getItem('apparatus_sound') === 'true';
      soundToggle.addEventListener('change', function () {
        const isSnd = soundToggle.checked;
        localStorage.setItem('apparatus_sound', isSnd ? 'true' : 'false');
        if (isSnd) {
          playClickSound(true);
          showToast('success', 'Interface Audio Enabled', 'Click audio feedback is now active.');
        } else {
          showToast('info', 'Interface Audio Muted', 'Click audio feedback disabled.');
        }
      });
    }

    const testSndBtn = setView.querySelector('#apparatus-test-sound-btn');
    if (testSndBtn) {
      testSndBtn.addEventListener('click', function (e) {
        e.preventDefault();
        playClickSound(true);
      });
    }

    // 8. Toast Alerts Toggle
    const toastToggle = setView.querySelector('#apparatus-setting-toasts-toggle');
    if (toastToggle) {
      toastToggle.checked = localStorage.getItem('apparatus_toast_enabled') !== 'false';
      toastToggle.addEventListener('change', function () {
        const isToast = toastToggle.checked;
        localStorage.setItem('apparatus_toast_enabled', isToast ? 'true' : 'false');
        if (isToast) {
          showToast('success', 'Toast Alerts Active', 'System alerts will pop up normally.');
        }
      });
    }

    renderSettingsPage();
  }

  // ==============================================================================
  // APPARATUS SETTINGS: Dedicated Administration Suite
  // Global metadata, SEO optimization, site branding, custom scripts, & system banner
  // ==============================================================================
  function applyBrandingSettings() {
    try {
      const saved = localStorage.getItem('apparatus_branding_settings');
      const b = saved ? JSON.parse(saved) : {};
      const bgTitle = document.getElementById('apparatus-bg-title');
      const bgSubtitle = document.getElementById('apparatus-bg-subtitle');
      const isHacking = isUnauthorizedAdminAttempt();
      if (!isHacking) {
        if (bgTitle) bgTitle.textContent = b.watermarkTitle || 'ARIXBYTE';
        if (bgSubtitle) bgSubtitle.textContent = b.watermarkSubtitle || 'CLOUD & INFRASTRUCTURES';
      }
      const brandImgEls = document.querySelectorAll('.apparatus-sidebar-brand .apparatus-sidebar-brand-img');
      const brandTextEls = document.querySelectorAll('.apparatus-sidebar-brand .brand-text');
      if (b.brandName && b.brandName !== 'ARIXBYTE CLOUD' && b.brandName !== 'arixbyte.com') {
        brandImgEls.forEach(function (el) { el.style.display = 'none'; });
        brandTextEls.forEach(function (el) {
          el.style.display = 'inline';
          el.textContent = b.brandName;
        });
      } else {
        brandImgEls.forEach(function (el) { el.style.display = 'block'; });
        brandTextEls.forEach(function (el) { el.style.display = 'none'; });
      }
      const copyrightEls = document.querySelectorAll('.apparatus-footer-copyright, #apparatus-footer-copyright');
      copyrightEls.forEach(function (el) {
        el.textContent = b.footerText || '© 2026 ArixByte Cloud. All rights reserved.';
      });
    } catch (e) { }
  }

  function applyCustomCode() {
    try {
      const saved = localStorage.getItem('apparatus_custom_code');
      const code = saved ? JSON.parse(saved) : {};
      let customStyle = document.getElementById('apparatus-custom-css-injected');
      if (code.css && code.css.trim()) {
        if (!customStyle) {
          customStyle = document.createElement('style');
          customStyle.id = 'apparatus-custom-css-injected';
          document.head.appendChild(customStyle);
        }
        customStyle.textContent = code.css;
      } else if (customStyle) {
        customStyle.remove();
      }

      let scriptContainer = document.getElementById('apparatus-custom-head-container');
      if (code.head && code.head.trim()) {
        if (!scriptContainer) {
          scriptContainer = document.createElement('div');
          scriptContainer.id = 'apparatus-custom-head-container';
          scriptContainer.style.display = 'none';
          document.head.appendChild(scriptContainer);
        }
        scriptContainer.innerHTML = code.head;
      } else if (scriptContainer) {
        scriptContainer.remove();
      }
    } catch (e) { }
  }

  function applySystemBanner() {
    try {
      const saved = localStorage.getItem('apparatus_system_banner');
      const banner = saved ? JSON.parse(saved) : {};
      let bannerEl = document.getElementById('apparatus-system-announcement-banner');
      if (banner.enabled && banner.message && banner.message.trim()) {
        if (!bannerEl) {
          bannerEl = document.createElement('div');
          bannerEl.id = 'apparatus-system-announcement-banner';
          document.body.prepend(bannerEl);
        }
        const type = banner.type || 'info';
        bannerEl.className = 'apparatus-system-announcement-banner apparatus-banner-' + type;
        let icon = 'ri-information-line';
        if (type === 'warning') icon = 'ri-alert-line';
        if (type === 'critical') icon = 'ri-error-warning-line';
        let linkHtml = '';
        if (banner.statusUrl) {
          linkHtml = `<a href="${banner.statusUrl}" target="_blank" rel="noopener noreferrer" class="apparatus-banner-link"><i class="ri-pulse-line"></i> Status Page</a>`;
        }
        bannerEl.innerHTML = `
          <div class="apparatus-banner-content">
            <i class="${icon} apparatus-banner-icon"></i>
            <span class="apparatus-banner-text">${banner.message}</span>
            ${linkHtml}
          </div>
        `;
        bannerEl.style.display = 'flex';
      } else if (bannerEl) {
        bannerEl.style.display = 'none';
      }
    } catch (e) { }
  }

  function initApparatusSettingsView() {
    let appSetView = document.getElementById('apparatus-admin-settings-view');
    if (appSetView) return;

    appSetView = document.createElement('div');
    appSetView.id = 'apparatus-admin-settings-view';
    appSetView.className = 'apparatus-settings-view apparatus-admin-settings-view';
    appSetView.style.display = 'none';

    appSetView.innerHTML = `
      <div class="apparatus-dashboard-container">
        
        <!-- Top Apparatus Settings Header -->
        <div class="apparatus-card apparatus-resource-header-card apparatus-settings-header-card">
          <div class="apparatus-resource-header-left">
            <div class="apparatus-resource-breadcrumbs">
              <a href="/" class="apparatus-breadcrumb-link" id="apparatus-admin-set-back-btn">
                <i class="ri-arrow-left-s-line"></i> Dashboard
              </a>
              <span class="apparatus-breadcrumb-sep">/</span>
              <span class="apparatus-breadcrumb-current">Apparatus Settings</span>
            </div>
            <h1 class="apparatus-resource-main-title">
              <i class="ri-settings-4-line" style="color: rgba(226, 232, 240, 0.78);"></i> Apparatus Settings
            </h1>
            <p class="apparatus-resource-subtitle">
              Configure global panel metadata, SEO optimization, site branding, custom scripts, and system integrations.
            </p>
          </div>

          <div class="apparatus-resource-header-right">
            <a href="/" class="apparatus-btn apparatus-btn-glass" id="apparatus-admin-set-back-btn-2">
              <i class="ri-dashboard-line"></i> Back to Dashboard
            </a>
          </div>
        </div>

        <!-- Apparatus Settings Cards Grid -->
        <div class="apparatus-settings-grid">
          
          <!-- CARD 1: SEARCH ENGINE OPTIMIZATION & METADATA -->
          <div class="apparatus-card apparatus-setting-card" id="apparatus-admin-seo-card">
            <div class="apparatus-setting-card-head">
              <div class="apparatus-setting-icon-box" style="background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.09); color: rgba(226, 232, 240, 0.78);">
                <i class="ri-global-line"></i>
              </div>
              <div class="apparatus-setting-title-meta">
                <div class="apparatus-setting-title-row">
                  <h2 class="apparatus-setting-title">Apparatus SEO, Meta Data &amp; Social</h2>
                </div>
                <p class="apparatus-setting-desc">Configure search engine indexing, browser title branding, OpenGraph social cards, and favicon.</p>
              </div>
            </div>

            <div class="apparatus-setting-body">
              <div class="apparatus-seo-form-grid">
                
                <div class="apparatus-prof-field">
                  <label class="apparatus-prof-label" for="app-set-seo-title">Site Title / Browser Tab Title</label>
                  <div class="apparatus-prof-input-wrap">
                    <span class="apparatus-prof-input-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/></svg>
                    </span>
                    <input type="text" id="app-set-seo-title" class="apparatus-prof-input with-icon" placeholder="ArixByte Cloud — Game &amp; VPS Infrastructure">
                  </div>
                </div>

                <div class="apparatus-prof-field">
                  <label class="apparatus-prof-label" for="app-set-seo-desc">Meta Description (Search &amp; Social Previews)</label>
                  <div class="apparatus-prof-input-wrap">
                    <span class="apparatus-prof-input-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                    </span>
                    <input type="text" id="app-set-seo-desc" class="apparatus-prof-input with-icon" placeholder="Deploy and manage high-performance game servers, Cloud VPS, and infrastructure with Apparatus Theme.">
                  </div>
                </div>

                <div class="apparatus-prof-field">
                  <label class="apparatus-prof-label" for="app-set-seo-keywords">Meta Keywords (Comma Separated)</label>
                  <div class="apparatus-prof-input-wrap">
                    <span class="apparatus-prof-input-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>
                    </span>
                    <input type="text" id="app-set-seo-keywords" class="apparatus-prof-input with-icon" placeholder="pterodactyl, game servers, cloud vps, hosting, arixbyte">
                  </div>
                </div>

                <div class="apparatus-prof-field">
                  <label class="apparatus-prof-label" for="app-set-seo-ogimg">OpenGraph Social Banner URL (Discord / Twitter)</label>
                  <div class="apparatus-prof-input-wrap">
                    <span class="apparatus-prof-input-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                    </span>
                    <input type="text" id="app-set-seo-ogimg" class="apparatus-prof-input with-icon" placeholder="https://arixbyte.com/banner.png">
                  </div>
                </div>

                <div class="apparatus-prof-field">
                  <label class="apparatus-prof-label" for="app-set-seo-favicon">Custom Favicon URL</label>
                  <div class="apparatus-prof-input-wrap">
                    <span class="apparatus-prof-input-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>
                    </span>
                    <input type="text" id="app-set-seo-favicon" class="apparatus-prof-input with-icon" placeholder="https://arixbyte.com/favicon.ico">
                  </div>
                </div>

                <div class="apparatus-prof-field">
                  <label class="apparatus-prof-label" for="app-set-seo-robots">Search Engine Robots Policy</label>
                  <div class="apparatus-prof-input-wrap">
                    <span class="apparatus-prof-input-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                    </span>
                    <select id="app-set-seo-robots" class="apparatus-prof-input with-icon apparatus-prof-select">
                      <option value="index, follow">Publicly Indexed (index, follow)</option>
                      <option value="noindex, nofollow">Private Panel (noindex, nofollow)</option>
                      <option value="noindex, follow">Unlisted (noindex, follow)</option>
                    </select>
                  </div>
                </div>

              </div>

              <div class="apparatus-seo-actions-bar" style="margin-top: 1.5rem; display: flex; justify-content: flex-end; gap: 0.85rem;">
                <button type="button" class="apparatus-btn apparatus-btn-glass" id="app-set-seo-reset-btn">
                  <i class="ri-refresh-line"></i> Reset Defaults
                </button>
                <button type="button" class="apparatus-btn apparatus-btn-primary" id="app-set-seo-save-btn">
                  <i class="ri-check-line"></i> Save SEO &amp; Meta Data
                </button>
              </div>

            </div>
          </div>

          <!-- CARD 2: SITE BRANDING & AMBIENT WATERMARK -->
          <div class="apparatus-card apparatus-setting-card" id="apparatus-admin-brand-card">
            <div class="apparatus-setting-card-head">
              <div class="apparatus-setting-icon-box" style="background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.09); color: rgba(226, 232, 240, 0.78);">
                <i class="ri-shield-star-line"></i>
              </div>
              <div class="apparatus-setting-title-meta">
                <div class="apparatus-setting-title-row">
                  <h2 class="apparatus-setting-title">Site Branding &amp; Watermark Engine</h2>
                </div>
                <p class="apparatus-setting-desc">Customize brand display name, sidebar branding, ambient background watermark, and copyright.</p>
              </div>
            </div>

            <div class="apparatus-setting-body">
              <div class="apparatus-seo-form-grid">
                
                <div class="apparatus-prof-field">
                  <label class="apparatus-prof-label" for="app-set-brand-name">Brand Display Name (Sidebar &amp; Headers)</label>
                  <div class="apparatus-prof-input-wrap">
                    <span class="apparatus-prof-input-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                    </span>
                    <input type="text" id="app-set-brand-name" class="apparatus-prof-input with-icon" placeholder="ARIXBYTE CLOUD">
                  </div>
                </div>

                <div class="apparatus-prof-field">
                  <label class="apparatus-prof-label" for="app-set-watermark-title">Ambient Watermark Main Title</label>
                  <div class="apparatus-prof-input-wrap">
                    <span class="apparatus-prof-input-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
                    </span>
                    <input type="text" id="app-set-watermark-title" class="apparatus-prof-input with-icon" placeholder="ARIXBYTE">
                  </div>
                </div>

                <div class="apparatus-prof-field">
                  <label class="apparatus-prof-label" for="app-set-watermark-sub">Ambient Watermark Subtitle</label>
                  <div class="apparatus-prof-input-wrap">
                    <span class="apparatus-prof-input-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>
                    </span>
                    <input type="text" id="app-set-watermark-sub" class="apparatus-prof-input with-icon" placeholder="CLOUD &amp; INFRASTRUCTURES">
                  </div>
                </div>

                <div class="apparatus-prof-field">
                  <label class="apparatus-prof-label" for="app-set-footer-text">Footer Copyright Notice</label>
                  <div class="apparatus-prof-input-wrap">
                    <span class="apparatus-prof-input-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M14.83 14.83a4 4 0 1 1 0-5.66"/></svg>
                    </span>
                    <input type="text" id="app-set-footer-text" class="apparatus-prof-input with-icon" placeholder="© 2026 ArixByte Cloud. All rights reserved.">
                  </div>
                </div>

              </div>

              <div class="apparatus-seo-actions-bar" style="margin-top: 1.5rem; display: flex; justify-content: flex-end; gap: 0.85rem;">
                <button type="button" class="apparatus-btn apparatus-btn-glass" id="app-set-brand-reset-btn">
                  <i class="ri-refresh-line"></i> Reset Defaults
                </button>
                <button type="button" class="apparatus-btn apparatus-btn-primary" id="app-set-brand-save-btn">
                  <i class="ri-check-line"></i> Save Branding
                </button>
              </div>

            </div>
          </div>

          <!-- CARD 3: CUSTOM HEAD SCRIPTS & CSS INJECTION -->
          <div class="apparatus-card apparatus-setting-card" id="apparatus-admin-code-card">
            <div class="apparatus-setting-card-head">
              <div class="apparatus-setting-icon-box" style="background: rgba(167, 139, 250, 0.15); color: #a78bfa;">
                <i class="ri-code-s-slash-line"></i>
              </div>
              <div class="apparatus-setting-title-meta">
                <div class="apparatus-setting-title-row">
                  <h2 class="apparatus-setting-title">Custom Scripts &amp; CSS Injection</h2>
                </div>
                <p class="apparatus-setting-desc">Inject custom analytics, tracking tags, live chat widgets, or CSS overrides into the panel head dynamically.</p>
              </div>
            </div>

            <div class="apparatus-setting-body">
              <div style="display: flex; flex-direction: column; gap: 1.25rem;">
                
                <div class="apparatus-prof-field">
                  <label class="apparatus-prof-label" for="app-set-custom-head">Custom &lt;head&gt; HTML / Analytics Scripts</label>
                  <textarea id="app-set-custom-head" class="apparatus-prof-input" style="height: 100px; resize: vertical; padding: 0.75rem 1rem; font-family: monospace; font-size: 0.85rem; line-height: 1.45;" placeholder="<!-- Google Tag Manager, Cloudflare Web Analytics, Crisp Chat, etc. -->"></textarea>
                </div>

                <div class="apparatus-prof-field">
                  <label class="apparatus-prof-label" for="app-set-custom-css">Custom CSS Overrides</label>
                  <textarea id="app-set-custom-css" class="apparatus-prof-input" style="height: 100px; resize: vertical; padding: 0.75rem 1rem; font-family: monospace; font-size: 0.85rem; line-height: 1.45;" placeholder="/* Custom CSS rules to override theme styling */"></textarea>
                </div>

              </div>

              <div class="apparatus-seo-actions-bar" style="margin-top: 1.5rem; display: flex; justify-content: flex-end; gap: 0.85rem;">
                <button type="button" class="apparatus-btn apparatus-btn-glass" id="app-set-code-clear-btn">
                  <i class="ri-delete-bin-line"></i> Clear Code
                </button>
                <button type="button" class="apparatus-btn apparatus-btn-primary" id="app-set-code-save-btn">
                  <i class="ri-check-line"></i> Save &amp; Apply Code
                </button>
              </div>

            </div>
          </div>

          <!-- CARD 4: SYSTEM NOTICE & MAINTENANCE BANNER -->
          <div class="apparatus-card apparatus-setting-card" id="apparatus-admin-banner-card">
            <div class="apparatus-setting-card-head">
              <div class="apparatus-setting-icon-box" style="background: rgba(245, 158, 11, 0.15); color: #fbbf24;">
                <i class="ri-broadcast-line"></i>
              </div>
              <div class="apparatus-setting-title-meta">
                <div class="apparatus-setting-title-row">
                  <h2 class="apparatus-setting-title">System Notice &amp; Maintenance Banner</h2>
                </div>
                <p class="apparatus-setting-desc">Broadcast a high-visibility global announcement or maintenance notice to all users across the panel.</p>
              </div>
              <div class="apparatus-setting-toggle-wrap">
                <label class="apparatus-switch">
                  <input type="checkbox" id="app-set-banner-toggle">
                  <span class="apparatus-slider"></span>
                </label>
              </div>
            </div>

            <div class="apparatus-setting-body">
              <div class="apparatus-seo-form-grid">
                
                <div class="apparatus-prof-field" style="grid-column: span 2;">
                  <label class="apparatus-prof-label" for="app-set-banner-msg">Banner Notice Message</label>
                  <div class="apparatus-prof-input-wrap">
                    <span class="apparatus-prof-input-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                    </span>
                    <input type="text" id="app-set-banner-msg" class="apparatus-prof-input with-icon" placeholder="Notice: Scheduled node upgrade tonight at 02:00 UTC.">
                  </div>
                </div>

                <div class="apparatus-prof-field">
                  <label class="apparatus-prof-label" for="app-set-banner-type">Banner Alert Accent</label>
                  <div class="apparatus-prof-input-wrap">
                    <span class="apparatus-prof-input-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                    </span>
                    <select id="app-set-banner-type" class="apparatus-prof-input with-icon apparatus-prof-select">
                      <option value="info">Information (Cyan / Blue Accent)</option>
                      <option value="warning">Warning / Maintenance (Amber Accent)</option>
                      <option value="critical">Critical Outage (Rose / Red Accent)</option>
                    </select>
                  </div>
                </div>

                <div class="apparatus-prof-field">
                  <label class="apparatus-prof-label" for="app-set-status-url">Status Page URL (Optional Link)</label>
                  <div class="apparatus-prof-input-wrap">
                    <span class="apparatus-prof-input-icon">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                    </span>
                    <input type="text" id="app-set-status-url" class="apparatus-prof-input with-icon" placeholder="https://status.arixbyte.com">
                  </div>
                </div>

              </div>

              <div class="apparatus-seo-actions-bar" style="margin-top: 1.5rem; display: flex; justify-content: flex-end; gap: 0.85rem;">
                <button type="button" class="apparatus-btn apparatus-btn-primary" id="app-set-banner-save-btn">
                  <i class="ri-check-line"></i> Save System Notice
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    `;

    const app = document.getElementById('app') || document.body;
    const setView = document.getElementById('apparatus-settings-view');
    const resView = document.getElementById('apparatus-resource-view');
    const dash = document.getElementById('apparatus-dashboard-view');
    if (setView && setView.parentNode) {
      setView.parentNode.insertBefore(appSetView, setView.nextSibling);
    } else if (resView && resView.parentNode) {
      resView.parentNode.insertBefore(appSetView, resView.nextSibling);
    } else if (dash && dash.parentNode) {
      dash.parentNode.insertBefore(appSetView, dash.nextSibling);
    } else if (app) {
      app.appendChild(appSetView);
    }

    // Attach back buttons
    const backBtn1 = document.getElementById('apparatus-admin-set-back-btn');
    const backBtn2 = document.getElementById('apparatus-admin-set-back-btn-2');
    function goBackFromAdminSettings(e) {
      e.preventDefault();
      if (window.location.pathname !== '/' || window.location.hash) {
        history.pushState(null, '', '/');
      }
      applyViewMode();
      smoothScrollToTop();
    }
    if (backBtn1) backBtn1.addEventListener('click', goBackFromAdminSettings);
    if (backBtn2) backBtn2.addEventListener('click', goBackFromAdminSettings);

    // 1. SEO Handlers
    const seoTitleInp = appSetView.querySelector('#app-set-seo-title');
    const seoDescInp = appSetView.querySelector('#app-set-seo-desc');
    const seoKwInp = appSetView.querySelector('#app-set-seo-keywords');
    const seoOgImgInp = appSetView.querySelector('#app-set-seo-ogimg');
    const seoFavInp = appSetView.querySelector('#app-set-seo-favicon');
    const seoRobotsInp = appSetView.querySelector('#app-set-seo-robots');
    const seoSaveBtn = appSetView.querySelector('#app-set-seo-save-btn');
    const seoResetBtn = appSetView.querySelector('#app-set-seo-reset-btn');

    try {
      const storedSeo = JSON.parse(localStorage.getItem('apparatus_seo_settings') || '{}');
      if (seoTitleInp) seoTitleInp.value = storedSeo.title || document.title || 'ArixByte Cloud — Game & VPS Infrastructure';
      if (seoDescInp) seoDescInp.value = storedSeo.description || 'Deploy and manage high-performance game servers, Cloud VPS, and infrastructure with Apparatus Theme.';
      if (seoKwInp) seoKwInp.value = storedSeo.keywords || 'pterodactyl, game servers, cloud vps, hosting, arixbyte';
      if (seoOgImgInp) seoOgImgInp.value = storedSeo.ogImage || '';
      if (seoFavInp) seoFavInp.value = storedSeo.favicon || '';
      if (seoRobotsInp && storedSeo.robots) seoRobotsInp.value = storedSeo.robots;
    } catch (e) { }

    if (seoSaveBtn) {
      seoSaveBtn.addEventListener('click', function () {
        const seoData = {
          title: seoTitleInp ? seoTitleInp.value.trim() : '',
          description: seoDescInp ? seoDescInp.value.trim() : '',
          keywords: seoKwInp ? seoKwInp.value.trim() : '',
          ogTitle: seoTitleInp ? seoTitleInp.value.trim() : '',
          ogImage: seoOgImgInp ? seoOgImgInp.value.trim() : '',
          favicon: seoFavInp ? seoFavInp.value.trim() : '',
          robots: seoRobotsInp ? seoRobotsInp.value : 'index, follow'
        };
        localStorage.setItem('apparatus_seo_settings', JSON.stringify(seoData));
        applySeoMetadata();
        showToast('success', 'SEO & Metadata Saved', 'Site meta tags and browser title updated live!');
      });
    }

    if (seoResetBtn) {
      seoResetBtn.addEventListener('click', function () {
        localStorage.removeItem('apparatus_seo_settings');
        if (seoTitleInp) seoTitleInp.value = 'ArixByte Cloud — Game & VPS Infrastructure';
        if (seoDescInp) seoDescInp.value = 'Deploy and manage high-performance game servers, Cloud VPS, and infrastructure with Apparatus Theme.';
        if (seoKwInp) seoKwInp.value = 'pterodactyl, game servers, cloud vps, hosting, arixbyte';
        if (seoOgImgInp) seoOgImgInp.value = '';
        if (seoFavInp) seoFavInp.value = '';
        if (seoRobotsInp) seoRobotsInp.value = 'index, follow';
        applySeoMetadata();
        showToast('info', 'SEO Reset', 'Default SEO values restored.');
      });
    }

    // 2. Branding Handlers
    const brandNameInp = appSetView.querySelector('#app-set-brand-name');
    const wmTitleInp = appSetView.querySelector('#app-set-watermark-title');
    const wmSubInp = appSetView.querySelector('#app-set-watermark-sub');
    const footerTextInp = appSetView.querySelector('#app-set-footer-text');
    const brandSaveBtn = appSetView.querySelector('#app-set-brand-save-btn');
    const brandResetBtn = appSetView.querySelector('#app-set-brand-reset-btn');

    try {
      const storedBrand = JSON.parse(localStorage.getItem('apparatus_branding_settings') || '{}');
      if (brandNameInp) brandNameInp.value = storedBrand.brandName || 'ARIXBYTE CLOUD';
      if (wmTitleInp) wmTitleInp.value = storedBrand.watermarkTitle || 'ARIXBYTE';
      if (wmSubInp) wmSubInp.value = storedBrand.watermarkSubtitle || 'CLOUD & INFRASTRUCTURES';
      if (footerTextInp) footerTextInp.value = storedBrand.footerText || '© 2026 ArixByte Cloud. All rights reserved.';
    } catch (e) { }

    if (brandSaveBtn) {
      brandSaveBtn.addEventListener('click', function () {
        const brandData = {
          brandName: brandNameInp ? brandNameInp.value.trim() : 'ARIXBYTE CLOUD',
          watermarkTitle: wmTitleInp ? wmTitleInp.value.trim() : 'ARIXBYTE',
          watermarkSubtitle: wmSubInp ? wmSubInp.value.trim() : 'CLOUD & INFRASTRUCTURES',
          footerText: footerTextInp ? footerTextInp.value.trim() : '© 2026 ArixByte Cloud. All rights reserved.'
        };
        localStorage.setItem('apparatus_branding_settings', JSON.stringify(brandData));
        applyBrandingSettings();
        showToast('success', 'Branding Saved', 'Sidebar brand and ambient watermark updated live!');
      });
    }

    if (brandResetBtn) {
      brandResetBtn.addEventListener('click', function () {
        localStorage.removeItem('apparatus_branding_settings');
        if (brandNameInp) brandNameInp.value = 'ARIXBYTE CLOUD';
        if (wmTitleInp) wmTitleInp.value = 'ARIXBYTE';
        if (wmSubInp) wmSubInp.value = 'CLOUD & INFRASTRUCTURES';
        if (footerTextInp) footerTextInp.value = '© 2026 ArixByte Cloud. All rights reserved.';
        applyBrandingSettings();
        showToast('info', 'Branding Reset', 'Default brand names and watermark restored.');
      });
    }

    // 3. Custom Code Handlers
    const codeHeadInp = appSetView.querySelector('#app-set-custom-head');
    const codeCssInp = appSetView.querySelector('#app-set-custom-css');
    const codeSaveBtn = appSetView.querySelector('#app-set-code-save-btn');
    const codeClearBtn = appSetView.querySelector('#app-set-code-clear-btn');

    try {
      const storedCode = JSON.parse(localStorage.getItem('apparatus_custom_code') || '{}');
      if (codeHeadInp) codeHeadInp.value = storedCode.head || '';
      if (codeCssInp) codeCssInp.value = storedCode.css || '';
    } catch (e) { }

    if (codeSaveBtn) {
      codeSaveBtn.addEventListener('click', function () {
        const codeData = {
          head: codeHeadInp ? codeHeadInp.value : '',
          css: codeCssInp ? codeCssInp.value : ''
        };
        localStorage.setItem('apparatus_custom_code', JSON.stringify(codeData));
        applyCustomCode();
        showToast('success', 'Custom Code Applied', 'Injected styles and head scripts updated.');
      });
    }

    if (codeClearBtn) {
      codeClearBtn.addEventListener('click', function () {
        localStorage.removeItem('apparatus_custom_code');
        if (codeHeadInp) codeHeadInp.value = '';
        if (codeCssInp) codeCssInp.value = '';
        applyCustomCode();
        showToast('info', 'Code Cleared', 'Custom CSS and head scripts removed.');
      });
    }

    // 4. Maintenance / Banner Handlers
    const bannerToggle = appSetView.querySelector('#app-set-banner-toggle');
    const bannerMsgInp = appSetView.querySelector('#app-set-banner-msg');
    const bannerTypeInp = appSetView.querySelector('#app-set-banner-type');
    const bannerStatusInp = appSetView.querySelector('#app-set-status-url');
    const bannerSaveBtn = appSetView.querySelector('#app-set-banner-save-btn');

    try {
      const storedBanner = JSON.parse(localStorage.getItem('apparatus_system_banner') || '{}');
      if (bannerToggle) bannerToggle.checked = !!storedBanner.enabled;
      if (bannerMsgInp) bannerMsgInp.value = storedBanner.message || 'Notice: Scheduled node upgrade tonight at 02:00 UTC.';
      if (bannerTypeInp && storedBanner.type) bannerTypeInp.value = storedBanner.type;
      if (bannerStatusInp) bannerStatusInp.value = storedBanner.statusUrl || '';
    } catch (e) { }

    if (bannerSaveBtn) {
      bannerSaveBtn.addEventListener('click', function () {
        const bannerData = {
          enabled: bannerToggle ? bannerToggle.checked : false,
          message: bannerMsgInp ? bannerMsgInp.value.trim() : '',
          type: bannerTypeInp ? bannerTypeInp.value : 'info',
          statusUrl: bannerStatusInp ? bannerStatusInp.value.trim() : ''
        };
        localStorage.setItem('apparatus_system_banner', JSON.stringify(bannerData));
        applySystemBanner();
        showToast('success', 'System Notice Saved', bannerData.enabled ? 'Announcement banner is now live!' : 'Banner hidden.');
      });
    }
  }

  // ==============================================================================
  // User Profile Studio: Personal Identity, Avatar Studio, Badges & Preferences
  // Mounted directly above Update Password, Update Email, and Two-Step Verification
  // ==============================================================================
  function getAccountPageElements() {
    const rawPath = window.location.pathname || '';
    if (rawPath !== '/account' && rawPath !== '/account/') return null;

    let card1 = null;
    let gridContainer = null;

    // Check 1: Find via password input on /account
    const pwInputs = document.querySelectorAll('input[type="password"]');
    for (let i = 0; i < pwInputs.length; i++) {
      const form = pwInputs[i].closest('form');
      if (!form) continue;

      let curr = form;
      while (curr && curr.parentElement && curr.parentElement !== document.body && curr.parentElement.id !== 'app') {
        const p = curr.parentElement;
        const pText = (p.textContent || '').toLowerCase();
        if (pText.includes('email') && (p.children.length >= 2 || pText.includes('two-step') || pText.includes('2fa'))) {
          card1 = curr;
          gridContainer = p;
          break;
        }
        curr = p;
      }
      if (gridContainer) break;
    }

    // Check 2: Find via heading containing "password"
    if (!gridContainer) {
      const headings = document.querySelectorAll('h1, h2, h3, h4');
      for (let i = 0; i < headings.length; i++) {
        const text = (headings[i].textContent || '').trim().toLowerCase();
        if (text.includes('password')) {
          let curr = headings[i];
          while (curr && curr.parentElement && curr.parentElement !== document.body && curr.parentElement.id !== 'app') {
            const p = curr.parentElement;
            const pText = (p.textContent || '').toLowerCase();
            if (pText.includes('email') && (p.children.length >= 2 || pText.includes('two-step'))) {
              card1 = curr;
              gridContainer = p;
              break;
            }
            curr = p;
          }
          if (gridContainer) break;
        }
      }
    }

    // Check 3: QuerySelector fallback
    if (!gridContainer) {
      gridContainer = document.querySelector('div.md\\:grid') ||
        document.querySelector('div[class*="md:grid"]') ||
        document.querySelector('div[class*="grid-cols-2"]') ||
        document.querySelector('.sc-12to0iy-1') ||
        document.querySelector('div[class*="AccountOverviewContainer"] div[class*="grid"]') ||
        document.querySelector('div[class*="AccountOverviewContainer"] > div');
      if (gridContainer && gridContainer.children.length > 0) {
        card1 = gridContainer.children[0];
      }
    }

    if (!gridContainer) return null;

    return {
      card1: card1 || (gridContainer.children.length > 0 ? gridContainer.children[0] : null),
      gridContainer: gridContainer,
      pageContainer: gridContainer.parentElement
    };
  }

  function injectUserProfileSection() {
    return;
    var rawPath = window.location.pathname || '';
    if (rawPath !== '/account' && rawPath !== '/account/') return;

    var els = getAccountPageElements();
    if (!els) return;

    var existing = document.getElementById('apparatus-user-profile-section');
    if (existing) {
      var exTargetRef = els.card1 || els.gridContainer;
      if (exTargetRef && exTargetRef.parentNode && existing.nextSibling !== exTargetRef) {
        exTargetRef.parentNode.insertBefore(existing, exTargetRef);
      }
      existing.style.setProperty('display', 'block', 'important');
      return;
    }

    var section = document.createElement('div');
    section.id = 'apparatus-user-profile-section';
    section.className = 'apparatus-user-profile-section';

    const user = window.PterodactylUser || {};
    const username = localStorage.getItem('apparatus_profile_username') || user.username || 'mudit';
    const email = user.email || 'muditkumar.me@gmail.com';
    const firstName = localStorage.getItem('apparatus_profile_firstname') || user.first_name || user.name_first || 'Mudit';
    const lastName = localStorage.getItem('apparatus_profile_lastname') || user.last_name || user.name_last || 'Kumar';
    const bio = localStorage.getItem('apparatus_profile_bio') || 'ArixByte Cloud Administrator';
    const defaultAvatar = 'https://api.dicebear.com/7.x/bottts/svg?seed=' + encodeURIComponent(username);
    const avatar = localStorage.getItem('apparatus_profile_avatar') || defaultAvatar;
    const timezone = localStorage.getItem('apparatus_profile_timezone') || 'Asia/Kolkata';
    const isAdmin = !!user.root_admin;
    const is2fa = !!user.use_totp;
    const _uBanner = window.PterodactylUser || {};
    const isVerified = localStorage.getItem('apparatus_user_verified') === 'true' || (_uBanner.email === 'demo@arixbyte.com' && !window.location.search.includes('unverified=1'));
    const memberYear = user.created_at ? new Date(user.created_at).getFullYear() : '2026';

    
      section = document.createElement('div');
      section.id = 'apparatus-user-profile-section';
      section.className = 'apparatus-user-profile-section';

    section.innerHTML = `
      <div class="apparatus-card apparatus-user-profile-card">
        <!-- Top Profile Banner & Meta (No capsules, clean minimal typography) -->
        <div class="apparatus-prof-top-bar">
          <div class="apparatus-prof-identity-group">
            <div class="apparatus-prof-avatar-ring">
              <img src="${avatar}" id="apparatus-prof-avatar-img" class="apparatus-prof-avatar-img" alt="Avatar" onerror="this.src='https://api.dicebear.com/7.x/bottts/svg?seed=mudit';">
              <span class="apparatus-prof-online-dot" title="Account Status: Online"></span>
            </div>
            <div class="apparatus-prof-identity-text">
              <div class="apparatus-prof-name-row">
                <h2 class="apparatus-prof-display-name" id="apparatus-prof-preview-name">${firstName} ${lastName}</h2>
                <span class="apparatus-prof-handle" id="apparatus-prof-preview-handle">@${username}</span>
              </div>
              <p class="apparatus-prof-meta-line">
                <span class="apparatus-prof-role-label ${isAdmin ? 'admin' : ''}">${isAdmin ? 'Administrator' : 'Standard Member'}</span>
                <span class="apparatus-prof-sep">•</span>
                <span>Member since ${memberYear}</span>
                <span class="apparatus-prof-sep">•</span>
                <span class="${is2fa ? 'apparatus-prof-2fa-on' : 'apparatus-prof-2fa-off'}">${is2fa ? '2FA Enabled' : '2FA Inactive'}</span>
                <span class="apparatus-prof-sep">•</span>
                <span class="apparatus-prof-verified-status ${isVerified ? 'verified' : 'unverified'}" id="apparatus-prof-verified-badge">
                  ${isVerified ? '<i class="ri-checkbox-circle-fill" style="color: #34d399;"></i> <strong style="color: #34d399;">Verified Account</strong>' : '<i class="ri-shield-cross-line" style="color: #fb7185;"></i> <span style="color: #fb7185;">Unverified</span>'}
                </span>
                ${!isVerified ? '<button class="apparatus-btn apparatus-btn-glass" id="apparatus-prof-quick-verify-btn" style="padding: 0.2rem 0.65rem; font-size: 0.78rem; border-radius: 6px; margin-left: 0.5rem; cursor: pointer;"><i class="ri-shield-check-line"></i> Verify Now</button>' : ''}
              </p>
            </div>
          </div>
        </div>

        <!-- Form Body: Clean 3-Column / 2-Column Grid with Title Case Labels -->
        <div class="apparatus-prof-form-body">
          <div class="apparatus-prof-row-3col">
            <div class="apparatus-prof-field">
              <label class="apparatus-prof-label" for="apparatus-prof-username">Username <span class="apparatus-prof-req">*</span></label>
              <div class="apparatus-prof-input-wrap">
                <span class="apparatus-prof-input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"></path></svg>
                </span>
                <input type="text" id="apparatus-prof-username" class="apparatus-prof-input with-icon" value="${username}" placeholder="Username">
              </div>
            </div>

            <div class="apparatus-prof-field">
              <label class="apparatus-prof-label" for="apparatus-prof-firstname">First Name</label>
              <div class="apparatus-prof-input-wrap">
                <span class="apparatus-prof-input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                </span>
                <input type="text" id="apparatus-prof-firstname" class="apparatus-prof-input with-icon" value="${firstName}" placeholder="First Name">
              </div>
            </div>

            <div class="apparatus-prof-field">
              <label class="apparatus-prof-label" for="apparatus-prof-lastname">Last Name</label>
              <div class="apparatus-prof-input-wrap">
                <span class="apparatus-prof-input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                </span>
                <input type="text" id="apparatus-prof-lastname" class="apparatus-prof-input with-icon" value="${lastName}" placeholder="Last Name">
              </div>
            </div>
          </div>

          <div class="apparatus-prof-row-2col">
            <div class="apparatus-prof-field">
              <label class="apparatus-prof-label" for="apparatus-prof-bio">Status / Bio Tagline</label>
              <div class="apparatus-prof-input-wrap">
                <span class="apparatus-prof-input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path><line x1="8" y1="10" x2="16" y2="10"></line></svg>
                </span>
                <input type="text" id="apparatus-prof-bio" class="apparatus-prof-input with-icon" value="${bio}" placeholder="e.g. Infrastructure Engineer & Gamer">
              </div>
            </div>

            <div class="apparatus-prof-field">
              <label class="apparatus-prof-label" for="apparatus-prof-timezone">Account Timezone</label>
              <div class="apparatus-prof-input-wrap">
                <span class="apparatus-prof-input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                </span>
                <select id="apparatus-prof-timezone" class="apparatus-prof-input with-icon apparatus-prof-select">
                  <option value="Asia/Kolkata" ${timezone === 'Asia/Kolkata' ? 'selected' : ''}>Asia/Kolkata (IST +5:30)</option>
                  <option value="UTC" ${timezone === 'UTC' ? 'selected' : ''}>UTC (Universal Time)</option>
                  <option value="America/New_York" ${timezone === 'America/New_York' ? 'selected' : ''}>America/New_York (EST)</option>
                  <option value="America/Los_Angeles" ${timezone === 'America/Los_Angeles' ? 'selected' : ''}>America/Los_Angeles (PST)</option>
                  <option value="Europe/London" ${timezone === 'Europe/London' ? 'selected' : ''}>Europe/London (GMT)</option>
                  <option value="Europe/Berlin" ${timezone === 'Europe/Berlin' ? 'selected' : ''}>Europe/Berlin (CET)</option>
                  <option value="Asia/Singapore" ${timezone === 'Asia/Singapore' ? 'selected' : ''}>Asia/Singapore (SGT)</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Avatar & Customization Row -->
          <div class="apparatus-prof-row-2col">
            <div class="apparatus-prof-field">
              <label class="apparatus-prof-label">Quick Avatar Presets</label>
              <div class="apparatus-prof-preset-row">
                <button type="button" class="apparatus-prof-preset-btn" data-avatar="https://api.dicebear.com/7.x/bottts/svg?seed=ArixGamer" title="Cyber Bot">
                  <img src="https://api.dicebear.com/7.x/bottts/svg?seed=ArixGamer" alt="Bot">
                </button>
                <button type="button" class="apparatus-prof-preset-btn" data-avatar="https://api.dicebear.com/7.x/shapes/svg?seed=CyberCore" title="Geometric Shapes">
                  <img src="https://api.dicebear.com/7.x/shapes/svg?seed=CyberCore" alt="Shapes">
                </button>
                <button type="button" class="apparatus-prof-preset-btn" data-avatar="https://api.dicebear.com/7.x/pixel-art/svg?seed=ArixByte" title="Pixel Retro">
                  <img src="https://api.dicebear.com/7.x/pixel-art/svg?seed=ArixByte" alt="Pixel">
                </button>
                <button type="button" class="apparatus-prof-preset-btn" data-avatar="https://api.dicebear.com/7.x/identicon/svg?seed=CloudOps" title="Security Matrix">
                  <img src="https://api.dicebear.com/7.x/identicon/svg?seed=CloudOps" alt="Identicon">
                </button>
                <button type="button" class="apparatus-prof-preset-btn" data-avatar="https://api.dicebear.com/7.x/thumbs/svg?seed=ServerRoot" title="Neon Operator">
                  <img src="https://api.dicebear.com/7.x/thumbs/svg?seed=ServerRoot" alt="Thumbs">
                </button>
              </div>
            </div>

            <div class="apparatus-prof-field">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
                <label class="apparatus-prof-label" for="apparatus-prof-avatar-url" style="margin-bottom: 0;">Profile Icon / Avatar</label>
                <div class="apparatus-prof-upload-action">
                  <input type="file" id="apparatus-prof-file-input" accept="image/*" style="display: none;">
                  <button type="button" class="apparatus-btn apparatus-btn-glass apparatus-btn-sm" id="apparatus-prof-upload-btn" style="padding: 0.35rem 0.75rem; font-size: 0.8rem; gap: 0.4rem;">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                    Upload Icon
                  </button>
                </div>
              </div>
              <div class="apparatus-prof-url-input-wrap">
                <div class="apparatus-prof-input-wrap" style="flex: 1;">
                  <span class="apparatus-prof-input-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                  </span>
                  <input type="text" id="apparatus-prof-avatar-url" class="apparatus-prof-input with-icon" placeholder="https://example.com/avatar.png" value="${avatar}">
                </div>
                <button type="button" class="apparatus-btn apparatus-btn-glass apparatus-btn-sm" id="apparatus-prof-apply-url-btn">Apply</button>
              </div>
            </div>
          </div>

          <!-- Bottom Actions & Privacy Row -->
          <div class="apparatus-prof-footer-bar">
            <div class="apparatus-prof-privacy-group">
              <label class="apparatus-switch">
                <input type="checkbox" id="apparatus-prof-privacy-toggle" ${localStorage.getItem('apparatus_privacy') !== 'false' ? 'checked' : ''}>
                <span class="apparatus-slider"></span>
              </label>
              <div class="apparatus-prof-privacy-text">
                <span class="apparatus-prof-privacy-title">Privacy Blur Mode</span>
                <span class="apparatus-prof-privacy-desc">Blur sensitive credentials & financial balances</span>
              </div>
            </div>

            <div class="apparatus-prof-actions">
              <button type="button" class="apparatus-btn apparatus-btn-glass" id="apparatus-prof-reset-btn">
                <i class="ri-refresh-line"></i> <span>Reset</span>
              </button>
              <button type="button" class="apparatus-btn apparatus-btn-primary" id="apparatus-prof-save-btn">
                <i class="ri-check-line"></i> <span>Save Profile Changes</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    // Wire up Avatar Preview, Presets, and Local File Upload
    const avatarImg = section.querySelector('#apparatus-prof-avatar-img');
    const avatarUrlInput = section.querySelector('#apparatus-prof-avatar-url');
    const applyUrlBtn = section.querySelector('#apparatus-prof-apply-url-btn');
    const uploadBtn = section.querySelector('#apparatus-prof-upload-btn');
    const fileInp = section.querySelector('#apparatus-prof-file-input');

    if (uploadBtn && fileInp) {
      uploadBtn.addEventListener('click', function () {
        fileInp.click();
      });

      fileInp.addEventListener('change', function () {
        const file = this.files && this.files[0];
        if (!file) return;
        if (!file.type.startsWith('image/')) {
          showToast('error', 'Invalid File', 'Please select an image file (PNG, JPG, SVG, WebP, GIF).');
          return;
        }
        if (file.size > 3 * 1024 * 1024) {
          showToast('error', 'File Too Large', 'Please select an image under 3MB.');
          return;
        }

        const reader = new FileReader();
        reader.onload = function (e) {
          const dataUrl = e.target.result;
          if (avatarImg) avatarImg.src = dataUrl;
          if (avatarUrlInput) avatarUrlInput.value = dataUrl;
          showToast('success', 'Profile Icon Uploaded', 'New profile icon loaded! Click "Save Profile Changes" to apply.');
        };
        reader.onerror = function () {
          showToast('error', 'Upload Error', 'Could not read selected file.');
        };
        reader.readAsDataURL(file);
      });
    }

    if (applyUrlBtn && avatarUrlInput && avatarImg) {
      applyUrlBtn.addEventListener('click', function () {
        const val = avatarUrlInput.value.trim();
        if (val) {
          avatarImg.src = val;
          showToast('info', 'Avatar Preview', 'Previewing custom avatar image.');
        }
      });
    }

    // Wire up Avatar Preset Buttons
    section.querySelectorAll('.apparatus-prof-preset-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const pUrl = this.getAttribute('data-avatar');
        if (pUrl && avatarImg && avatarUrlInput) {
          avatarImg.src = pUrl;
          avatarUrlInput.value = pUrl;
          showToast('info', 'Avatar Selected', 'Click "Save Profile Changes" to confirm.');
        }
      });
    });

    // Wire up Real-Time Display Name and Handle previews
    const uInput = section.querySelector('#apparatus-prof-username');
    const fInput = section.querySelector('#apparatus-prof-firstname');
    const lInput = section.querySelector('#apparatus-prof-lastname');
    const pName = section.querySelector('#apparatus-prof-preview-name');
    const pHandle = section.querySelector('#apparatus-prof-preview-handle');

    function updatePreviewName() {
      if (pName && fInput && lInput) {
        const f = fInput.value.trim() || 'Mudit';
        const l = lInput.value.trim() || 'Kumar';
        pName.textContent = f + ' ' + l;
      }
      if (pHandle && uInput) {
        pHandle.textContent = '@' + (uInput.value.trim() || 'mudit');
      }
    }
    if (uInput) uInput.addEventListener('input', updatePreviewName);
    if (fInput) fInput.addEventListener('input', updatePreviewName);
    if (lInput) lInput.addEventListener('input', updatePreviewName);

    // Privacy toggle in profile
    const profPrivToggle = section.querySelector('#apparatus-prof-privacy-toggle');
    if (profPrivToggle) {
      profPrivToggle.addEventListener('change', function () {
        const isPriv = profPrivToggle.checked;
        localStorage.setItem('apparatus_privacy', isPriv ? 'true' : 'false');
        if (isPriv) {
          document.body.classList.add('apparatus-privacy-active');
        } else {
          document.body.classList.remove('apparatus-privacy-active');
        }
      });
    }

    // Save Profile Changes
    const saveBtn = section.querySelector('#apparatus-prof-save-btn');
    if (saveBtn) {
      saveBtn.addEventListener('click', function () {
        const newU = uInput ? uInput.value.trim() : username;
        const newF = fInput ? fInput.value.trim() : firstName;
        const newL = lInput ? lInput.value.trim() : lastName;
        const newBio = section.querySelector('#apparatus-prof-bio') ? section.querySelector('#apparatus-prof-bio').value.trim() : bio;
        const newTz = section.querySelector('#apparatus-prof-timezone') ? section.querySelector('#apparatus-prof-timezone').value : timezone;
        const newAv = avatarUrlInput ? avatarUrlInput.value.trim() : avatar;

        if (!newU) {
          showToast('error', 'Validation Error', 'Username cannot be left blank.');
          return;
        }

        localStorage.setItem('apparatus_profile_username', newU);
        localStorage.setItem('apparatus_profile_firstname', newF);
        localStorage.setItem('apparatus_profile_lastname', newL);
        localStorage.setItem('apparatus_profile_bio', newBio);
        localStorage.setItem('apparatus_profile_timezone', newTz);
        if (newAv) localStorage.setItem('apparatus_profile_avatar', newAv);

        if (window.PterodactylUser) {
          window.PterodactylUser.username = newU;
          window.PterodactylUser.first_name = newF;
          window.PterodactylUser.last_name = newL;
        }

        const heroU = document.getElementById('apparatus-welcome-username');
        if (heroU) heroU.textContent = newU;

        showToast('success', 'Profile Updated', 'Your profile details and avatar have been saved successfully!');
      });
    }

    // Reset Default
    const resetBtn = section.querySelector('#apparatus-prof-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        localStorage.removeItem('apparatus_profile_username');
        localStorage.removeItem('apparatus_profile_firstname');
        localStorage.removeItem('apparatus_profile_lastname');
        localStorage.removeItem('apparatus_profile_bio');
        localStorage.removeItem('apparatus_profile_avatar');
        localStorage.removeItem('apparatus_profile_timezone');
        showToast('info', 'Profile Reset', 'Reloading default account details...');
        setTimeout(function () {
          window.location.reload();
        }, 600);
      });
    }

    const quickVerifyBtn = section.querySelector('#apparatus-prof-quick-verify-btn');
    if (quickVerifyBtn) {
      quickVerifyBtn.addEventListener('click', function () {
        openEnterCodeModal();
      });
    }

    // Mount section right above card1 or gridContainer in its real DOM parent (guaranteed on every route sync)
    const targetRef = els.card1 || els.gridContainer;
    if (targetRef && targetRef.parentNode) {
      if (section.parentElement !== targetRef.parentNode || section.nextSibling !== targetRef) {
        targetRef.parentNode.insertBefore(section, targetRef);
      }
    } else if (els.pageContainer) {
      if (section.parentElement !== els.pageContainer) {
        els.pageContainer.prepend(section);
      }
    }
    section.style.setProperty('display', 'block', 'important');
    section.style.setProperty('visibility', 'visible', 'important');
    section.style.setProperty('opacity', '1', 'important');
    section.style.setProperty('width', '100%', 'important');
    section.style.setProperty('max-width', '100%', 'important');
    section.style.setProperty('margin-bottom', '1.5rem', 'important');
    section.style.setProperty('box-sizing', 'border-box', 'important');

    section.querySelectorAll('.apparatus-prof-input-wrap input, .apparatus-prof-input-wrap select, input.with-icon, select.with-icon').forEach(function (inp) {
      inp.style.setProperty('padding-left', '3rem', 'important');
    });

    normalizeAccountCards();
  }

  // ==============================================================================
  // Account Overview Cards Alignment & Flush 100% Width Normalization
  // ==============================================================================
  function normalizeAccountCards() {
    if (document.getElementById('apparatus-account-view') && !document.querySelector('#app div[class*="AccountOverviewContainer"]')) {
      return;
    }
    try {
      var rawPath = window.location.pathname || '';
      if (rawPath !== '/account' && rawPath !== '/account/') return;

      // Ensure body class is set
      document.body.classList.add('apparatus-page-account');

      var appEl = document.getElementById('app');
      if (!appEl) return;

      // 1. Walk ALL divs inside #app and force single-column layout for grids
      appEl.querySelectorAll('div').forEach(function (div) {
        var cls = div.className || '';
        if (typeof cls !== 'string') cls = '';
        var isGrid = cls.indexOf('grid') !== -1;
        if (isGrid) {
          div.style.setProperty('display', 'flex', 'important');
          div.style.setProperty('flex-direction', 'column', 'important');
          div.style.setProperty('grid-template-columns', '1fr', 'important');
          div.style.setProperty('width', '100%', 'important');
          div.style.setProperty('max-width', '100%', 'important');
          div.style.setProperty('gap', '0', 'important');
          div.style.setProperty('padding', '0', 'important');
          div.style.setProperty('margin', '0', 'important');
          div.style.setProperty('box-sizing', 'border-box', 'important');
        }
        // Remove horizontal padding from utility classes
        var hasPadding = cls.indexOf('px-') !== -1;
        if (hasPadding) {
          div.style.setProperty('padding-left', '0', 'important');
          div.style.setProperty('padding-right', '0', 'important');
        }
      });

      // 2. Force all forms, card boxes, and ContentBox containers to 100% width
      appEl.querySelectorAll('form, [class*="ContentBox"], [class*="sc-mjlt6f"]').forEach(function (el) {
        el.style.setProperty('width', '100%', 'important');
        el.style.setProperty('max-width', '100%', 'important');
        el.style.setProperty('min-width', '100%', 'important');
        el.style.setProperty('margin-left', '0', 'important');
        el.style.setProperty('margin-right', '0', 'important');
        el.style.setProperty('box-sizing', 'border-box', 'important');
      });

      // 3. Walk up from the first form to ensure all ancestors are 100% width
      var pwForm = appEl.querySelector('form');
      if (pwForm) {
        var el = pwForm;
        while (el && el.id !== 'app' && el.tagName !== 'BODY') {
          el.style.setProperty('width', '100%', 'important');
          el.style.setProperty('max-width', '100%', 'important');
          el.style.setProperty('margin-left', '0', 'important');
          el.style.setProperty('margin-right', '0', 'important');
          el.style.setProperty('box-sizing', 'border-box', 'important');
          el = el.parentElement;
        }
      }

      // 4. Force card box containers consistent styling
      appEl.querySelectorAll('[class*="sc-mjlt6f"], div.bg-neutral-700, [class*="ContentBox___StyledDiv"]').forEach(function (box) {
        box.style.setProperty('width', '100%', 'important');
        box.style.setProperty('max-width', '100%', 'important');
        box.style.setProperty('margin-left', '0', 'important');
        box.style.setProperty('margin-right', '0', 'important');
        box.style.setProperty('margin-top', '0', 'important');
        box.style.setProperty('padding', '1.25rem', 'important');
        box.style.setProperty('box-sizing', 'border-box', 'important');
      });

      // 5. Force headings alignment
      appEl.querySelectorAll('h2').forEach(function (h2) {
        h2.style.setProperty('width', '100%', 'important');
        h2.style.setProperty('margin-left', '0', 'important');
        h2.style.setProperty('margin-right', '0', 'important');
        h2.style.setProperty('margin-bottom', '0.35rem', 'important');
        h2.style.setProperty('padding-left', '0.25rem', 'important');
        h2.style.setProperty('text-align', 'left', 'important');
      });

      // 6. Force all direct children of grid-like containers full width
      appEl.querySelectorAll('div').forEach(function (div) {
        var cls = div.className || '';
        if (typeof cls !== 'string') cls = '';
        if (cls.indexOf('grid') !== -1) {
          Array.from(div.children).forEach(function (child) {
            child.style.setProperty('width', '100%', 'important');
            child.style.setProperty('max-width', '100%', 'important');
            child.style.setProperty('min-width', '100%', 'important');
            child.style.setProperty('margin', '0', 'important');
            child.style.setProperty('box-sizing', 'border-box', 'important');
            child.style.setProperty('flex', '1 1 100%', 'important');
          });
        }
      });

      // 7. Set the outer page wrapper
      var pageBlock = appEl.querySelector('[class*="PageContentBlock"]') || appEl.querySelector('.sc-12to0iy-1');
      if (pageBlock) {
        pageBlock.style.setProperty('width', '90%', 'important');
        pageBlock.style.setProperty('max-width', '1380px', 'important');
        pageBlock.style.setProperty('margin-left', 'auto', 'important');
        pageBlock.style.setProperty('margin-right', 'auto', 'important');
        pageBlock.style.setProperty('margin-top', '1.5rem', 'important');
        pageBlock.style.setProperty('display', 'flex', 'important');
        pageBlock.style.setProperty('flex-direction', 'column', 'important');
        pageBlock.style.setProperty('align-items', 'stretch', 'important');
        pageBlock.style.setProperty('gap', '1.5rem', 'important');
      }

      // 8. Strip ghost outlines from outer ContentBox wrappers
      appEl.querySelectorAll('[class*="ContentBox"]').forEach(function (outer) {
        var cls = outer.className || '';
        if (typeof cls !== 'string') cls = '';
        if (cls.indexOf('ContentBox___StyledDiv') === -1) {
          outer.style.setProperty('background', 'transparent', 'important');
          outer.style.setProperty('border', 'none', 'important');
          outer.style.setProperty('box-shadow', 'none', 'important');
          outer.style.setProperty('border-radius', '0', 'important');
        }
      });

    } catch (e) {
      console.warn('[Apparatus] normalizeAccountCards error:', e);
    }
  }

  // Re-run normalizeAccountCards with retries to handle React async rendering
  (function setupAccountCardObserver() {
    var rawPath = window.location.pathname || '';
    if (rawPath !== '/account' && rawPath !== '/account/') return;
    var delays = [100, 300, 600, 1000, 2000, 3000];
    delays.forEach(function (ms) {
      setTimeout(normalizeAccountCards, ms);
    });
    var appEl = document.getElementById('app');
    if (appEl) {
      var debounceTimer = null;
      var observer = new MutationObserver(function () {
        if (debounceTimer) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(function () {
          normalizeAccountCards();
        }, 50);
      });
      observer.observe(appEl, { childList: true, subtree: true });
      setTimeout(function () { observer.disconnect(); }, 10000);
    }
  })();
// ==============================================================================
  // Account Verification & Referral Activation System (Code Dispatch & Verification)
  // ==============================================================================
  function generate6CharVerificationCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let res = '';
    for (let i = 0; i < 6; i++) {
      res += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return res;
  }

  function handleSendVerificationCode() {
    const code = generate6CharVerificationCode();
    localStorage.setItem('apparatus_active_verification_code', code);
    localStorage.setItem('apparatus_code_timestamp', Date.now());

    const user = window.PterodactylUser || {};
    const email = localStorage.getItem('apparatus_registered_email') || user.email || 'muditkumar.me@gmail.com';
    const username = localStorage.getItem('apparatus_registered_username') || localStorage.getItem('apparatus_registered_user') || localStorage.getItem('apparatus_profile_username') || user.username || 'Client';

    // Dispatch real backend SMTP verification email
    const csrfToken = getCsrfToken();
    fetch('/auth/mail/verify-code', {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-CSRF-TOKEN': csrfToken,
        'X-Requested-With': 'XMLHttpRequest'
      },
      body: JSON.stringify({ email: email, username: username, code: code })
    }).then(function (res) {
      return res.json().catch(function () { return {}; });
    }).then(function (data) {
      if (data && data.success) {
        showToast('success', 'Email Sent via SMTP', 'Security verification code dispatched to ' + email + '!');
      } else if (data && data.message) {
        console.warn('SMTP notice:', data.message);
      }
    }).catch(function (err) {
      console.warn('SMTP verification dispatch note:', err);
    });

    showToast('info', 'Verification Email Sent', 'A 6-character verification code has been sent to ' + email + '. Please check your inbox or spam folder.');
    openEnterCodeModal();
  }

  function openEnterCodeModal() {
    const existing = document.getElementById('apparatus-verify-input-modal');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'apparatus-verify-input-modal';
    overlay.className = 'apparatus-modal-overlay';

    overlay.innerHTML = `
      <div class="apparatus-verify-modal-card">
        <div class="apparatus-verify-modal-header">
          <div style="display: flex; align-items: center; gap: 0.65rem;">
            <i class="ri-shield-keyhole-line" style="font-size: 1.4rem; color: #ec4899;"></i>
            <h3 style="margin: 0; font-size: 1.15rem; font-weight: 700; color: #fff;">Enter Verification Code</h3>
          </div>
          <button class="apparatus-email-close-btn" id="apparatus-verify-modal-close"><i class="ri-close-line"></i></button>
        </div>
        <div class="apparatus-verify-modal-body">
          <p style="color: #cbd5e1; font-size: 0.92rem; margin-bottom: 1.25rem;">
            Please enter the 6-character code sent to your registered email address to verify your account and activate your referral code.
          </p>
          <div style="text-align: center; margin-bottom: 1rem;">
            <input 
              type="text" 
              id="apparatus-code-input-field" 
              maxlength="6" 
              placeholder="E4GWJ3"
              autocomplete="off"
              style="text-align: center; font-family: 'JetBrains Mono', monospace; font-size: 2rem; font-weight: 800; letter-spacing: 0.35em; text-transform: uppercase; width: 100%; height: 62px; background: rgba(255,255,255,0.08); border: 2px solid rgba(236,72,153,0.45); border-radius: 14px; color: #fff; outline: none; box-shadow: inset 0 2px 6px rgba(0,0,0,0.3);"
            />
            <div id="apparatus-code-error-msg" style="color: #fb7185; font-size: 0.88rem; margin-top: 0.65rem; display: none;"></div>
          </div>
          <div style="display: flex; gap: 0.75rem; margin-top: 1.5rem;">
            <button class="apparatus-btn apparatus-btn-primary" id="apparatus-submit-verify-code-btn" style="flex: 1; padding: 0.75rem; font-weight: 700; border-radius: 12px; font-size: 0.95rem;">
              Verify Account
            </button>
            <button class="apparatus-btn apparatus-btn-glass" id="apparatus-resend-verify-code-btn" style="padding: 0.75rem 1.2rem; font-weight: 600; border-radius: 12px; font-size: 0.9rem;">
              Send Code
            </button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    const inputField = overlay.querySelector('#apparatus-code-input-field');
    const errMsg = overlay.querySelector('#apparatus-code-error-msg');
    const submitBtn = overlay.querySelector('#apparatus-submit-verify-code-btn');
    const resendBtn = overlay.querySelector('#apparatus-resend-verify-code-btn');
    const closeBtn = overlay.querySelector('#apparatus-verify-modal-close');

    setTimeout(function () {
      if (inputField) inputField.focus();
    }, 100);

    closeBtn.addEventListener('click', function () {
      overlay.remove();
    });

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) overlay.remove();
    });

    resendBtn.addEventListener('click', function () {
      overlay.remove();
      handleSendVerificationCode();
    });

    function verifyAttempt() {
      const val = (inputField.value || '').trim().toUpperCase();
      const expected = (localStorage.getItem('apparatus_active_verification_code') || '').toUpperCase();

      if (!val || val.length < 6) {
        if (errMsg) {
          errMsg.textContent = 'Please enter all 6 characters of your code.';
          errMsg.style.display = 'block';
        }
        return;
      }

      if (!expected || val !== expected) {
        if (errMsg) {
          errMsg.textContent = 'Invalid verification code. Please check your email or click Send Code.';
          errMsg.style.display = 'block';
        }
        return;
      }

      overlay.remove();
      completeAccountVerification(val);
    }

    submitBtn.addEventListener('click', verifyAttempt);
    inputField.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        verifyAttempt();
      }
    });
  }

  function completeAccountVerification(code) {
    localStorage.setItem('apparatus_user_verified', 'true');
    localStorage.removeItem('apparatus_active_verification_code');

    // Activate referral code if pending
    const pendingRef = localStorage.getItem('apparatus_user_referral_input');
    if (pendingRef) {
      localStorage.setItem('apparatus_user_referral_activated', 'true');
    }

    // Sync with admin users database if present
    try {
      let adminDb = JSON.parse(localStorage.getItem('apparatus_admin_users_db_v2') || 'null');
      if (adminDb && Array.isArray(adminDb) && adminDb.length > 0) {
        adminDb[0].verified = true;
        localStorage.setItem('apparatus_admin_users_db_v2', JSON.stringify(adminDb));
      }
    } catch (e) { }

    showToast('success', '🎉 Account Verified!', 'Your account is now fully verified and your referral code is active!');

    // Update Banner on Dashboard
    const banner = document.getElementById('apparatus-verification-banner');
    if (banner) {
      banner.style.background = 'radial-gradient(ellipse at top right, rgba(52, 211, 153, 0.15), transparent 60%), rgba(18, 12, 28, 0.6)';
      banner.style.borderColor = 'rgba(52, 211, 153, 0.45)';
      banner.innerHTML = `
        <div class="apparatus-verify-card-inner">
          <div class="apparatus-verify-left">
            <div class="apparatus-verify-badge-icon" style="background: rgba(52, 211, 153, 0.18); border-color: rgba(52, 211, 153, 0.45); color: #34d399;">
              <i class="ri-checkbox-circle-fill"></i>
            </div>
            <div class="apparatus-verify-info">
              <h3 class="apparatus-verify-title">Account Verified &amp; Referral Code Active</h3>
              <p class="apparatus-verify-desc">
                Your email identity is confirmed. Your referral privileges are unlocked and ready to share!
              </p>
            </div>
          </div>
          <div class="apparatus-verify-actions">
            <a href="/account" class="apparatus-btn apparatus-btn-glass">
              <i class="ri-user-smile-line"></i> <span>View Profile</span>
            </a>
          </div>
        </div>
      `;
    }

    // Update Profile badge if on /account
    const profBadge = document.getElementById('apparatus-prof-verified-badge');
    if (profBadge) {
      profBadge.className = 'apparatus-prof-verified-status verified';
      profBadge.innerHTML = '<i class="ri-checkbox-circle-fill" style="color: #34d399;"></i> <strong style="color: #34d399;">Verified Account</strong>';
    }
    const quickBtn = document.getElementById('apparatus-prof-quick-verify-btn');
    if (quickBtn) quickBtn.remove();
  }

  function mountAccountVerificationBanner() {
    if (isAuthPage() || isUnauthorizedAdminAttempt() || window.location.pathname.startsWith('/admin')) {
      const existing = document.getElementById('apparatus-verification-banner');
      if (existing) existing.remove();
      return;
    }

    // Check URL parameter: ?verify_code=...
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const verifyCodeFromUrl = urlParams.get('verify_code');
      if (verifyCodeFromUrl) {
        completeAccountVerification(verifyCodeFromUrl.trim());
        const cleanUrl = window.location.protocol + "//" + window.location.host + window.location.pathname;
        window.history.replaceState({ path: cleanUrl }, '', cleanUrl);
      }
    } catch (e) { }

    const isVerified = localStorage.getItem('apparatus_user_verified') === 'true';

    let banner = document.getElementById('apparatus-verification-banner');
    const slot = document.getElementById('apparatus-verification-banner-slot');

    if (isVerified) {
      if (banner) banner.remove();
      if (slot) {
        slot.style.setProperty('display', 'none', 'important');
        slot.style.setProperty('margin-bottom', '0', 'important');
      }
      return;
    }

    const currentPath = window.location.pathname || '';
    const isAccountPage = currentPath === '/account' || currentPath === '/account/';

    let targetParent = null;
    let insertBeforeEl = null;

    if (slot) {
      slot.style.setProperty('display', 'block', 'important');
      slot.style.setProperty('margin-bottom', '1.5rem', 'important');
      targetParent = slot;
      insertBeforeEl = null;
    } else if (isAccountPage) {
      const els = getAccountPageElements();
      if (els && els.gridContainer) {
        const profileSec = document.getElementById('apparatus-user-profile-section');
        insertBeforeEl = profileSec || els.gridContainer;
        if (insertBeforeEl && insertBeforeEl.parentNode) {
          targetParent = insertBeforeEl.parentNode;
        }
      }
    } else {
      const welcomeCard = document.getElementById('apparatus-area-1') || document.querySelector('.apparatus-card-welcome');
      if (welcomeCard && welcomeCard.parentNode) {
        targetParent = welcomeCard.parentNode;
        insertBeforeEl = welcomeCard.nextSibling;
      } else {
        const contentBlock = document.querySelector('div[class*="PageContentBlock"]') || document.querySelector('.apparatus-dashboard-container') || document.querySelector('#app');
        if (contentBlock) {
          targetParent = contentBlock;
          insertBeforeEl = contentBlock.firstChild;
        }
      }
    }

    if (!targetParent) return;

    const isNew = !banner;
    if (isNew) {
      banner = document.createElement('div');
      banner.id = 'apparatus-verification-banner';
      banner.className = 'apparatus-card apparatus-verification-card';
    }

    // Ensure banner is inserted at correct position
    if (banner.parentElement !== targetParent || (insertBeforeEl && banner.nextSibling !== insertBeforeEl && banner !== insertBeforeEl)) {
      if (insertBeforeEl && insertBeforeEl !== banner) {
        targetParent.insertBefore(banner, insertBeforeEl);
      } else {
        targetParent.appendChild(banner);
      }
    }

    banner.style.setProperty('width', '100%', 'important');
    banner.style.setProperty('max-width', '100%', 'important');
    banner.style.setProperty('box-sizing', 'border-box', 'important');
    banner.style.setProperty('margin-left', '0', 'important');
    banner.style.setProperty('margin-right', '0', 'important');
    banner.style.setProperty('margin-top', '0', 'important');
    banner.style.setProperty('margin-bottom', '1.5rem', 'important');

    if (isNew) {
      banner.innerHTML = `
        <div class="apparatus-verify-card-inner">
          <div class="apparatus-verify-left">
            <div class="apparatus-verify-badge-icon">
              <i class="ri-shield-star-line"></i>
            </div>
            <div class="apparatus-verify-info">
              <h3 class="apparatus-verify-title">Please Verify Your Account to Use it and Activate Referral Code</h3>
              <p class="apparatus-verify-desc">
                Complete email verification to confirm your identity, activate your server deployment privileges, and unlock your unique referral reward code.
              </p>
            </div>
          </div>
          <div class="apparatus-verify-actions">
            <button class="apparatus-btn apparatus-btn-glass" id="apparatus-verify-send-btn">
              <i class="ri-mail-send-line"></i> <span>Send Code</span>
            </button>
            <button class="apparatus-btn apparatus-btn-primary" id="apparatus-verify-enter-btn">
              <i class="ri-key-2-line"></i> <span>Enter Code</span>
            </button>
          </div>
        </div>
      `;

      const sendBtn = banner.querySelector('#apparatus-verify-send-btn');
      if (sendBtn) {
        sendBtn.addEventListener('click', function () {
          handleSendVerificationCode();
        });
      }

      const enterBtn = banner.querySelector('#apparatus-verify-enter-btn');
      if (enterBtn) {
        enterBtn.addEventListener('click', function () {
          openEnterCodeModal();
        });
      }
    }
  }

  function buildGlobalSidebarContent(isRootAdmin) {
    return `
      <!-- Home -->
      <div class="apparatus-nav-category">
        <div class="apparatus-category-title"><span>Home</span><i class="ri-arrow-down-s-line apparatus-cat-chevron"></i></div>
        <ul class="apparatus-nav-list">
          <li>
            <a href="/" class="apparatus-nav-link" data-tab="dashboard" data-path="/">
              <i class="ri-layout-grid-line apparatus-nav-icon"></i>
              <span>Dashboard</span>
            </a>
          </li>
          <li>
            <a href="/servers" class="apparatus-nav-link" data-tab="servers" data-path="/servers">
              <i class="ri-gamepad-line apparatus-nav-icon"></i>
              <span>Servers</span>
            </a>
          </li>
          <li>
            <a href="/vps" class="apparatus-nav-link apparatus-vps-link" data-tab="vps" data-path="/vps">
              <i class="ri-server-line apparatus-nav-icon"></i>
              <span>VPS</span>
            </a>
          </li>
        </ul>
      </div>

      <!-- Billing -->
      <div class="apparatus-nav-category">
        <div class="apparatus-category-title"><span>Billing</span><i class="ri-arrow-down-s-line apparatus-cat-chevron"></i></div>
        <ul class="apparatus-nav-list">
          <li>
            <a href="/resource" class="apparatus-nav-link apparatus-resource-link" data-tab="resource" data-path="/resource">
              <i class="ri-cpu-line apparatus-nav-icon"></i>
              <span>Resource</span>
            </a>
          </li>
          <li>
            <a href="/store" class="apparatus-nav-link apparatus-store-link" data-tab="store" data-path="/store">
              <i class="ri-shopping-cart-2-line apparatus-nav-icon"></i>
              <span>Store</span>
            </a>
          </li>
          <li>
            <a href="#earn" class="apparatus-nav-link apparatus-earn-link" data-path="/billing/earn">
              <i class="ri-copper-coin-line apparatus-nav-icon"></i>
              <span>Earn</span>
            </a>
          </li>
        </ul>
      </div>

      <!-- Account -->
      <div class="apparatus-nav-category">
        <div class="apparatus-category-title"><span>Account</span><i class="ri-arrow-down-s-line apparatus-cat-chevron"></i></div>
        <ul class="apparatus-nav-list">
          <li>
            <a href="/account" class="apparatus-nav-link" data-path="/account">
              <i class="ri-user-line apparatus-nav-icon"></i>
              <span>Overview</span>
            </a>
          </li>
          <li>
            <a href="/account/api" class="apparatus-nav-link" data-path="/account/api">
              <i class="ri-key-2-line apparatus-nav-icon"></i>
              <span>API Credentials</span>
            </a>
          </li>
          <li>
            <a href="/account/ssh" class="apparatus-nav-link" data-path="/account/ssh">
              <i class="ri-key-line apparatus-nav-icon"></i>
              <span>SSH Keys</span>
            </a>
          </li>
          <li>
            <a href="/account/activity" class="apparatus-nav-link" data-path="/account/activity">
              <i class="ri-line-chart-line apparatus-nav-icon"></i>
              <span>Activity</span>
            </a>
          </li>
        </ul>
      </div>

      <!-- Ticket -->
      <div class="apparatus-nav-category">
        <div class="apparatus-category-title"><span>Ticket</span><i class="ri-arrow-down-s-line apparatus-cat-chevron"></i></div>
        <ul class="apparatus-nav-list">
          <li>
            <a href="#ticket" class="apparatus-nav-link apparatus-ticket-link">
              <i class="ri-customer-service-2-line apparatus-nav-icon"></i>
              <span>Ticket</span>
            </a>
          </li>
        </ul>
      </div>

      <!-- Panel Settings -->
      <div class="apparatus-nav-category">
        <div class="apparatus-category-title"><span>Panel Settings</span><i class="ri-arrow-down-s-line apparatus-cat-chevron"></i></div>
        <ul class="apparatus-nav-list">
          <li>
            <a href="/panel-settings" class="apparatus-nav-link apparatus-panel-settings-link" data-tab="panel-settings" data-path="/panel-settings">
              <i class="ri-settings-3-line apparatus-nav-icon"></i>
              <span>Panel Settings</span>
            </a>
          </li>
          ${isRootAdmin ? `
          <li>
            <a href="#panel-editor" class="apparatus-nav-link apparatus-panel-editor-link" data-tab="panel-editor">
              <i class="ri-sparkling-2-line apparatus-nav-icon"></i>
              <span>Panel Editor</span>
            </a>
          </li>
          <li>
            <a href="/apparatus-settings" class="apparatus-nav-link apparatus-settings-link" data-tab="apparatus-settings" data-path="/apparatus-settings">
              <i class="ri-settings-4-line apparatus-nav-icon"></i>
              <span>Apparatus Settings</span>
            </a>
          </li>
          <li>
            <a href="#addon-settings" class="apparatus-nav-link apparatus-addon-settings-link" data-tab="addon-settings">
              <i class="ri-stack-line apparatus-nav-icon"></i>
              <span>Addon Settings</span>
            </a>
          </li>
          ` : ''}
        </ul>
      </div>

      <!-- Socials -->
      <div class="apparatus-nav-category">
        <div class="apparatus-category-title"><span>Socials</span><i class="ri-arrow-down-s-line apparatus-cat-chevron"></i></div>
        <ul class="apparatus-nav-list">
          <li>
            <a href="https://arixbyte.com" target="_blank" rel="noopener noreferrer" class="apparatus-nav-link">
              <i class="ri-global-line apparatus-nav-icon"></i>
              <span>Website</span>
              <i class="ri-external-link-line apparatus-external-icon"></i>
            </a>
          </li>
          <li>
            <a href="https://discord.arixbyte.com" target="_blank" rel="noopener noreferrer" class="apparatus-nav-link">
              <i class="ri-discord-line apparatus-nav-icon"></i>
              <span>Discord</span>
              <i class="ri-external-link-line apparatus-external-icon"></i>
            </a>
          </li>
          <li>
            <a href="https://instagram.arixbyte.com" target="_blank" rel="noopener noreferrer" class="apparatus-nav-link">
              <i class="ri-instagram-line apparatus-nav-icon"></i>
              <span>Instagram</span>
              <i class="ri-external-link-line apparatus-external-icon"></i>
            </a>
          </li>
          <li>
            <a href="https://wa.me/918218444633" target="_blank" rel="noopener noreferrer" class="apparatus-nav-link">
              <i class="ri-whatsapp-line apparatus-nav-icon"></i>
              <span>Whatsapp</span>
              <i class="ri-external-link-line apparatus-external-icon"></i>
            </a>
          </li>
        </ul>
      </div>

      <!-- Empty space after socials -->
      <div class="apparatus-downside-spacer"></div>

      <!-- Downside Options (Admin Panel & Sign Out) -->
      <div class="apparatus-nav-category apparatus-downside-options">
        <ul class="apparatus-nav-list">
          ${isRootAdmin ? `
          <li class="apparatus-admin-panel-item">
            <a href="/admin" class="apparatus-nav-link" data-path="/admin">
              <i class="ri-settings-4-line apparatus-nav-icon"></i>
              <span>Admin Panel</span>
              <span class="apparatus-tag-admin">Admin</span>
            </a>
          </li>
          ` : ''}
          <li>
            <a href="#logout" class="apparatus-nav-link apparatus-logout-link">
              <i class="ri-logout-box-r-line apparatus-nav-icon"></i>
              <span>Sign Out</span>
            </a>
          </li>
        </ul>
      </div>
    `;
  }

  function buildServerSidebarContent(serverId, isRootAdmin) {
    return `
      <!-- Home Category -->
      <div class="apparatus-nav-category">
        <div class="apparatus-category-title">Home</div>
        <ul class="apparatus-nav-list">
          <li>
            <a href="/" class="apparatus-nav-link apparatus-server-home-link apparatus-server-home-dashboard" data-path="/">
              <i class="ri-layout-grid-line apparatus-nav-icon"></i>
              <span>Dashboard</span>
            </a>
          </li>
          <li>
            <a href="/account" class="apparatus-nav-link apparatus-server-home-link apparatus-server-home-account" data-path="/account">
              <i class="ri-user-line apparatus-nav-icon"></i>
              <span>Account</span>
            </a>
          </li>
          <li>
            <a href="#ticket" class="apparatus-nav-link apparatus-server-home-link apparatus-server-home-ticket">
              <i class="ri-customer-service-2-line apparatus-nav-icon"></i>
              <span>Ticket</span>
            </a>
          </li>
        </ul>
      </div>

      <!-- Server Category -->
      <div class="apparatus-nav-category">
        <div class="apparatus-category-title">Server</div>
        <ul class="apparatus-nav-list">
          <li>
            <a href="/server/${serverId}" class="apparatus-nav-link apparatus-server-nav-link" data-server-route="console" data-path="/server/${serverId}">
              <i class="ri-terminal-box-line apparatus-nav-icon"></i>
              <span>Console</span>
            </a>
          </li>
          <li>
            <a href="/server/${serverId}/files" class="apparatus-nav-link apparatus-server-nav-link" data-server-route="files" data-path="/server/${serverId}/files">
              <i class="ri-folder-2-line apparatus-nav-icon"></i>
              <span>Files</span>
            </a>
          </li>
          <li>
            <a href="/server/${serverId}/databases" class="apparatus-nav-link apparatus-server-nav-link" data-server-route="databases" data-path="/server/${serverId}/databases">
              <i class="ri-database-2-line apparatus-nav-icon"></i>
              <span>Databases</span>
            </a>
          </li>
          <li>
            <a href="/server/${serverId}/schedules" class="apparatus-nav-link apparatus-server-nav-link" data-server-route="schedules" data-path="/server/${serverId}/schedules">
              <i class="ri-calendar-todo-line apparatus-nav-icon"></i>
              <span>Schedules</span>
            </a>
          </li>
          <li>
            <a href="/server/${serverId}/users" class="apparatus-nav-link apparatus-server-nav-link" data-server-route="users" data-path="/server/${serverId}/users">
              <i class="ri-group-line apparatus-nav-icon"></i>
              <span>Users</span>
            </a>
          </li>
          <li>
            <a href="/server/${serverId}/backups" class="apparatus-nav-link apparatus-server-nav-link" data-server-route="backups" data-path="/server/${serverId}/backups">
              <i class="ri-archive-line apparatus-nav-icon"></i>
              <span>Backups</span>
            </a>
          </li>
          <li>
            <a href="/server/${serverId}/network" class="apparatus-nav-link apparatus-server-nav-link" data-server-route="network" data-path="/server/${serverId}/network">
              <i class="ri-global-line apparatus-nav-icon"></i>
              <span>Network</span>
            </a>
          </li>
          <li>
            <a href="/server/${serverId}/startup" class="apparatus-nav-link apparatus-server-nav-link" data-server-route="startup" data-path="/server/${serverId}/startup">
              <i class="ri-play-circle-line apparatus-nav-icon"></i>
              <span>Startup</span>
            </a>
          </li>
          <li>
            <a href="/server/${serverId}/settings" class="apparatus-nav-link apparatus-server-nav-link" data-server-route="settings" data-path="/server/${serverId}/settings">
              <i class="ri-settings-4-line apparatus-nav-icon"></i>
              <span>Settings</span>
            </a>
          </li>
          <li>
            <a href="/server/${serverId}/activity" class="apparatus-nav-link apparatus-server-nav-link" data-server-route="activity" data-path="/server/${serverId}/activity">
              <i class="ri-radar-line apparatus-nav-icon"></i>
              <span>Activity</span>
            </a>
          </li>
        </ul>
      </div>

      <!-- Empty space spacer -->
      <div class="apparatus-downside-spacer"></div>

      <!-- Downside Options (Admin Panel & Sign Out) -->
      <div class="apparatus-nav-category apparatus-downside-options">
        <ul class="apparatus-nav-list">
          ${isRootAdmin ? `
          <li class="apparatus-admin-panel-item">
            <a href="/admin" class="apparatus-nav-link" data-path="/admin">
              <i class="ri-settings-4-line apparatus-nav-icon"></i>
              <span>Admin Panel</span>
              <span class="apparatus-tag-admin">Admin</span>
            </a>
          </li>
          ` : ''}
          <li>
            <a href="#logout" class="apparatus-nav-link apparatus-logout-link">
              <i class="ri-logout-box-r-line apparatus-nav-icon"></i>
              <span>Sign Out</span>
            </a>
          </li>
        </ul>
      </div>
    `;
  }

  function wireGlobalSidebarEvents(sidebar) {
    // Billing click handlers
    const resourceBtn = sidebar.querySelector('.apparatus-resource-link');
    if (resourceBtn) {
      resourceBtn.addEventListener('click', function (e) {
        e.preventDefault();
        if (window.location.pathname !== '/resource' || window.location.hash) {
          history.pushState(null, '', '/resource');
        }
        applyViewMode();
        smoothScrollToTop();
      });
    }

    const storeBtn = sidebar.querySelector('.apparatus-store-link');
    if (storeBtn) {
      storeBtn.addEventListener('click', function (e) {
        navigateToStore(e);
      });
    }

    const earnBtn = sidebar.querySelector('.apparatus-earn-link');
    if (earnBtn) {
      earnBtn.addEventListener('click', function (e) {
        e.preventDefault();
        if (window.location.pathname !== '/earn' || window.location.hash) {
          history.pushState(null, '', '/earn');
        }
        applyViewMode();
        smoothScrollToTop();
      });
    }

    // Ticket placeholder click handler
    const ticketBtn = sidebar.querySelector('.apparatus-ticket-link');
    if (ticketBtn) {
      ticketBtn.addEventListener('click', function (e) {
        e.preventDefault();
        showToast('success', 'Tickets', 'Ticket support system is coming soon!');
      });
    }

    // Dedicated Panel Settings navigation (for all users)
    const panelSettingsBtn = sidebar.querySelector('.apparatus-panel-settings-link');
    if (panelSettingsBtn) {
      panelSettingsBtn.addEventListener('click', function (e) {
        e.preventDefault();
        if (window.location.pathname !== '/panel-settings' || window.location.hash) {
          history.pushState(null, '', '/panel-settings');
        }
        applyViewMode();
        smoothScrollToTop();
      });
    }

    // Dedicated Apparatus Settings navigation (for root admins)
    const apparatusSettingsBtn = sidebar.querySelector('.apparatus-settings-link');
    if (apparatusSettingsBtn) {
      apparatusSettingsBtn.addEventListener('click', function (e) {
        e.preventDefault();
        if (window.location.pathname !== '/apparatus-settings' || window.location.hash) {
          history.pushState(null, '', '/apparatus-settings');
        }
        applyViewMode();
        smoothScrollToTop();
      });
    }

    // Admin-only placeholder settings links
    const adminPanelSettingsLinks = [
      { selector: '.apparatus-panel-editor-link', title: 'Panel Editor', msg: 'Opening Panel Editor customization module...' },
      { selector: '.apparatus-addon-settings-link', title: 'Addon Settings', msg: 'Opening Addon Settings configuration...' }
    ];

    adminPanelSettingsLinks.forEach(function (item) {
      const btn = sidebar.querySelector(item.selector);
      if (btn) {
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          showToast('info', item.title, item.msg);
        });
      }
    });

    // Logout handler
    const logoutBtn = sidebar.querySelector('.apparatus-logout-link');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', async function (e) {
        e.preventDefault();
        showToast('info', 'Signing Out', 'Logging out of your account...');
        try {
          const csrf = getCsrfToken();
          await fetch('/auth/logout', {
            method: 'POST',
            headers: {
              'X-CSRF-TOKEN': csrf,
              'Accept': 'application/json',
              'X-Requested-With': 'XMLHttpRequest'
            }
          });
        } catch (err) { }
        window.location.href = '/auth/login';
      });
    }



    // Tab switcher handlers for Dashboard vs Servers vs VPS
    sidebar.querySelectorAll('a[data-tab]').forEach(function (tabLink) {
      tabLink.addEventListener('click', function (e) {
        const tab = this.getAttribute('data-tab');
        if (!tab || (tab !== 'dashboard' && tab !== 'servers' && tab !== 'vps')) return;

        e.preventDefault();

        const rawP = window.location.pathname || '/';
        const onHome = rawP === '/' || rawP === '/servers' || rawP === '/vps' || rawP === '/dashboard' || rawP === '/resource' || rawP === '/store' || rawP === '/earn' || rawP === '/panel-settings' || rawP === '/apparatus-settings' || rawP === '/account' || rawP.startsWith('/account/');

        if (!onHome) {
          if (tab === 'servers') {
            window.location.href = '/servers';
          } else if (tab === 'vps') {
            window.location.href = '/vps';
          } else {
            window.location.href = '/';
          }
          return;
        }

        if (tab === 'servers') {
          if (window.location.pathname !== '/servers' || window.location.hash) {
            history.pushState(null, '', '/servers');
          }
        } else if (tab === 'vps') {
          if (window.location.pathname !== '/vps' || window.location.hash) {
            history.pushState(null, '', '/vps');
          }
        } else if (tab === 'dashboard') {
          if (window.location.pathname !== '/' || window.location.hash) {
            history.pushState(null, '', '/');
          }
        }
        applyViewMode();
        smoothScrollToTop();
      });
    });
  }

  function wireServerSidebarEvents(sidebar, serverId) {
    const dashLink = sidebar.querySelector('.apparatus-server-home-dashboard');
    if (dashLink) {
      dashLink.addEventListener('click', function (e) {
        e.preventDefault();
        window.location.href = '/';
      });
    }

    const accountLink = sidebar.querySelector('.apparatus-server-home-account');
    if (accountLink) {
      accountLink.addEventListener('click', function (e) {
        e.preventDefault();
        window.location.href = '/account';
      });
    }

    const ticketLink = sidebar.querySelector('.apparatus-server-home-ticket');
    if (ticketLink) {
      ticketLink.addEventListener('click', function (e) {
        e.preventDefault();
        showToast('success', 'Tickets', 'Ticket support system is coming soon!');
      });
    }

    sidebar.querySelectorAll('.apparatus-server-nav-link').forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        if (!href) return;

        let delegated = false;
        const nativeLinks = document.querySelectorAll(`a[href="${href}"], a[href="${href}/"]`);
        for (let i = 0; i < nativeLinks.length; i++) {
          const nl = nativeLinks[i];
          if (!nl.classList.contains('apparatus-server-nav-link') && !nl.closest('.apparatus-sidebar')) {
            if (typeof nl.click === 'function') {
              nl.click();
              delegated = true;
              break;
            }
          }
        }

        if (!delegated) {
          history.pushState(null, '', href);
          window.dispatchEvent(new PopStateEvent('popstate'));
        }

        updateActiveServerSidebarLinks(serverId);
        cleanPterodactylElements();
      });
    });

    const logoutBtn = sidebar.querySelector('.apparatus-logout-link');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', async function (e) {
        e.preventDefault();
        showToast('info', 'Signing Out', 'Logging out of your account...');
        try {
          const csrf = getCsrfToken();
          await fetch('/auth/logout', {
            method: 'POST',
            headers: {
              'X-CSRF-TOKEN': csrf,
              'Accept': 'application/json',
              'X-Requested-With': 'XMLHttpRequest'
            }
          });
        } catch (err) { }
        window.location.href = '/auth/login';
      });
    }
  }

  function updateActiveServerSidebarLinks(serverId) {
    const rawPath = window.location.pathname || '';
    const currentPath = (rawPath.length > 1 && rawPath.endsWith('/')) ? rawPath.slice(0, -1) : rawPath;
    const links = document.querySelectorAll('.apparatus-server-nav-link');

    let matchedSubroute = false;
    links.forEach(function (link) {
      const route = link.getAttribute('data-server-route');
      if (route && route !== 'console') {
        const targetPrefix = `/server/${serverId}/${route}`;
        if (currentPath === targetPrefix || currentPath.startsWith(targetPrefix + '/')) {
          link.classList.add('active');
          matchedSubroute = true;
        } else {
          link.classList.remove('active');
        }
      }
    });

    links.forEach(function (link) {
      const route = link.getAttribute('data-server-route');
      if (route === 'console') {
        if (!matchedSubroute && (currentPath === `/server/${serverId}` || currentPath === `/server/${serverId}/`)) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      }
    });
  }

  function updateSidebarMode() {
    const sidebar = document.getElementById('apparatus-sidebar');
    if (!sidebar) return;

    const currentPath = window.location.pathname || '/';
    const serverMatch = currentPath.match(/^\/server\/([a-zA-Z0-9]+)/);
    const user = window.PterodactylUser || {};
    const isRootAdmin = !!user.root_admin;

    if (serverMatch) {
      const serverId = serverMatch[1];
      const currentMode = sidebar.getAttribute('data-sidebar-mode');
      const currentServerId = sidebar.getAttribute('data-server-id');

      if (currentMode !== 'server' || currentServerId !== serverId) {
        const scrollEl = sidebar.querySelector('.apparatus-sidebar-scroll');
        if (scrollEl) {
          scrollEl.innerHTML = buildServerSidebarContent(serverId, isRootAdmin);
          sidebar.setAttribute('data-sidebar-mode', 'server');
          sidebar.setAttribute('data-server-id', serverId);
          wireServerSidebarEvents(sidebar, serverId);
        }
      }
      updateActiveServerSidebarLinks(serverId);
    } else {
      const currentMode = sidebar.getAttribute('data-sidebar-mode');
      if (currentMode !== 'global') {
        const scrollEl = sidebar.querySelector('.apparatus-sidebar-scroll');
        if (scrollEl) {
          scrollEl.innerHTML = buildGlobalSidebarContent(isRootAdmin);
          sidebar.setAttribute('data-sidebar-mode', 'global');
          sidebar.removeAttribute('data-server-id');
          wireGlobalSidebarEvents(sidebar);
        }
      }
      updateActiveSidebarLinks();
    }
  }

  function initSidebar() {
    if (isAuthPage() || isUnauthorizedAdminAttempt()) {
      const existing = document.getElementById('apparatus-sidebar');
      if (existing) existing.style.display = 'none';
      const toggle = document.getElementById('apparatus-mobile-toggle');
      if (toggle) toggle.style.display = 'none';
      const hero = document.getElementById('apparatus-dashboard-view');
      if (hero) hero.style.display = 'none';
      return;
    }

    const user = window.PterodactylUser || {};
    const isRootAdmin = !!user.root_admin;
    if (isRootAdmin) {
      document.body.classList.add('apparatus-is-admin');
    } else {
      document.body.classList.remove('apparatus-is-admin');
    }

    // Initialize 4-card transparent dashboard, account views, resource view, and settings views
    initDashboardView();
    initAccountView();
    initResourceView();
    initStoreView();
    initEarnView();
    initSettingsView();
    initApparatusSettingsView();

    let sidebar = document.getElementById('apparatus-sidebar');
    if (!sidebar) {
      sidebar = document.createElement('aside');
      sidebar.id = 'apparatus-sidebar';
      sidebar.className = 'apparatus-sidebar';
      sidebar.setAttribute('data-lenis-prevent', 'true');
      sidebar.setAttribute('data-lenis-prevent-wheel', 'true');

      sidebar.innerHTML = `
        <div class="apparatus-sidebar-header">
          <div class="apparatus-sidebar-brand" title="arixbyte.com">
            <img src="/themes/apparatus/arixbyte-logo.png" alt="arixbyte.com" class="apparatus-sidebar-brand-img" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline';">
            <span class="brand-text" style="display:none;">ARIXBYTE CLOUD</span>
          </div>
        </div>

        <div class="apparatus-sidebar-scroll" data-lenis-prevent="true" data-lenis-prevent-wheel="true"></div>

        <div class="apparatus-sidebar-footer">
          <a href="/account" class="apparatus-sidebar-user" data-path="/account">
            <div class="apparatus-sidebar-avatar">${((user.username || 'D').charAt(0) || 'D').toUpperCase()}</div>
            <div class="apparatus-sidebar-user-meta">
              <div class="apparatus-sidebar-user-name">${user.username || 'DemoUser'}</div>
              <div class="apparatus-sidebar-user-email">${user.email || 'demo@arixbyte.com'}</div>
            </div>
          </a>
        </div>
      `;

      document.body.appendChild(sidebar);

      sidebar.addEventListener('wheel', function (e) {
        e.stopPropagation();
      }, { passive: true });

      sidebar.addEventListener('click', function (e) {
        const acctLink = e.target.closest('a[data-path^="/account"]');
        if (acctLink) {
          const targetPath = acctLink.getAttribute('data-path');
          if (!targetPath) return;
          const hasReactAcct = !!document.querySelector('#app div[class*="AccountOverviewContainer"], #app div[class*="AccountApiContainer"], #app div[class*="AccountSSHContainer"], #app div[class*="ActivityLogContainer"]');
          if (hasReactAcct) return;
          e.preventDefault();
          e.stopPropagation();
          if (window.location.pathname !== targetPath || window.location.hash || window.location.search) {
            history.pushState(null, '', targetPath);
          } else {
            applyViewMode();
          }
          smoothScrollToTop();
        }
      });

      // Sidebar brand click to navigate to dashboard
      const brand = sidebar.querySelector('.apparatus-sidebar-brand');
      if (brand) {
        brand.style.cursor = 'pointer';
        brand.addEventListener('click', function (e) {
          e.preventDefault();
          const rawP = window.location.pathname || '/';
          if (rawP.startsWith('/server/')) {
            window.location.href = '/';
          } else {
            if (window.location.pathname !== '/' || window.location.hash) {
              history.pushState(null, '', '/');
            }
            applyViewMode();
            smoothScrollToTop();
          }
        });
      }

      // Mobile toggle button
      let toggle = document.getElementById('apparatus-mobile-toggle');
      if (!toggle) {
        toggle = document.createElement('button');
        toggle.id = 'apparatus-mobile-toggle';
        toggle.className = 'apparatus-mobile-toggle';
        toggle.setAttribute('aria-label', 'Toggle Navigation');
        toggle.innerHTML = '<i class="ri-menu-2-line"></i>';
        toggle.addEventListener('click', function () {
          sidebar.classList.toggle('open');
        });
        document.body.appendChild(toggle);
      }
    } else {
      sidebar.style.display = 'flex';
      const toggle = document.getElementById('apparatus-mobile-toggle');
      if (toggle) toggle.style.display = '';
    }

    try {
      applyViewMode();
    } catch (e) {
      console.warn('[Apparatus] applyViewMode error:', e);
    }
    try {
      updateSidebarMode();
    } catch (e) {
      console.warn('[Apparatus] updateSidebarMode error:', e);
    }
  }

  function initApparatus() {
    initSmoothScroll();
    applySeoMetadata();
    applyBrandingSettings();
    applyCustomCode();
    applySystemBanner();
    mountAccountVerificationBanner();
    syncUserPointsFromServer();
    // Clean up any legacy opacity setting (e.g. 82, 75, 30)
    if (localStorage.getItem('apparatus_card_opacity') === '82' || localStorage.getItem('apparatus_card_opacity') === '75' || localStorage.getItem('apparatus_card_opacity') === '30') {
      localStorage.removeItem('apparatus_card_opacity');
    }
    const storedOp = localStorage.getItem('apparatus_card_opacity') || '54';
    document.querySelectorAll('.apparatus-card, .apparatus-user-profile-card, .sc-mjlt6f-2, div[class*="ContentBox___StyledDiv"], div[class*="TitledGreyBox"]').forEach(function (c) {
      c.style.setProperty('background', 'rgba(18, 21, 21, ' + (parseInt(storedOp, 10) / 100).toFixed(2) + ')', 'important');
    });
    const isAuth = isAuthPage();
    const isHacking = isUnauthorizedAdminAttempt();

    if (isAuth || isHacking) {
      document.body.classList.add('apparatus-auth');
      if (isHacking) {
        document.body.classList.add('apparatus-hacking-mode');
      } else {
        document.body.classList.remove('apparatus-hacking-mode');
      }
    } else {
      document.body.classList.remove('apparatus-auth', 'apparatus-hacking-mode');
    }

    let wrapper = document.getElementById('apparatus-desert-wrapper');
    if (!wrapper) {
      wrapper = document.createElement('div');
      wrapper.id = 'apparatus-desert-wrapper';
      wrapper.className = 'desert-wrapper';

      wrapper.innerHTML = `
        <div class="parallax-container" id="apparatus-parallax">
          <img src="/themes/apparatus/desert/img-bg.svg" onerror="if(!this.dataset.retried){this.dataset.retried=1;this.src='/desert/img-bg.svg';}" alt="" class="parallax-layer layer-bg" />
          <img src="/themes/apparatus/desert/img-1.svg" onerror="if(!this.dataset.retried){this.dataset.retried=1;this.src='/desert/img-1.svg';}" alt="" class="parallax-layer layer-1" />
          <img src="/themes/apparatus/desert/img-2.svg" onerror="if(!this.dataset.retried){this.dataset.retried=1;this.src='/desert/img-2.svg';}" alt="" class="parallax-layer layer-2" />
          <img src="/themes/apparatus/desert/img-3.svg" onerror="if(!this.dataset.retried){this.dataset.retried=1;this.src='/desert/img-3.svg';}" alt="" class="parallax-layer layer-3" />
          
          <div class="parallax-layer layer-text">
            <h1 class="background-title" id="apparatus-bg-title">ARIXBYTE</h1>
            <p class="background-subtitle" id="apparatus-bg-subtitle">CLOUD &amp; INFRASTRUCTURES</p>
          </div>

          <img src="/themes/apparatus/desert/img-4.svg" onerror="if(!this.dataset.retried){this.dataset.retried=1;this.src='/desert/img-4.svg';}" alt="" class="parallax-layer layer-4" />
          <img src="/themes/apparatus/desert/img-5.svg" onerror="if(!this.dataset.retried){this.dataset.retried=1;this.src='/desert/img-5.svg';}" alt="" class="parallax-layer layer-5" />
          <img src="/themes/apparatus/desert/img-6.svg" onerror="if(!this.dataset.retried){this.dataset.retried=1;this.src='/desert/img-6.svg';}" alt="" class="parallax-layer layer-6" />
          <img src="/themes/apparatus/desert/img-7.svg" onerror="if(!this.dataset.retried){this.dataset.retried=1;this.src='/desert/img-7.svg';}" alt="" class="parallax-layer layer-7" />
        </div>

        <div id="apparatus-custom-bg" class="apparatus-custom-bg"></div>

        <div class="login-card" id="apparatus-card-slot"></div>
      `;

      document.body.prepend(wrapper);
    }
    setupParallax();
    applyGlobalStoredSettings();

    const bgTitle = document.getElementById('apparatus-bg-title');
    const bgSubtitle = document.getElementById('apparatus-bg-subtitle');
    const cardSlot = document.getElementById('apparatus-card-slot');

    if (isHacking) {
      if (bgTitle) bgTitle.textContent = 'HACKING ATTEMPT';
      if (bgSubtitle) bgSubtitle.textContent = 'You Cannot Access is Page';
      renderHackingMode();
      return;
    } else {
      applyBrandingSettings();
    }

    if (isAuth) {
      if (cardSlot) cardSlot.style.display = 'block';
      if (!isAuthTransitioning) {
        const path = window.location.pathname;
        if (path.startsWith('/auth/password/reset')) {
          renderResetMode();
        } else if (path.startsWith('/auth/password')) {
          renderForgotMode();
        } else if (path.startsWith('/auth/register') || path === '/register') {
          renderRegisterMode();
        } else {
          renderLoginMode();
        }
      }
    } else {
      if (cardSlot) cardSlot.style.display = 'none';
      if (typeof gsap !== 'undefined') {
        gsap.set(".desert-wrapper", { backgroundColor: "#090d0b" });
        gsap.set(".parallax-container", { scale: 1, opacity: 1 });
      }
    }

    initSidebar();
  }

  function renderHackingMode() {
    document.body.classList.add('apparatus-auth', 'apparatus-hacking-mode');

    const sidebar = document.getElementById('apparatus-sidebar');
    if (sidebar) sidebar.style.display = 'none';
    const toggle = document.getElementById('apparatus-mobile-toggle');
    if (toggle) toggle.style.display = 'none';
    const hero = document.getElementById('apparatus-dashboard-view');
    if (hero) hero.style.display = 'none';

    document.querySelectorAll('div[class*="AccountOverviewContainer"], div[class*="AccountApiContainer"], div[class*="AccountSSHContainer"], div[class*="ActivityLogContainer"], .sc-12to0iy-1, .sc-1c4s3nm-0, .sc-yksipt-0, p[class*="DashboardContainer"], .sc-1topkxf-3, div.bg-gray-700, [class*="PageContentBlock"], main, #app > div > div').forEach(function (el) {
      if (!el.classList.contains('desert-wrapper') && !el.closest('#apparatus-desert-wrapper')) {
        el.style.setProperty('display', 'none', 'important');
      }
    });

    const bgTitle = document.getElementById('apparatus-bg-title');
    if (bgTitle) bgTitle.textContent = 'HACKING ATTEMPT';

    const bgSubtitle = document.getElementById('apparatus-bg-subtitle');
    if (bgSubtitle) bgSubtitle.textContent = 'You Cannot Access is Page';

    const card = document.getElementById('apparatus-card-slot');
    if (!card) return;

    card.style.display = 'block';
    card.style.opacity = '1';
    card.style.visibility = 'visible';

    const user = window.PterodactylUser;
    const isLoggedIn = !!(user && (user.uuid || user.username || user.email));
    const btnHref = isLoggedIn ? '/' : '/auth/login';
    const btnText = isLoggedIn ? 'Return to Dashboard' : 'Go to Login Page';
    const btnIcon = isLoggedIn ? 'ri-arrow-left-line' : 'ri-login-box-line';

    card.innerHTML = `
      <div class="hacking-warning-icon">
        <i class="ri-alert-fill"></i>
      </div>
      <h2 class="login-title" style="color: #ef4444; font-size: 1.55rem; margin-bottom: 0.35rem; font-weight: 800; letter-spacing: 0.02em;">ACCESS DENIED</h2>
      <p class="login-subtitle" style="margin-bottom: 1.5rem; color: rgba(255, 255, 255, 0.78); font-size: 0.92rem; line-height: 1.5;">
        You do not have permission to access this page.
      </p>
      <a href="${btnHref}" class="login-button apparatus-hacking-back-btn" style="text-decoration: none; display: flex; align-items: center; justify-content: center; gap: 0.5rem; width: 100%; box-sizing: border-box;">
        <i class="${btnIcon}"></i> ${btnText}
      </a>
    `;

    const backBtn = card.querySelector('.apparatus-hacking-back-btn');
    if (backBtn) {
      backBtn.addEventListener('click', function (e) {
        if (isLoggedIn) {
          e.preventDefault();
          window.history.pushState({}, '', '/');
          document.body.classList.remove('apparatus-auth', 'apparatus-hacking-mode');
          if (bgTitle) bgTitle.textContent = 'ARIXBYTE';
          if (bgSubtitle) bgSubtitle.textContent = 'CLOUD & INFRASTRUCTURES';
          initApparatus();
          applyViewMode();
        }
      });
    }

    if (typeof gsap !== 'undefined') {
      gsap.set(".desert-wrapper", { backgroundColor: "#F7ABAE", display: "block" });
      gsap.set(".parallax-container", { scale: 1, opacity: 1, visibility: "visible" });
    }
    setupParallax();
  }

  // Icons
  const userSvg = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>';
  const lockSvg = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>';
  const mailSvg = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>';

  let isAuthTransitioning = false;

  function wirePasswordEyeToggles(container) {
    if (!container) return;
    container.querySelectorAll('.dz-eye-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const targetId = btn.getAttribute('data-target');
        const inp = targetId ? document.getElementById(targetId) : null;
        if (!inp) return;
        const isPass = inp.type === 'password';
        inp.type = isPass ? 'text' : 'password';
        btn.innerHTML = isPass ? '<i class="ri-eye-off-line"></i>' : '<i class="ri-eye-line"></i>';
      });
    });
  }

  function renderSocialAuthButtons() {
    return `
      <div class="dz-oauth-stack">
        <button type="button" class="dz-btn-oauth dz-btn-discord" data-oauth-provider="discord">
          <svg width="18" height="14" viewBox="0 0 127.14 96.36" fill="#5865F2" aria-hidden="true"><path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z"/></svg>
          <span>Continue with Discord</span>
        </button>
        <button type="button" class="dz-btn-oauth dz-btn-google" data-oauth-provider="google">
          <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/></svg>
          <span>Continue with Google</span>
        </button>
      </div>
    `;
  }

  function wireSocialAuthButtons(container) {
    if (!container) return;
    container.querySelectorAll('[data-oauth-provider]').forEach(function (btn) {
      btn.addEventListener('click', async function () {
        const provider = btn.getAttribute('data-oauth-provider');
        const label = provider === 'discord' ? 'Discord' : 'Google';
        const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
        if (isLocal) {
          showToast('info', label + ' Sign-In', 'Continue with ' + label + ' requires live OAuth configuration on your panel.', true);
          return;
        }
        try {
          const route = '/auth/' + provider;
          const resp = await fetch(route, { method: 'GET', redirect: 'manual', credentials: 'same-origin' });
          if (resp.type === 'opaqueredirect' || (resp.status >= 300 && resp.status < 400)) {
            window.location.href = route;
            return;
          }
        } catch (e) { }
        showToast('info', label + ' Sign-In', 'Continue with ' + label + ' is not configured on this panel yet.', true);
      });
    });
  }

  function mountAuthShowcase(headingText, subText) {
    const wrapper = document.getElementById('apparatus-desert-wrapper');
    const cardSlot = document.getElementById('apparatus-card-slot');
    if (!wrapper || !cardSlot) return;

    if (!document.getElementById('dz-auth-grid-bg')) {
      const gridBg = document.createElement('div');
      gridBg.id = 'dz-auth-grid-bg';
      gridBg.className = 'dz-auth-grid-bg';
      gridBg.setAttribute('aria-hidden', 'true');
      wrapper.appendChild(gridBg);
    }
    if (!document.getElementById('dz-auth-glow')) {
      const glow = document.createElement('div');
      glow.id = 'dz-auth-glow';
      glow.className = 'dz-auth-glow';
      glow.setAttribute('aria-hidden', 'true');
      wrapper.appendChild(glow);
    }
    if (!document.getElementById('dz-lang-pill')) {
      const pill = document.createElement('a');
      pill.id = 'dz-lang-pill';
      pill.className = 'dz-lang-pill dz-discord-pill';
      pill.href = 'https://discord.arixbyte.com/';
      pill.target = '_blank';
      pill.rel = 'noopener noreferrer';
      pill.title = 'Join ArixByte Discord';
      pill.innerHTML = `
        <svg width="17" height="13" viewBox="0 0 127.14 96.36" fill="#5865F2" aria-hidden="true" style="flex-shrink:0;"><path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z"/></svg>
        <span>Discord</span>
      `;
      wrapper.appendChild(pill);
    }

    let showcase = document.getElementById('dz-auth-showcase');
    if (!showcase) {
      const col1 = ['dayz.jpg', 'satisfactory.jpg', 'garrys-mod.jpg', 'ark.jpg', 'sons-of-the-forest.jpg', 'enshrouded.jpg'];
      const col2 = ['hytale.jpg', 'project-zomboid.jpg', 'rust.jpg', 'minecraft.jpg', 'palworld.jpg', 'valheim.jpg'];
      const col3 = ['project-zomboid.jpg', 'minecraft.jpg', 'palworld.jpg', 'hytale.jpg', 'rust.jpg', 'enshrouded.jpg'];
      const makeCol = function (imgs) {
        const tiles = imgs.concat(imgs).map(function (img) {
          return '<div class="dz-auth-game-tile"><img src="/themes/apparatus/auth-games/' + img + '" alt=""></div>';
        }).join('');
        return '<div class="dz-auth-collage-col"><div class="dz-auth-collage-track">' + tiles + '</div></div>';
      };
      showcase = document.createElement('div');
      showcase.id = 'dz-auth-showcase';
      showcase.className = 'dz-auth-showcase';
      showcase.innerHTML = `
        <div class="dz-auth-collage" aria-hidden="true">
          ${makeCol(col1)}
          ${makeCol(col2)}
          ${makeCol(col3)}
        </div>
        <div class="dz-auth-showcase-fade"></div>
        <div class="dz-auth-copy">
          <h2 id="dz-auth-showcase-h2"></h2>
          <p id="dz-auth-showcase-p"></p>
        </div>
      `;
      wrapper.insertBefore(showcase, cardSlot);
    }
    const h2 = document.getElementById('dz-auth-showcase-h2');
    const pEl = document.getElementById('dz-auth-showcase-p');
    if (h2) h2.textContent = headingText || 'Your servers. One panel.';
    if (pEl) pEl.textContent = subText || 'Console, files, backups and player management - wrapped in an interface built for speed.';
  }

  function transitionAuthCard(renderFn) {
    const card = document.getElementById('apparatus-card-slot');
    if (!card) {
      renderFn();
      return;
    }

    playClickSound(true);
    isAuthTransitioning = true;

    const isSplitAuth = document.body.classList.contains('apparatus-auth') && !document.body.classList.contains('apparatus-hacking-mode');
    if (typeof gsap !== 'undefined') {
      const animOutTarget = isSplitAuth ? (card.querySelector('.dz-auth-form-wrap') || card) : card;
      gsap.killTweensOf(card);
      gsap.killTweensOf(animOutTarget);
      gsap.to(animOutTarget, {
        opacity: 0,
        y: -10,
        duration: 0.18,
        ease: 'power2.in',
        onComplete: function () {
          gsap.set(card, { clearProps: 'transform,filter,rotationY,scale,opacity' });
          renderFn();
          isAuthTransitioning = false;
          const animInTarget = isSplitAuth ? (card.querySelector('.dz-auth-form-wrap') || card) : card;
          gsap.fromTo(animInTarget,
            { opacity: 0, y: 10 },
            {
              opacity: 1,
              y: 0,
              duration: 0.28,
              ease: 'power3.out',
              clearProps: 'transform,filter,rotationY,scale,opacity'
            }
          );
        }
      });
    } else {
      card.classList.add('apparatus-card-animating-out');
      setTimeout(function () {
        renderFn();
        isAuthTransitioning = false;
        card.classList.remove('apparatus-card-animating-out');
        card.classList.add('apparatus-card-animating-in');
        setTimeout(function () {
          card.classList.remove('apparatus-card-animating-in');
        }, 400);
      }, 220);
    }
  }

  // VIEW 1: LOGIN MODE
  function renderLoginMode() {
    const card = document.getElementById('apparatus-card-slot');
    if (!card) return;
    mountAuthShowcase('Your servers. One panel.', 'Console, files, backups and player management - wrapped in an interface built for speed.');

    card.style.display = 'flex';
    card.style.opacity = '1';
    card.style.visibility = 'visible';

    const isLocalHost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

    card.innerHTML = `
      <div class="dz-auth-form-wrap">
        <div class="dz-brand-mark">arixbyte.com</div>
        <h1 class="dz-heading">Sign in</h1>
        <p class="dz-subheading">Access your servers, consoles and files.</p>

        <form class="dz-form" id="apparatus-login-form" autocomplete="on">
          <div id="apparatus-login-error" class="login-error" style="display: none;"></div>

          <div class="dz-field-group">
            <label class="dz-field-label" for="apparatus-user-field">Username or email</label>
            <div class="dz-input-wrap">
              <span class="dz-input-icon"><i class="ri-at-line"></i></span>
              <input type="text" id="apparatus-user-field" required class="dz-input" autocomplete="username" />
            </div>
          </div>

          <div class="dz-field-group">
            <label class="dz-field-label" for="apparatus-pass-field">Password</label>
            <div class="dz-input-wrap">
              <span class="dz-input-icon"><i class="ri-key-2-line"></i></span>
              <input type="password" id="apparatus-pass-field" required class="dz-input has-eye" autocomplete="current-password" />
              <button type="button" class="dz-eye-btn" data-target="apparatus-pass-field" aria-label="Show password"><i class="ri-eye-line"></i></button>
            </div>
          </div>

          <label class="dz-check-row" for="apparatus-keep-signed-in">
            <input type="checkbox" id="apparatus-keep-signed-in" />
            <span>Keep me signed in</span>
          </label>

          <button type="submit" id="apparatus-submit-btn" class="dz-btn-primary">
            Sign in
          </button>
          ${renderSocialAuthButtons()}
        </form>

        <div class="dz-auth-links">
          <a href="/auth/password" id="apparatus-to-forgot">Forgot your password?</a>
          <div>New here? <a href="/auth/register" id="apparatus-to-register">Create account</a></div>
          ${isLocalHost ? '<button type="button" id="apparatus-demo-login-btn" class="dz-demo-link">Previewing locally? <strong>Sign in as Demo User</strong></button>' : ''}
        </div>
      </div>
    `;

    wirePasswordEyeToggles(card);
    wireSocialAuthButtons(card);

    const demoLoginBtn = document.getElementById('apparatus-demo-login-btn');
    if (demoLoginBtn) {
      demoLoginBtn.addEventListener('click', function () {
        localStorage.removeItem('apparatus_needs_verification');
        localStorage.setItem('apparatus_user_verified', 'true');
        const uField = document.getElementById('apparatus-user-field');
        const pField = document.getElementById('apparatus-pass-field');
        const lForm = document.getElementById('apparatus-login-form');
        if (uField) uField.value = 'demo@arixbyte.com';
        if (pField) pField.value = 'Demo@1234';
        if (lForm) lForm.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
      });
    }

    const registerLink = document.getElementById('apparatus-to-register');
    if (registerLink) {
      registerLink.addEventListener('click', function (e) {
        e.preventDefault();
        history.pushState(null, '', '/auth/register');
        transitionAuthCard(renderRegisterMode);
      });
    }

    const forgotLink = document.getElementById('apparatus-to-forgot');
    if (forgotLink) {
      forgotLink.addEventListener('click', function (e) {
        e.preventDefault();
        history.pushState(null, '', '/auth/password');
        transitionAuthCard(renderForgotMode);
      });
    }

    const form = document.getElementById('apparatus-login-form');
    if (form) {
      form.addEventListener('submit', async function (e) {
        e.preventDefault();

        const userVal = document.getElementById('apparatus-user-field').value.trim();
        const passVal = document.getElementById('apparatus-pass-field').value;
        const errorBox = document.getElementById('apparatus-login-error');
        const submitBtn = document.getElementById('apparatus-submit-btn');

        if (!userVal || !passVal) {
          showToast('error', 'Missing Information', 'Please enter your username and password.');
          return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = 'Signing in...';
        if (errorBox) {
          errorBox.style.display = 'none';
          errorBox.textContent = '';
        }

        const pteroForm = document.querySelector('#app form');
        const pteroUser = pteroForm ? (pteroForm.querySelector('input[name="username"]') || pteroForm.querySelector('input[type="text"]')) : null;
        const pteroPass = pteroForm ? (pteroForm.querySelector('input[name="password"]') || pteroForm.querySelector('input[type="password"]')) : null;
        const pteroSubmit = pteroForm ? pteroForm.querySelector('button[type="submit"]') : null;

        if (pteroUser && pteroPass && pteroSubmit) {
          setReactValue(pteroUser, userVal);
          setReactValue(pteroPass, passVal);
          pteroSubmit.click();
        }

        try {
          const token = getCsrfToken();
          const resp = await fetch('/auth/login', {
            method: 'POST',
            credentials: 'same-origin',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'X-CSRF-TOKEN': token,
              'X-Requested-With': 'XMLHttpRequest'
            },
            body: JSON.stringify({ user: userVal, password: passVal })
          });

          const data = await resp.json();

          if (resp.ok) {
            showToast('success', 'Login Successful!', 'Welcome back! Redirecting to panel...');
            setTimeout(function () {
              if (data.data && data.data.complete) {
                window.location.href = data.data.intended || '/';
              } else if (data.data && data.data.confirmation_token) {
                window.location.href = '/auth/login/checkpoint';
              } else {
                window.location.href = '/';
              }
            }, 600);
          } else {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Sign in';

            let errorDetail = 'Invalid username or password.';
            if (data.errors && data.errors[0] && data.errors[0].detail) {
              errorDetail = data.errors[0].detail;
            } else if (data.message) {
              errorDetail = data.message;
            }

            if (resp.status === 429) {
              errorDetail = 'Too many login attempts. Please wait a few moments.';
            } else if (resp.status === 500) {
              errorDetail = 'Panel error: reCAPTCHA quota exceeded or server error.';
            }

            showToast('error', 'Login Failed', errorDetail);
            if (errorBox) {
              errorBox.textContent = errorDetail;
              errorBox.style.display = 'block';
            }
          }
        } catch (err) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Sign in';
          const netMsg = 'Network error communicating with panel.';
          showToast('error', 'Error', netMsg);
          if (errorBox) {
            errorBox.textContent = netMsg;
            errorBox.style.display = 'block';
          }
        }
      });
    }
  }

  // VIEW 2: FORGOT PASSWORD MODE
  function renderForgotMode() {
    const card = document.getElementById('apparatus-card-slot');
    if (!card) return;
    mountAuthShowcase('Lost the password?', 'A link expires in an hour and can only be used once.');

    card.style.display = 'flex';
    card.style.opacity = '1';
    card.style.visibility = 'visible';

    card.innerHTML = `
      <div class="dz-auth-form-wrap">
        <div class="dz-brand-mark">arixbyte.com</div>
        <h1 class="dz-heading">Reset password</h1>
        <p class="dz-subheading">Tell us which account. If there is a matching address on file, a reset link will be on its way shortly.</p>

        <form class="dz-form" id="apparatus-forgot-form" autocomplete="on">
          <div id="apparatus-forgot-msg" style="display: none;"></div>

          <div class="dz-field-group">
            <label class="dz-field-label" for="apparatus-email-field">Email address</label>
            <div class="dz-input-wrap">
              <span class="dz-input-icon"><i class="ri-mail-line"></i></span>
              <input type="text" id="apparatus-email-field" required class="dz-input" autocomplete="username" />
            </div>
          </div>

          <button type="submit" id="apparatus-send-email-btn" class="dz-btn-primary">
            Send reset link
          </button>
        </form>

        <div class="dz-auth-links">
          <a href="/auth/login" id="apparatus-to-login" class="dz-back-link"><i class="ri-arrow-left-line"></i> Back to sign in</a>
        </div>
      </div>
    `;

    const loginLink = document.getElementById('apparatus-to-login');
    if (loginLink) {
      loginLink.addEventListener('click', function (e) {
        e.preventDefault();
        history.pushState(null, '', '/auth/login');
        transitionAuthCard(renderLoginMode);
      });
    }

    const form = document.getElementById('apparatus-forgot-form');
    if (form) {
      form.addEventListener('submit', async function (e) {
        e.preventDefault();

        const emailVal = document.getElementById('apparatus-email-field').value.trim();
        const msgBox = document.getElementById('apparatus-forgot-msg');
        const sendBtn = document.getElementById('apparatus-send-email-btn');

        if (!emailVal) {
          showToast('error', 'Missing Information', 'Please enter your account username or email.');
          return;
        }

        sendBtn.disabled = true;
        sendBtn.textContent = 'Sending reset link...';
        if (msgBox) {
          msgBox.style.display = 'none';
          msgBox.className = '';
          msgBox.textContent = '';
        }

        try {
          const token = getCsrfToken();
          const resp = await fetch('/auth/password', {
            method: 'POST',
            credentials: 'same-origin',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'X-CSRF-TOKEN': token,
              'X-Requested-With': 'XMLHttpRequest'
            },
            body: JSON.stringify({ email: emailVal })
          });
          const data = await resp.json();
          sendBtn.disabled = false;
          sendBtn.textContent = 'Send reset link';
          if (resp.ok) {
            const successText = data.status || 'We have emailed your password reset link!';
            showToast('success', 'Email Sent!', successText);
            if (msgBox) {
              msgBox.className = 'login-success';
              msgBox.textContent = successText;
              msgBox.style.display = 'block';
            }
          } else {
            const errorDetail = (data.errors && data.errors[0] && data.errors[0].detail) || data.status || 'We cannot find an account with that email or username.';
            showToast('error', 'Account Not Found', errorDetail);
            if (msgBox) {
              msgBox.className = 'login-error';
              msgBox.textContent = errorDetail;
              msgBox.style.display = 'block';
            }
          }
        } catch (err) {
          sendBtn.disabled = false;
          sendBtn.textContent = 'Send reset link';
          const netMsg = 'Network error communicating with panel.';
          showToast('error', 'Error', netMsg);
          if (msgBox) {
            msgBox.className = 'login-error';
            msgBox.textContent = netMsg;
            msgBox.style.display = 'block';
          }
        }
      });
    }
  }

  // VIEW: REGISTER MODE
  function renderRegisterMode() {
    const card = document.getElementById('apparatus-card-slot');
    if (!card) return;
    mountAuthShowcase('Start here.', 'One account, every server you are given. Console, files and backups from the first minute.');

    card.style.display = 'flex';
    card.style.opacity = '1';
    card.style.visibility = 'visible';

    card.innerHTML = `
      <div class="dz-auth-form-wrap dz-auth-form-wrap-register">
        <div class="dz-brand-mark">arixbyte.com</div>
        <h1 class="dz-heading">Create an account</h1>
        <p class="dz-subheading">It takes a moment. You will be signed in as soon as it is done.</p>

        <form class="dz-form" id="apparatus-register-form" autocomplete="on">
          <div id="apparatus-register-msg" style="display: none;"></div>

          <div class="dz-row-2">
            <div class="dz-field-group">
              <label class="dz-field-label" for="apparatus-reg-first">First name</label>
              <div class="dz-input-wrap">
                <span class="dz-input-icon"><i class="ri-user-line"></i></span>
                <input type="text" id="apparatus-reg-first" class="dz-input" autocomplete="given-name" />
              </div>
            </div>
            <div class="dz-field-group">
              <label class="dz-field-label" for="apparatus-reg-last">Last name</label>
              <div class="dz-input-wrap">
                <input type="text" id="apparatus-reg-last" class="dz-input dz-input-noicon" autocomplete="family-name" />
              </div>
            </div>
          </div>

          <div class="dz-field-group">
            <label class="dz-field-label" for="apparatus-reg-username">Username</label>
            <div class="dz-input-wrap">
              <span class="dz-input-icon"><i class="ri-at-line"></i></span>
              <input type="text" id="apparatus-reg-username" required class="dz-input" autocomplete="username" />
            </div>
            <span class="dz-field-hint">Letters, numbers, dashes, underscores and periods.</span>
          </div>

          <div class="dz-field-group">
            <label class="dz-field-label" for="apparatus-reg-email">Email</label>
            <div class="dz-input-wrap">
              <span class="dz-input-icon"><i class="ri-mail-line"></i></span>
              <input type="email" id="apparatus-reg-email" required class="dz-input" autocomplete="email" />
            </div>
          </div>

          <div class="dz-field-group">
            <label class="dz-field-label" for="apparatus-reg-password">Password</label>
            <div class="dz-input-wrap">
              <span class="dz-input-icon"><i class="ri-key-2-line"></i></span>
              <input type="password" id="apparatus-reg-password" required class="dz-input has-eye" autocomplete="new-password" />
              <button type="button" class="dz-eye-btn" data-target="apparatus-reg-password" aria-label="Show password"><i class="ri-eye-line"></i></button>
            </div>
            <span class="dz-field-hint">At least 8 characters.</span>
          </div>

          <div class="dz-field-group">
            <label class="dz-field-label" for="apparatus-reg-confirm">Confirm password</label>
            <div class="dz-input-wrap">
              <span class="dz-input-icon"><i class="ri-shield-check-line"></i></span>
              <input type="password" id="apparatus-reg-confirm" required class="dz-input has-eye" autocomplete="new-password" />
              <button type="button" class="dz-eye-btn" data-target="apparatus-reg-confirm" aria-label="Show password"><i class="ri-eye-line"></i></button>
            </div>
          </div>

          <button type="button" class="dz-ref-toggle" id="apparatus-toggle-ref">
            <i class="ri-gift-2-line"></i> Have a referral code?
          </button>
          <div class="dz-field-group" id="apparatus-ref-group" style="display: none;">
            <label class="dz-field-label" for="apparatus-reg-referral">Referral code (optional)</label>
            <div class="dz-input-wrap">
              <span class="dz-input-icon"><i class="ri-gift-2-line"></i></span>
              <input type="text" id="apparatus-reg-referral" class="dz-input" autocomplete="off" style="text-transform: uppercase;" />
            </div>
          </div>

          <button type="submit" id="apparatus-reg-btn" class="dz-btn-primary">
            Create account
          </button>
          ${renderSocialAuthButtons()}
        </form>

        <div class="dz-auth-links">
          <div>Already have an account? <a href="/auth/login" id="apparatus-to-login-from-reg">Sign in</a></div>
        </div>
      </div>
    `;

    wirePasswordEyeToggles(card);
    wireSocialAuthButtons(card);

    const toggleRefBtn = document.getElementById('apparatus-toggle-ref');
    const refGroup = document.getElementById('apparatus-ref-group');
    if (toggleRefBtn && refGroup) {
      const urlRef = new URLSearchParams(window.location.search).get('ref');
      if (urlRef) {
        refGroup.style.display = 'flex';
        toggleRefBtn.style.display = 'none';
        const refInp = document.getElementById('apparatus-reg-referral');
        if (refInp) refInp.value = urlRef.toUpperCase();
      }
      toggleRefBtn.addEventListener('click', function () {
        refGroup.style.display = 'flex';
        toggleRefBtn.style.display = 'none';
      });
    }

    const toLoginLink = document.getElementById('apparatus-to-login-from-reg');
    if (toLoginLink) {
      toLoginLink.addEventListener('click', function (e) {
        e.preventDefault();
        history.pushState(null, '', '/auth/login');
        transitionAuthCard(renderLoginMode);
      });
    }

    const form = document.getElementById('apparatus-register-form');
    if (form) {
      form.addEventListener('submit', async function (e) {
        e.preventDefault();

        const userVal = document.getElementById('apparatus-reg-username').value.trim();
        const emailVal = document.getElementById('apparatus-reg-email').value.trim();
        const passVal = document.getElementById('apparatus-reg-password').value;
        const confirmVal = document.getElementById('apparatus-reg-confirm').value;
        const refVal = (document.getElementById('apparatus-reg-referral')?.value || '').trim().toUpperCase();
        const msgBox = document.getElementById('apparatus-register-msg');
        const regBtn = document.getElementById('apparatus-reg-btn');

        if (!userVal || !emailVal || !passVal || !confirmVal) {
          showToast('error', 'Missing Information', 'Please fill in all registration fields.');
          return;
        }
        if (passVal !== confirmVal) {
          showToast('error', 'Password Mismatch', 'The passwords you entered do not match.');
          if (msgBox) {
            msgBox.className = 'login-error';
            msgBox.textContent = 'Passwords do not match.';
            msgBox.style.display = 'block';
          }
          return;
        }
        if (passVal.length < 8) {
          showToast('error', 'Password Too Short', 'Password must be at least 8 characters.');
          if (msgBox) {
            msgBox.className = 'login-error';
            msgBox.textContent = 'Password must be at least 8 characters.';
            msgBox.style.display = 'block';
          }
          return;
        }

        regBtn.disabled = true;
        regBtn.textContent = 'Creating account...';

        try {
          const token = getCsrfToken();
          const reqHeaders = { 'Content-Type': 'application/json', Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' };
          if (token) {
            reqHeaders['X-CSRF-TOKEN'] = token;
            reqHeaders['X-XSRF-TOKEN'] = token;
          }
          const payload = JSON.stringify({ _token: token || undefined, username: userVal, email: emailVal, password: passVal, password_confirmation: confirmVal, referral_code: refVal || undefined });
          let resp = await fetch('/auth/register', { method: 'POST', credentials: 'same-origin', headers: reqHeaders, body: payload });
          if (!resp.ok && (resp.status === 404 || resp.status === 405)) {
            resp = await fetch('/register', { method: 'POST', credentials: 'same-origin', headers: reqHeaders, body: payload });
          }
          const data = await resp.json().catch(function () { return {}; });
          if (resp.ok || data.success) {
            localStorage.setItem('apparatus_registered_username', userVal);
            localStorage.setItem('apparatus_registered_email', emailVal);
            localStorage.setItem('apparatus_user_verified', 'true');
            showToast('success', 'Registration Successful!', 'Welcome! Redirecting to panel dashboard...');
            setTimeout(function () { window.location.href = (data.data && data.data.intended) || '/'; }, 700);
            return;
          }
          regBtn.disabled = false;
          regBtn.textContent = 'Create account';
          const errDetail = (data.errors && data.errors[0] && data.errors[0].detail) || data.message || 'Registration could not be completed.';
          showToast('error', 'Registration Failed', errDetail);
        } catch (err) {
          regBtn.disabled = false;
          regBtn.textContent = 'Create account';
          showToast('error', 'Error', 'Network error communicating with panel.');
        }
      });
    }
  }

  // ----------------------------------------------------------------------------
  // VIEW 3: SET NEW PASSWORD MODE (/auth/password/reset/{token})
  // ----------------------------------------------------------------------------
  function renderResetMode() {
    const card = document.getElementById('apparatus-card-slot');
    if (!card) return;

    card.style.display = 'block';
    card.style.opacity = '1';
    card.style.visibility = 'visible';

    card.innerHTML = `
      <h2 class="login-title">ArixByte Login</h2>
      <p class="login-subtitle">Set New Password</p>
      
      <form class="login-form" id="apparatus-reset-form" autocomplete="on">
        <div id="apparatus-reset-msg" style="display: none;"></div>

        <div class="input-group">
          <span class="input-icon"><i class="ri-mail-line"></i></span>
          <input 
            type="email" 
            id="apparatus-reset-email"
            required 
            placeholder="Account Email Address" 
            class="login-input" 
            autocomplete="email"
          />
        </div>

        <div class="input-group">
          <span class="input-icon"><i class="ri-lock-line"></i></span>
          <input 
            type="password" 
            id="apparatus-new-password"
            required 
            placeholder="New Password" 
            class="login-input" 
            autocomplete="new-password"
          />
        </div>

        <div class="input-group">
          <span class="input-icon"><i class="ri-lock-line"></i></span>
          <input 
            type="password" 
            id="apparatus-confirm-password"
            required 
            placeholder="Confirm New Password" 
            class="login-input" 
            autocomplete="new-password"
          />
        </div>

        <button type="submit" id="apparatus-reset-submit-btn" class="login-button">
          Reset Password
        </button>
      </form>

      <div class="apparatus-footer-links">
        <p>Return to <a href="/auth/login" id="apparatus-to-login-from-reset">Sign In</a></p>
      </div>
    `;

    // Fallback SVG icons
    const icons = card.querySelectorAll('.input-icon');
    if (icons[0]) icons[0].innerHTML = mailSvg;
    if (icons[1]) icons[1].innerHTML = lockSvg;
    if (icons[2]) icons[2].innerHTML = lockSvg;

    const loginLink = document.getElementById('apparatus-to-login-from-reset');
    if (loginLink) {
      loginLink.addEventListener('click', function (e) {
        e.preventDefault();
        history.pushState(null, '', '/auth/login');
        transitionAuthCard(renderLoginMode);
      });
    }

    const form = document.getElementById('apparatus-reset-form');
    if (form) {
      form.addEventListener('submit', async function (e) {
        e.preventDefault();

        const email = document.getElementById('apparatus-reset-email').value.trim();
        const password = document.getElementById('apparatus-new-password').value;
        const confirmPassword = document.getElementById('apparatus-confirm-password').value;
        const msgBox = document.getElementById('apparatus-reset-msg');
        const submitBtn = document.getElementById('apparatus-reset-submit-btn');

        if (password !== confirmPassword) {
          showToast('error', 'Passwords Do Not Match', 'Please make sure both passwords match.');
          return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = 'Updating Password...';

        // Extract token from path: /auth/password/reset/{token}
        const pathParts = window.location.pathname.split('/');
        const token = pathParts[pathParts.length - 1] || '';

        try {
          const csrf = getCsrfToken();
          const resp = await fetch('/auth/password/reset', {
            method: 'POST',
            credentials: 'same-origin',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'X-CSRF-TOKEN': csrf,
              'X-Requested-With': 'XMLHttpRequest'
            },
            body: JSON.stringify({
              email: email,
              password: password,
              password_confirmation: confirmPassword,
              token: token
            })
          });

          const data = await resp.json();

          if (resp.ok) {
            showToast('success', 'Password Reset!', 'Your password has been reset. Redirecting to login...');
            setTimeout(function () {
              window.location.href = '/auth/login';
            }, 1200);
          } else {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Reset Password';
            const detail = (data.errors && data.errors[0] && data.errors[0].detail) || data.status || 'Failed to reset password.';
            showToast('error', 'Reset Failed', detail);
            if (msgBox) {
              msgBox.className = 'login-error';
              msgBox.textContent = detail;
              msgBox.style.display = 'block';
            }
          }
        } catch (err) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Reset Password';
          const netMsg = 'Network error updating password.';
          showToast('error', 'Error', netMsg);
          if (msgBox) {
            msgBox.className = 'login-error';
            msgBox.textContent = netMsg;
            msgBox.style.display = 'block';
          }
        }
      });
    }
  }

  // ----------------------------------------------------------------------------
  // GSAP PARALLAX & CINEMATIC INTRO ANIMATION
  // ----------------------------------------------------------------------------
  let parallaxInitialized = false;
  function setupParallax() {
    if (typeof gsap === 'undefined') {
      setTimeout(setupParallax, 50);
      return;
    }

    gsap.set(".desert-wrapper", { backgroundColor: document.body.classList.contains('apparatus-hacking-mode') ? "#F7ABAE" : "#090d0b" });
    gsap.set(".parallax-container", { scale: 1, opacity: 1, visibility: "visible" });

    const slot = document.getElementById('apparatus-card-slot');
    if (slot) {
      const shouldShow = isAuthPage() || isUnauthorizedAdminAttempt();
      slot.style.display = shouldShow ? (document.body.classList.contains('apparatus-hacking-mode') ? 'block' : 'flex') : 'none';
      if (shouldShow) {
        slot.style.opacity = '1';
        slot.style.visibility = 'visible';
      }
    }

    if (parallaxInitialized) return;
    parallaxInitialized = true;

    if (!document.body.classList.contains('apparatus-auth') || document.body.classList.contains('apparatus-hacking-mode')) {
      gsap.fromTo(".login-card",
        { autoAlpha: 0, y: 35, scale: 0.96 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.75, ease: "power3.out", delay: 0.05, clearProps: 'transform,scale' }
      );
    }

    // Continuous floating wave motion on layers
    const layers = [1, 2, 3, 4, 5, 6, 7];
    layers.forEach(function (layerNum) {
      gsap.to('.layer-' + layerNum, {
        y: -10 - layerNum * 5,
        duration: 3 + layerNum * 0.5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1
      });
    });

    gsap.to('.layer-text', {
      y: -20,
      duration: 4,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1
    });

    // Mouse parallax tracking (Throttled with requestAnimationFrame for 60/120fps performance)
    let mouseRafId = null;
    window.addEventListener('mousemove', function (e) {
      if (document.body.classList.contains('apparatus-no-parallax') || document.body.classList.contains('apparatus-reduce-motion')) return;
      if (mouseRafId) return;
      const clientX = e.clientX;
      mouseRafId = requestAnimationFrame(function () {
        mouseRafId = null;
        const x = (clientX / window.innerWidth - 0.5) * 2;
        layers.forEach(function (layerNum) {
          const depth = layerNum * 8;
          gsap.to('.layer-' + layerNum, {
            x: -x * depth,
            duration: 0.8,
            ease: 'power2.out',
            overwrite: 'auto'
          });
        });

        gsap.to('.layer-text', {
          x: -x * 24,
          duration: 0.8,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      });
    }, { passive: true });
  }

  // Global tactile feedback click interceptor
  document.addEventListener('click', function (e) {
    if (e.target.closest('button, a, input[type="checkbox"], input[type="radio"], .apparatus-blur-opt-btn, .apparatus-wp-preset-card')) {
      playClickSound();
    }
  }, true);

  // Initialize and Handle Navigation
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApparatus);
  } else {
    initApparatus();
  }


  // Global click interception: block non-admins attempting to access /admin
  document.addEventListener('click', function (e) {
    const a = e.target.closest('a[href*="/admin"], a[data-path="/admin"]');
    if (!a) return;
    const user = window.PterodactylUser;
    const isRootAdmin = !!(user && user.root_admin);
    if (!isRootAdmin) {
      e.preventDefault();
      e.stopPropagation();
      window.history.pushState({}, '', '/admin');
      initApparatus();
    }
  }, true);

  // Global tactile feedback: Glass Ripple on click/tap for interactive controls

  document.addEventListener('pointerdown', function (e) {

    const target = e.target.closest('.apparatus-btn, .apparatus-tab-btn, .apparatus-upgrade-pill, .apparatus-copy-ref-btn, .apparatus-metric-tile, .apparatus-nav-link, .apparatus-link, .apparatus-server-card');

    if (!target) return;

    const rect = target.getBoundingClientRect();

    const ripple = document.createElement('span');

    ripple.className = 'apparatus-click-ripple';

    const size = Math.max(rect.width, rect.height) * 1.6;

    ripple.style.width = size + 'px';

    ripple.style.height = size + 'px';

    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';

    ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';

    target.appendChild(ripple);

    setTimeout(function () {

      try { ripple.remove(); } catch (err) { }

    }, 600);

  });



  // Dynamic cleanup and route sync observer for Pterodactyl SPA updates (Smart 120ms Throttled)
  let lastObservedPath = window.location.pathname;
  let observerTimer = null;
  const apparatusObserver = new MutationObserver(function (mutations) {
    // Only process if path changed or substantial non-apparatus nodes added
    const curP = window.location.pathname;
    const pathChanged = curP !== lastObservedPath;

    if (pathChanged) {
      lastObservedPath = curP;
      applyViewMode();
      cleanPterodactylElements();
      return;
    }

    if (observerTimer) return;
    observerTimer = setTimeout(function () {
      observerTimer = null;
      if (!isAuthPage() && !isUnauthorizedAdminAttempt()) {
        cleanPterodactylElements();
      }
    }, 120);
  });
  apparatusObserver.observe(document.body || document.documentElement, { childList: true, subtree: true });

  window.addEventListener('popstate', function () {
    if (isAuthPage()) {
      const path = window.location.pathname;
      if (path.startsWith('/auth/password/reset')) {
        transitionAuthCard(renderResetMode);
      } else if (path.startsWith('/auth/password')) {
        transitionAuthCard(renderForgotMode);
      } else if (path.startsWith('/auth/register') || path === '/register') {
        transitionAuthCard(renderRegisterMode);
      } else {
        transitionAuthCard(renderLoginMode);
      }
      return;
    }
    initApparatus();
    applyViewMode();
  });
  window.addEventListener('hashchange', applyViewMode);

  const origPushState = history.pushState;
  if (origPushState) {
    history.pushState = function () {
      origPushState.apply(this, arguments);
      if (!isAuthPage()) {
        setTimeout(function () {
          applyViewMode();
        }, 15);
      }
    };
  }

  const origReplaceState = history.replaceState;
  if (origReplaceState) {
    history.replaceState = function () {
      origReplaceState.apply(this, arguments);
      setTimeout(function () {
        applyViewMode();
      }, 20);
    };
  }
})();


  // ==============================================================================
  // 12. CLOUD VPS PROXMOX CLIENT FLEET MANAGEMENT & SSH/CONSOLE
  // ==============================================================================
  let clientVpsLoadedOnce = false;

  function loadClientVpsFleet(forceRefresh) {
    const pane = document.getElementById('apparatus-pane-vps');
    if (!pane) return;

    if (!forceRefresh && clientVpsLoadedOnce && pane.querySelector('.apparatus-vps-grid')) {
      return;
    }

    pane.innerHTML = `
      <div class="apparatus-vps-loading-state" style="padding: 3rem 1.5rem; text-align: center;">
        <div style="display: inline-flex; align-items: center; justify-content: center; width: 56px; height: 56px; border-radius: 14px; background: rgba(236,72,153,0.12); color: #ec4899; font-size: 1.8rem; margin-bottom: 1rem;">
          <i class="ri-server-line ri-spin"></i>
        </div>
        <h4 style="color: #fff; font-size: 1.15rem; font-weight: 700; margin-bottom: 0.35rem;">Connecting to Cloud VPS Cluster...</h4>
        <p style="color: #94a3b8; font-size: 0.88rem;">Fetching your virtual machines and network configurations</p>
      </div>
    `;

    const user = window.PterodactylUser || {};
    const email = user.email || '';

    fetch('/auth/vps/list' + (email ? ('?email=' + encodeURIComponent(email)) : ''))
      .then(function (r) { return r.json(); })
      .then(function (res) {
        clientVpsLoadedOnce = true;
        let servers = [];
        if (res.success && Array.isArray(res.servers)) {
          servers = res.servers;
        } else if (res.servers && Array.isArray(res.servers)) {
          servers = res.servers;
        }

        if (servers.length > 0) {
          try { localStorage.setItem('apparatus_client_vps_cache', JSON.stringify(servers)); } catch (e) {}
        } else {
          try {
            const cached = localStorage.getItem('apparatus_client_vps_cache');
            if (cached) servers = JSON.parse(cached);
          } catch (e) {}
        }

        renderClientVpsFleet(pane, servers, email);
      })
      .catch(function (err) {
        console.warn('[Apparatus VPS] Query error:', err);
        clientVpsLoadedOnce = true;
        let servers = [];
        try {
          const cached = localStorage.getItem('apparatus_client_vps_cache');
          if (cached) servers = JSON.parse(cached);
        } catch (e) {}
        renderClientVpsFleet(pane, servers, email);
      });
  }

  function renderClientVpsFleet(container, servers, userEmail) {
    if (!servers || servers.length === 0) {
      container.innerHTML = `
        <div class="apparatus-vps-empty">
          <div class="apparatus-vps-empty-icon">
            <i class="ri-server-line"></i>
          </div>
          <h4 class="apparatus-vps-empty-title">No Cloud VPS Found</h4>
          <p class="apparatus-vps-empty-desc">
            You don't have any active Cloud VPS instances associated with your account (${userEmail || 'registered email'}).
            When provisioned by an administrator or ordered via our store, your instances will appear here automatically.
          </p>
          <div class="apparatus-vps-empty-actions">
            <a href="https://arixbyte.com" target="_blank" rel="noopener noreferrer" class="apparatus-btn apparatus-btn-primary">
              <i class="ri-add-line"></i> Deploy Cloud VPS
            </a>
            <button type="button" class="apparatus-btn apparatus-btn-glass" id="apparatus-btn-refresh-client-vps">
              <i class="ri-refresh-line"></i> Check Again
            </button>
          </div>
        </div>
      `;
      const refBtn = container.querySelector('#apparatus-btn-refresh-client-vps');
      if (refBtn) {
        refBtn.addEventListener('click', function () {
          loadClientVpsFleet(true);
        });
      }
      return;
    }

    container.innerHTML = `
      <div class="apparatus-vps-fleet-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; flex-wrap: wrap; gap: 0.75rem;">
        <div style="display: flex; align-items: center; gap: 0.65rem;">
          <span style="font-size: 1.05rem; font-weight: 700; color: #fff;">Your Virtual Machines</span>
          <span class="apparatus-badge apparatus-badge-pink" style="font-size: 0.78rem; padding: 0.2rem 0.6rem; border-radius: 20px;">${servers.length} VPS</span>
        </div>
        <div style="display: flex; align-items: center; gap: 0.5rem;">
          <div class="apparatus-search-wrap" style="position: relative;">
            <input type="text" id="apparatus-vps-search-input" placeholder="Search VPS name, VMID, IP..." class="apparatus-input" style="height: 36px; font-size: 0.85rem; padding-left: 2rem; width: 220px; border-radius: 8px;" />
            <i class="ri-search-line" style="position: absolute; left: 0.65rem; top: 50%; transform: translateY(-50%); color: #64748b; font-size: 0.95rem;"></i>
          </div>
          <button type="button" class="apparatus-btn apparatus-btn-glass" id="apparatus-btn-refresh-client-vps" style="height: 36px; padding: 0 0.85rem; border-radius: 8px;" title="Refresh Fleet">
            <i class="ri-refresh-line"></i>
          </button>
        </div>
      </div>

      <div class="apparatus-vps-grid" id="apparatus-vps-cards-grid">
        ${renderClientVpsCards(servers)}
      </div>
    `;

    wireClientVpsEvents(container, servers);
  }

  function renderClientVpsCards(servers) {
    return servers.map(function (s) {
      const isOnline = (s.status || '').toLowerCase() === 'running';
      const isSuspended = Boolean(s.is_suspended);
      const statusColor = isSuspended ? '#f59e0b' : (isOnline ? '#34d399' : '#ef4444');
      const statusText = isSuspended ? 'SUSPENDED' : (isOnline ? 'ONLINE' : 'STOPPED');

      const ip = s.ip || 'DHCP Pending';
      const node = s.node || s.pve_node || 'pve';
      const type = (s.type || 'qemu').toUpperCase();
      const cores = s.cores || s.cpus || 2;
      const memMb = s.memory || s.ram || (s.mem_usage ? Math.round(s.mem_usage / (1024*1024)) : 2048);
      const memGb = (memMb >= 1024) ? (memMb / 1024).toFixed(0) + ' GB' : memMb + ' MB';
      const diskGb = s.disk || s.disk_gb || 20;

      // OS detection
      const osLower = ((s.os || s.template || s.name || '') + '').toLowerCase();
      let osIcon = '<i class="ri-ubuntu-fill" style="color: #e95420;"></i>';
      if (osLower.includes('debian')) {
        osIcon = '<i class="ri-terminal-window-line" style="color: #d70a53;"></i>';
      } else if (osLower.includes('centos') || osLower.includes('rocky') || osLower.includes('alma')) {
        osIcon = '<i class="ri-terminal-box-line" style="color: #22c55e;"></i>';
      } else if (osLower.includes('win')) {
        osIcon = '<i class="ri-windows-fill" style="color: #0078d4;"></i>';
      } else if (osLower.includes('arch')) {
        osIcon = '<i class="ri-code-s-slash-line" style="color: #1793d1;"></i>';
      }

      return `
        <div class="apparatus-vps-card" data-vps-id="${s.id}" data-search="${(s.name || '')} ${(s.vmid || '')} ${ip}">
          <div class="apparatus-vps-card-header">
            <div class="apparatus-vps-card-identity">
              <div class="apparatus-vps-os-badge">
                ${osIcon}
              </div>
              <div class="apparatus-vps-title-wrap">
                <h3 class="apparatus-vps-name">${s.name || 'Cloud VPS'}</h3>
                <div class="apparatus-vps-submeta">
                  <span class="apparatus-vps-vmid">VMID #${s.vmid || s.id}</span>
                  <span class="apparatus-vps-sep">&bull;</span>
                  <span class="apparatus-vps-node">${node} (${type})</span>
                </div>
              </div>
            </div>
            <div class="apparatus-vps-status-pill" style="border-color: ${statusColor}; color: ${statusColor};">
              <span class="apparatus-vps-pulse-dot" style="background: ${statusColor}; ${isOnline ? 'box-shadow: 0 0 10px ' + statusColor + ';' : ''}"></span>
              ${statusText}
            </div>
          </div>

          <div class="apparatus-vps-card-body">
            <!-- IP Box -->
            <div class="apparatus-vps-ip-row">
              <span class="apparatus-vps-ip-label"><i class="ri-global-line"></i> Primary IP:</span>
              <div class="apparatus-vps-ip-copy-group">
                <code class="apparatus-vps-ip-code">${ip}</code>
                ${ip !== 'DHCP Pending' ? `
                  <button type="button" class="apparatus-btn-icon-xs apparatus-copy-vps-ip" data-ip="${ip}" title="Copy IP">
                    <i class="ri-file-copy-line"></i>
                  </button>
                ` : ''}
              </div>
            </div>

            <!-- Resource Specs -->
            <div class="apparatus-vps-specs-grid">
              <div class="apparatus-vps-spec-item" title="vCPU Cores">
                <i class="ri-cpu-line" style="color: #ec4899;"></i>
                <span>${cores} vCPU</span>
              </div>
              <div class="apparatus-vps-spec-item" title="RAM Allocation">
                <i class="ri-ram-line" style="color: #8b5cf6;"></i>
                <span>${memGb} RAM</span>
              </div>
              <div class="apparatus-vps-spec-item" title="Storage Allocation">
                <i class="ri-hard-drive-2-line" style="color: #34d399;"></i>
                <span>${diskGb} GB NVMe</span>
              </div>
            </div>
          </div>

          <!-- Card Actions Footer -->
          <div class="apparatus-vps-card-footer">
            <div class="apparatus-vps-power-btns">
              ${isOnline ? `
                <button type="button" class="apparatus-vps-btn-power" data-vps-id="${s.id}" data-action="restart" title="Reboot Virtual Machine" style="color: #38bdf8; background: rgba(56,189,248,0.12); border-color: rgba(56,189,248,0.25);">
                  <i class="ri-restart-line"></i> Restart
                </button>
                <button type="button" class="apparatus-vps-btn-power" data-vps-id="${s.id}" data-action="stop" title="Graceful Shutdown" style="color: #f59e0b; background: rgba(245,158,11,0.12); border-color: rgba(245,158,11,0.25);">
                  <i class="ri-shut-down-line"></i> Stop
                </button>
              ` : `
                <button type="button" class="apparatus-vps-btn-power" data-vps-id="${s.id}" data-action="start" title="Start Virtual Machine" style="color: #34d399; background: rgba(52,211,153,0.12); border-color: rgba(52,211,153,0.25);">
                  <i class="ri-play-line"></i> Start
                </button>
              `}
            </div>

            <div class="apparatus-vps-tool-btns">
              <button type="button" class="apparatus-btn apparatus-btn-glass apparatus-vps-btn-ssh" data-vps-id="${s.id}" title="SSH Credentials &amp; Quick Connect">
                <i class="ri-key-2-line" style="color: #34d399;"></i> SSH
              </button>
              <button type="button" class="apparatus-btn apparatus-btn-glass apparatus-vps-btn-console" data-vps-id="${s.id}" title="Web Console Terminal">
                <i class="ri-terminal-line" style="color: #a855f7;"></i> Console
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function wireClientVpsEvents(container, servers) {
    // 1. Refresh fleet
    const refBtn = container.querySelector('#apparatus-btn-refresh-client-vps');
    if (refBtn) {
      refBtn.addEventListener('click', function () {
        refBtn.innerHTML = '<i class="ri-loader-4-line ri-spin"></i>';
        loadClientVpsFleet(true);
      });
    }

    // 2. Search filter
    const searchInput = container.querySelector('#apparatus-vps-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        const q = this.value.trim().toLowerCase();
        container.querySelectorAll('.apparatus-vps-card[data-search]').forEach(function (card) {
          const hay = card.getAttribute('data-search').toLowerCase();
          card.style.display = hay.includes(q) ? '' : 'none';
        });
      });
    }

    // 3. Copy IP
    container.querySelectorAll('.apparatus-copy-vps-ip').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const ip = this.getAttribute('data-ip');
        if (navigator.clipboard) navigator.clipboard.writeText(ip);
        showToast('info', 'IP Copied', 'IP address ' + ip + ' copied to clipboard.');
      });
    });

    // 4. Power actions
    container.querySelectorAll('.apparatus-vps-btn-power').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = this.getAttribute('data-vps-id');
        const action = this.getAttribute('data-action');
        const origHtml = this.innerHTML;
        this.disabled = true;
        this.innerHTML = '<i class="ri-loader-4-line ri-spin"></i>';

        fetch('/auth/vps/' + id + '/power', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': getCsrfToken()
          },
          body: JSON.stringify({ action: action })
        }).then(function (r) { return r.json(); }).then(function (res) {
          if (res.success || res.ok) {
            showToast('success', 'Power Signal Dispatched', 'Server received ' + action.toUpperCase() + ' instruction.');
            setTimeout(function () { loadClientVpsFleet(true); }, 2500);
          } else {
            showToast('error', 'Power Command Failed', res.error || 'Failed to dispatch power instruction.');
            btn.disabled = false;
            btn.innerHTML = origHtml;
          }
        }).catch(function (err) {
          showToast('error', 'Network Error', 'Could not dispatch power command.');
          btn.disabled = false;
          btn.innerHTML = origHtml;
        });
      });
    });

    // 5. SSH Modal
    container.querySelectorAll('.apparatus-vps-btn-ssh').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = this.getAttribute('data-vps-id');
        const s = servers.find(function (x) { return String(x.id) === String(id); }) || { id: id };
        openClientVpsSshModal(s);
      });
    });

    // 6. Web Console Modal
    container.querySelectorAll('.apparatus-vps-btn-console').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = this.getAttribute('data-vps-id');
        const s = servers.find(function (x) { return String(x.id) === String(id); }) || { id: id };
        openClientVpsConsoleModal(s);
      });
    });
  }

  function openClientVpsSshModal(server) {
    const existing = document.getElementById('apparatus-client-ssh-modal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'apparatus-client-ssh-modal';
    modal.className = 'apparatus-modal-overlay';
    modal.style.cssText = 'position: fixed; inset: 0; background: rgba(0,0,0,0.85); z-index: 10000; display: flex; align-items: center; justify-content: center; padding: 1.5rem;';

    const ip = server.ip || '127.0.0.1';
    const port = server.ssh_port || 22;
    const user = server.ssh_user || 'root';
    const name = server.name || 'Cloud VPS';
    const vmid = server.vmid || server.id;

    modal.innerHTML = `
      <div style="background: #0f0b18; border: 1px solid rgba(255,255,255,0.15); border-radius: 14px; width: 100%; max-width: 580px; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.8);">
        <div style="padding: 1.25rem 1.5rem; background: rgba(255,255,255,0.04); border-bottom: 1px solid rgba(255,255,255,0.08); display: flex; justify-content: space-between; align-items: center;">
          <div style="display: flex; align-items: center; gap: 0.75rem;">
            <div style="width: 36px; height: 36px; border-radius: 8px; background: rgba(52, 211, 153, 0.15); color: #34d399; display: flex; align-items: center; justify-content: center; font-size: 1.25rem;">
              <i class="ri-key-2-line"></i>
            </div>
            <div>
              <h4 style="margin: 0; color: #fff; font-weight: 700; font-size: 1.05rem;">SSH Access &bull; ${name}</h4>
              <span style="color: #64748b; font-size: 0.8rem;">VMID #${vmid} &bull; Proxmox KVM Node</span>
            </div>
          </div>
          <button type="button" id="btn-close-client-vps-ssh" style="background: transparent; border: none; color: #94a3b8; font-size: 1.3rem; cursor: pointer;">
            <i class="ri-close-line"></i>
          </button>
        </div>
        <div style="padding: 1.5rem;">
          <div style="margin-bottom: 1.25rem;">
            <label style="color: #94a3b8; font-size: 0.85rem; font-weight: 600; text-transform: uppercase; margin-bottom: 0.4rem; display: block;">Terminal Quick Connect</label>
            <div style="display: flex; gap: 0.5rem;">
              <input type="text" id="client-ssh-cmd-input" readonly value="ssh ${user}@${ip}${port != 22 ? ' -p ' + port : ''}" style="flex: 1; background: rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.12); border-radius: 8px; color: #38bdf8; font-family: monospace; font-size: 0.92rem; padding: 0.6rem 0.85rem;" />
              <button type="button" id="btn-copy-client-ssh-cmd" class="apparatus-btn apparatus-btn-primary" style="padding: 0 1.25rem; display: flex; align-items: center; gap: 0.4rem;">
                <i class="ri-file-copy-line"></i> Copy
              </button>
            </div>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.25rem;">
            <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); border-radius: 8px; padding: 0.85rem 1rem;">
              <span style="color: #64748b; font-size: 0.78rem; display: block; text-transform: uppercase;">Host / IP</span>
              <strong style="color: #fff; font-size: 0.95rem; font-family: monospace;">${ip}</strong>
            </div>
            <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); border-radius: 8px; padding: 0.85rem 1rem;">
              <span style="color: #64748b; font-size: 0.78rem; display: block; text-transform: uppercase;">Port</span>
              <strong style="color: #fff; font-size: 0.95rem; font-family: monospace;">${port}</strong>
            </div>
            <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); border-radius: 8px; padding: 0.85rem 1rem;">
              <span style="color: #64748b; font-size: 0.78rem; display: block; text-transform: uppercase;">Default User</span>
              <strong style="color: #fff; font-size: 0.95rem; font-family: monospace;">${user}</strong>
            </div>
            <div style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); border-radius: 8px; padding: 0.85rem 1rem;">
              <span style="color: #64748b; font-size: 0.78rem; display: block; text-transform: uppercase;">Authentication</span>
              <strong style="color: #34d399; font-size: 0.95rem;">SSH Key / Password</strong>
            </div>
          </div>

          <div style="background: rgba(56, 189, 248, 0.08); border: 1px solid rgba(56, 189, 248, 0.2); border-radius: 8px; padding: 0.75rem 1rem; color: #94a3b8; font-size: 0.82rem; line-height: 1.45; margin-bottom: 1.25rem;">
            <i class="ri-information-line" style="color: #38bdf8;"></i> Authenticate with your root password or configure your public SSH key in Pterodactyl for passwordless access.
          </div>

          <div style="text-align: right;">
            <a href="/account/ssh" class="apparatus-btn apparatus-btn-glass" style="font-size: 0.88rem; padding: 0.5rem 1rem;">
              <i class="ri-key-line"></i> Manage SSH Keys
            </a>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    modal.querySelector('#btn-close-client-vps-ssh').addEventListener('click', function () {
      modal.remove();
    });

    modal.querySelector('#btn-copy-client-ssh-cmd').addEventListener('click', function () {
      const input = modal.querySelector('#client-ssh-cmd-input');
      if (input && navigator.clipboard) {
        navigator.clipboard.writeText(input.value);
        showToast('info', 'Command Copied', 'SSH command copied to clipboard.');
      }
    });
  }

  function openClientVpsConsoleModal(server) {
    const existing = document.getElementById('apparatus-client-console-modal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'apparatus-client-console-modal';
    modal.className = 'apparatus-modal-overlay';
    modal.style.cssText = 'position: fixed; inset: 0; background: rgba(0,0,0,0.85); z-index: 10000; display: flex; align-items: center; justify-content: center; padding: 1.5rem;';

    const name = server.name || 'Cloud VPS';
    const vmid = server.vmid || server.id;

    modal.innerHTML = `
      <div style="background: #0f0b18; border: 1px solid rgba(255,255,255,0.15); border-radius: 12px; width: 100%; max-width: 950px; height: 600px; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.8);">
        <div style="padding: 1rem 1.25rem; background: rgba(255,255,255,0.04); border-bottom: 1px solid rgba(255,255,255,0.08); display: flex; justify-content: space-between; align-items: center;">
          <div style="display: flex; align-items: center; gap: 0.75rem;">
            <i class="ri-terminal-box-line" style="color: #ec4899; font-size: 1.3rem;"></i>
            <span style="color: #fff; font-weight: 700; font-size: 1rem;">Web Console &bull; ${name} (#${vmid})</span>
          </div>
          <button type="button" id="btn-close-client-console" style="background: transparent; border: none; color: #94a3b8; font-size: 1.3rem; cursor: pointer;">
            <i class="ri-close-line"></i>
          </button>
        </div>
        <div id="client-vps-console-body" style="flex: 1; background: #000; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #34d399; font-family: monospace;">
          <i class="ri-loader-4-line ri-spin" style="font-size: 2rem;"></i>
          <p style="margin-top: 1rem; color: #94a3b8;">Connecting to Proxmox termproxy session...</p>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    modal.querySelector('#btn-close-client-console').addEventListener('click', function () {
      modal.remove();
    });

    fetch('/auth/vps/' + server.id + '/termproxy', {
      method: 'POST',
      headers: { 'X-CSRF-TOKEN': getCsrfToken() }
    }).then(function (r) { return r.json(); }).then(function (res) {
      const body = modal.querySelector('#client-vps-console-body');
      if (res.success && res.data && res.data.sessionId) {
        const alpmUrl = (res.alpm_url || 'http://127.0.0.1:3000').replace(/\/+$/, '');
        const consoleUrl = alpmUrl + '/novnc?sessionId=' + encodeURIComponent(res.data.sessionId) + '&vmid=' + encodeURIComponent(vmid);

        body.innerHTML = `
          <div style="width: 100%; height: 100%; display: flex; flex-direction: column;">
            <div style="padding: 0.4rem 1rem; background: rgba(255,255,255,0.03); border-bottom: 1px solid rgba(255,255,255,0.06); display: flex; justify-content: space-between; align-items: center;">
              <span style="color: #34d399; font-size: 0.82rem;"><i class="ri-checkbox-circle-fill"></i> Live Session Connected</span>
              <a href="${consoleUrl}" target="_blank" rel="noopener noreferrer" class="apparatus-btn apparatus-btn-glass" style="font-size: 0.78rem; padding: 0.2rem 0.6rem;">
                <i class="ri-external-link-line"></i> Open in New Window
              </a>
            </div>
            <iframe src="${consoleUrl}" style="width: 100%; flex: 1; border: none; background: #000;"></iframe>
          </div>
        `;
      } else {
        body.innerHTML = `
          <div style="text-align: center; padding: 2rem; color: #94a3b8;">
            <i class="ri-error-warning-line" style="font-size: 2.5rem; color: #f59e0b; display: block; margin-bottom: 0.75rem;"></i>
            <h4 style="color: #fff; margin-bottom: 0.5rem;">Console Session Unavailable</h4>
            <p style="font-size: 0.88rem; max-width: 450px; margin: 0 auto 1.5rem auto;">${res.error || 'The VM is either offline or the virtualization gateway was unable to establish a ticket with the Proxmox node.'}</p>
            <div style="display: flex; gap: 0.5rem; justify-content: center;">
              <button type="button" class="apparatus-btn apparatus-btn-glass" onclick="document.getElementById('apparatus-client-console-modal').remove(); openClientVpsSshModal(${JSON.stringify(server).replace(/"/g, '&quot;')});">
                <i class="ri-key-2-line"></i> Use SSH Instead
              </button>
            </div>
          </div>
        `;
      }
    }).catch(function (err) {
      const body = modal.querySelector('#client-vps-console-body');
      if (body) {
        body.innerHTML = `
          <div style="text-align: center; padding: 2rem; color: #94a3b8;">
            <i class="ri-wifi-off-line" style="font-size: 2.5rem; color: #ef4444; display: block; margin-bottom: 0.75rem;"></i>
            <h4 style="color: #fff; margin-bottom: 0.5rem;">Gateway Unreachable</h4>
            <p style="font-size: 0.88rem;">Unable to contact the VPS management proxy server.</p>
          </div>
        `;
      }
    });
  }
