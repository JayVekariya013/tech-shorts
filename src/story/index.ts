// The story kit: import everything an episode in a story look needs from "../story". See STORY-LOOKS.txt.
export * from "../lib/types";
export * from "../lib/anim";
export { defineEpisode } from "../lib/define";
export { useScene } from "../lib/scene";
export { Burst, Move, Shake, Float, FadeIn, Sfx } from "../lib/kit";
export { Character, type CharacterProps, type Kind, type Pose, type Mood, type Weapon } from "./characters";
export { Animal, type AnimalKind } from "./animals";
export { Prop, Chariot, Fly, Label, type PropKind } from "./props";
export { Setting, GROUND, type SettingKind, type TimeOfDay } from "./settings";
export { type LookId, type ClothName, type SkinName } from "./looks";
// for a shape the kit does not have: draw it yourself, painted in the current look
export { Sprite, type Place } from "./sprite";
export { Paint, useLook, type Part, type Role } from "./looks";
export { circle } from "./geometry";
