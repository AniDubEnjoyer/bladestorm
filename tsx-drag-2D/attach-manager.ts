"use strict";
import type MoveNode from "./move-node.ts";

/**
 * Global singleton to track all global active <Attach> elements.
 */
class AttachManager {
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

    #attached: MoveNode[] = [];
    get attached() {
        return this.#attached;
    }

    add(x: MoveNode, e?: PointerEvent) {
        x.enable();
        this.#attached.push(x);
        if (e) this.#move(e);
    }

    splice(x: MoveNode) {
        const indexInArray = this.#attached.indexOf(x);
        const notInArray = indexInArray === -1;
        if (notInArray) return;
        this.#attached.splice(indexInArray, 1);
    }

    // ##################################################################### //
    // #endregion
    // ##################################################################### //
    // ##################################################################### //
    // #region Movement Engine
    // ##################################################################### //

    #move(e: PointerEvent) {
        for (const moveVec2 of this.#attached) {
            if (!moveVec2.elem) return;
            const rect = moveVec2.elem.getBoundingClientRect();
            moveVec2.x = e.pageX + rect.width * this.offsetX;
            moveVec2.y = e.pageY + rect.height * this.offsetY;
        }
    }

    constructor() {
        addEventListener("pointermove", (e) => this.#move(e));
    }

    // ##################################################################### //
    // #endregion
    // ##################################################################### //
}

/**
 * Global singleton to track all global active <Attach> elements.
 */
const ATTACH_MANAGER = new AttachManager();
export default ATTACH_MANAGER;
