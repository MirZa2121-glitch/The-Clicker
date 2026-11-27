'use client';

import { useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Box3, Vector3, type Group } from "three";
import { gameModels, type ModelId } from "../modules/gameStore";

export function Model3D({ modelId }: { modelId: ModelId }) {
    const model = gameModels.find((item) => item.id === modelId) ?? gameModels[0];
    const { scene } = useGLTF(model.path);
    const normalizedScene = useMemo(() => {
        const sceneCopy = scene.clone(true);
        const bounds = new Box3().setFromObject(sceneCopy);
        const center = bounds.getCenter(new Vector3());
        const size = bounds.getSize(new Vector3());
        const largestDimension = Math.max(size.x, size.y, size.z);
        const scale = largestDimension > 0 ? 8 / largestDimension : 1;

        return {
            scene: sceneCopy,
            position: center.multiplyScalar(-scale),
            scale,
        };
    }, [scene]);
    const modelRef = useRef<Group>(null);

    useFrame(({ clock }, delta) => {
        if (!modelRef.current) return;
        modelRef.current.rotation.y += delta * 0.5;
        modelRef.current.rotation.x = Math.sin(clock.elapsedTime * 0.6) * 0.08;
        modelRef.current.position.y = Math.sin(clock.elapsedTime * 1.5) * 0.12;
    });

    return (
        <group ref={modelRef}>
            <group position={normalizedScene.position} scale={normalizedScene.scale}>
                <primitive object={normalizedScene.scene} />
            </group>
        </group>
    );
}
