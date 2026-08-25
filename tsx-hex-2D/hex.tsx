"use strict";
import { ComponentRef, RefObject } from "react";
import { HexPattern, HexPxPos, HexSize } from "./math-hex.ts";
import HexGrid from "./hex-grid.tsx";
import Drag from "../tsx-drag-2D/drag.tsx";
import type MoveNode from "../tsx-drag-2D/move-node.ts";

type HexGridRef = RefObject<ComponentRef<typeof HexGrid> | null>;
type SnapSetting = { hexGridRef: HexGridRef; hexPattern: HexPattern };

export interface HexProps {
    hexSprite: string;
    hexSize: HexSize;
    snapSettings?: SnapSetting[];
}

/**
 * A drag-and-drop svg sprite.
 * Snaps to designated HexGrids.
 */
export default function Hex(props: HexProps) {
    const { hexSprite, hexSize, snapSettings } = props;

    const snap = (moveNode: MoveNode<HTMLDivElement>) => {
        for (const snapSetting of snapSettings || []) {
            const { hexGridRef, hexPattern } = snapSetting;

            const gridDomRect = hexGridRef.current!.getBoundingClientRect();
            const gridDomCenterX = gridDomRect.left + gridDomRect.width / 2;
            const gridDomCenterY = gridDomRect.top + gridDomRect.height / 2;
            const gridPageCenterX = gridDomCenterX + window.scrollX;
            const gridPageCenterY = gridDomCenterY + window.scrollY;
            const gridPageCenterPos = new HexPxPos(gridPageCenterX, gridPageCenterY);

            const hexDomPos = new HexPxPos(moveNode.x!, moveNode.y!);
            const hexSvgPos = hexDomPos.minus(gridPageCenterPos);
            const hexCubePos = hexSvgPos.toCube(hexSize);
            if (!hexPattern.hitTest(hexCubePos)) continue;

            const newHexSvgPos = hexCubePos.rounded().toPx(hexSize);
            const newHexDomPos = newHexSvgPos.plus(gridPageCenterPos);
            moveNode.move(newHexDomPos.x, newHexDomPos.y);
            return;
        }
    };

    return (
        <Drag dropEvtFn={snap}>
            <svg width={hexSize.width} height={hexSize.height}>
                <image href={hexSprite} width={hexSize.width} height={hexSize.height} />
            </svg>
        </Drag>
    );
}
