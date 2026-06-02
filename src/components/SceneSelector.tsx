"use client";

import type { Scene } from "@/lib/types";
import { SCENES, SCENE_ICONS } from "@/lib/types";

interface Props {
  selected: Scene | null;
  onChange: (scene: Scene) => void;
}

export default function SceneSelector({ selected, onChange }: Props) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        购买场景
      </label>
      <div className="grid grid-cols-3 gap-2">
        {SCENES.map((scene) => (
          <button
            key={scene}
            type="button"
            onClick={() => onChange(scene)}
            className={`
              flex flex-col items-center gap-1 py-3 px-2 rounded-xl border-2 transition-all
              ${
                selected === scene
                  ? "border-blue-500 bg-blue-50 text-blue-700 shadow-sm"
                  : "border-gray-100 bg-gray-50 text-gray-600 hover:border-gray-200 hover:bg-gray-100"
              }
            `}
          >
            <span className="text-xl">{SCENE_ICONS[scene]}</span>
            <span className="text-xs font-medium">{scene}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
