import { ComponentPropsWithRef, ComponentRef, useRef } from "react";
import { useCss } from "kremling";
import HexGrid from "../tsx-hex-2D/hex-grid";
import Hex from "../tsx-hex-2D/hex";
import { HexSpiral, HexSize } from "../tsx-hex-2D/math-hex";

// ##################################################################### //
// #region Immutable Config
// ##################################################################### //

const hexShelfCss = `
& .hex-shelf {
    display: flex;
    flex-direction: row;
}
`;

// ##################################################################### //
// #endregion
// ##################################################################### //
// ##################################################################### //
// #region React Component
// ##################################################################### //

export type TestHexGridProps = ComponentPropsWithRef<"div"> & {
    hexGridSprite: string;
    hexTokenSprite: string;
};

export default function TestHexGrid(props: TestHexGridProps) {
    const { hexGridSprite, hexTokenSprite } = props;
    const hexShelfStyle = useCss(hexShelfCss);
    const hexGridRef = useRef<ComponentRef<typeof HexGrid>>(null);

    const hexSize = new HexSize(36);
    const hexPattern = new HexSpiral({ radiusHexes: 1, hexSize: hexSize });
    const snapSetting = { hexGridRef: hexGridRef, hexPattern: hexPattern };

    return (
        <div>
            <HexGrid ref={hexGridRef} hexPattern={hexPattern} hexSprite={hexGridSprite} />
            <div className="hex-shelf" {...hexShelfStyle}>
                <Hex hexSprite={hexTokenSprite} hexSize={hexSize} snapSettings={[snapSetting]} />
                <Hex hexSprite={hexTokenSprite} hexSize={hexSize} snapSettings={[snapSetting]} />
            </div>
        </div>
    );
}
