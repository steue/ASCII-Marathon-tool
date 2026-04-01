# ASCII Marathon

A fullscreen React + Three.js viewer that draws 3D models as live ASCII art. The interface is three layers over the canvas: a slim **left rail** for quick model switching, a **right control panel** for the ASCII look and export, and a **bottom bar** for lighting, exposure, and lens.

## Viewport controls (mouse / trackpad)

The scene uses **OrbitControls** (same behavior as typical Three.js viewers):

- **Drag with the primary button** to orbit around the model.
- **Scroll or pinch** to zoom in and out.
- **Drag with the right button** (or secondary gesture where supported) to pan.

**Auto-rotation** is on by default. Use **Pause rot / Play rot** and the **Auto-rot** speed slider on the bottom bar to change or stop the slow spin. When you switch models or reset, the camera is refit to frame the mesh.

## Left rail (model selection)

Along the left edge, monospace labels let you:

- Open **Your Model** to load a local **`.glb` or `.gltf`** file (runtime only; nothing is saved to the project folder).
- Switch between built-in presets (**Assassin**, **Destroyer**, **Recon**, **Thief**, **Triage**, **Vandal**). The active choice reads at full opacity; others are slightly faded.

There is a second upload entry in the right panel as well (see below); both pickers load the same way.

## Right panel (ASCII look & output)

The panel is fixed on the right, uses **DM Mono**, and sits above the canvas. Its border, text, and tints are derived from your **text** and **background** colors so controls stay readable as you recolor the ASCII.

| Control | What it does |
|--------|----------------|
| **Upload custom Model** | Choose `.glb` / `.gltf`; shows a short “Loaded: …” filename when something is active. |
| **Presets** | One-tap character ramps (**Short**, **Minimal**, **Extended**, **Hybrid**, **Experiment**) and tuned resolutions for each style. |
| **Resolution** | Coarser ↔ finer ASCII grid (slider + numeric readout). |
| **Text color** / **Background color** | Native color pickers; hex values shown beside them. |
| **Invert colors** | Flips foreground and background in the ASCII pass. |
| **Copy ASCII** | Copies the current frame’s character grid as plain text (common left indent is trimmed for cleaner pasting). Shows **Copied!** briefly on success. |
| **Reset** | Restores default ASCII palette, resolution, character set, lighting, exposure, contrast, light angles, auto-rotate, focal length, clears a custom upload, and returns to the first preset model. |

If the browser blocks the clipboard, a **modal** opens with the same text in a read-only box so you can select and copy manually; click outside or **Close** to dismiss.

## Bottom bar (render & light)

Centered along the bottom, a compact strip (wraps on narrow screens) controls how the 3D scene is lit and exposed before it is converted to characters:

- **Exposure** — renderer tone-mapping exposure (overall brightness of the rendered image).
- **Light inten** — scales the strengths of the ambient and key lights together.
- **Contrast** — pushes shading toward punchier directional light vs softer fill (ambient vs key balance).
- **Light dir** — three small sliders for the key light: **X** (tilt), **Y** (orbit around), **Z** (roll).
- **Auto-rot** — speed slider plus **Pause rot** / **Play rot**.
- **Focal len** — focal length in millimeters (24 mm sensor height assumption), i.e. field of view / how “zoomed” the camera feels.

The bar’s border color follows the same contrast logic as the right panel so it stays visible against varied ASCII backgrounds.