"use strict";
import type MoveNode from "./move-node.ts";

/**
 * Global singleton to track the global active <Drag> element.
 */
class DragManager {
    // ##################################################################### //
    // #region Mutable Config
    // ##################################################################### //

    /** Offsets dragged element from pointer by a multiple of elem width. */
    offsetX = -0.5;
    /** Offsets dragged element from pointer by a multiple of elem height. */
    offsetY = -0.5;

    // ##################################################################### //
    // #endregion
    // ##################################################################### //
    // ##################################################################### //
    // #region Object Management
    // ##################################################################### //

    #dragged: MoveNode | null = null;
    get dragged() {
        return this.#dragged;
    }

    add(x: MoveNode, e?: PointerEvent) {
        x.enable();
        this.#dragged = x;
        if (e) this.#move(e);
    }

    remove(x: MoveNode) {
        if (this.#dragged != x) return;
        this.#dragged = null;
    }

    clear() {
        this.#dragged = null;
    }

    // ##################################################################### //
    // #endregion
    // ##################################################################### //
    // ##################################################################### //
    // #region Movement Engine
    // ##################################################################### //

    #move(e: PointerEvent) {
        if (!this.#dragged) return;
        if (!this.#dragged.elem) return;
        const rect = this.#dragged.elem.getBoundingClientRect();
        this.#dragged.x = e.pageX + rect.width * this.offsetX;
        this.#dragged.y = e.pageY + rect.height * this.offsetY;
    }

    constructor() {
        addEventListener("pointermove", (e) => this.#move(e));
    }
}

/**
 * Global singleton to track the global active <Drag> element.
 */
const DRAG_MANAGER = new DragManager();
export default DRAG_MANAGER;
