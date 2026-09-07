import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/react';

// The actual WebGL canvas. Split into its own module so the three.js /
// @react-three / @shadergradient stack (~600 KB) is emitted as an async
// chunk and only fetched once ShaderHeroBackground decides to mount it.
export default function ShaderHeroCanvas() {
  return (
    <ShaderGradientCanvas
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%'
      }}
      pixelDensity={1}
      fov={45}
      pointerEvents="none"
    >
      <ShaderGradient
        animate="on"
        axesHelper="off"
        brightness={0.8}
        cAzimuthAngle={270}
        cDistance={0.5}
        cPolarAngle={180}
        cameraZoom={15}
        color1="#F5F7FA"
        color2="#0C447C"
        color3="#D85A30"
        destination="onCanvas"
        embedMode="off"
        envPreset="city"
        format="gif"
        fov={45}
        frameRate={10}
        gizmoHelper="hide"
        grain="on"
        lightType="env"
        pixelDensity={1}
        positionX={-0.1}
        positionY={0}
        positionZ={0}
        range="disabled"
        rangeEnd={40}
        rangeStart={0}
        reflection={0.4}
        rotationX={0}
        rotationY={130}
        rotationZ={70}
        shader="defaults"
        type="sphere"
        uAmplitude={3.2}
        uDensity={0.8}
        uFrequency={5.5}
        uSpeed={0.3}
        uStrength={0.3}
        uTime={0}
        wireframe={false}
      />
    </ShaderGradientCanvas>
  );
}
