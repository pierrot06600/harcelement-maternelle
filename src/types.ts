export type AppView = 'library' | 'cover' | 'story' | 'games';

export type BookId =
  | 'train-rouge'
  | 'chatouilleur-fou'
  | 'chaussures-sami'
  | 'cailloux-lou'
  | 'mains-mila'
  | 'petit-ours-ami'
  | 'herisson-tresor'
  | 'pont-noa-theo'
  | 'secret-petit-lapin'
  | 'baton-taupe'
  | 'tour-gaston-chloe';

export type GameId = 'game1' | 'game2' | 'game3';

export type TrainSceneKey =
  | 'classroom_train'
  | 'leo_grabs'
  | 'mia_approaches'
  | 'leo_pushes'
  | 'mia_cries'
  | 'leo_alone'
  | 'leo_apologizes'
  | 'wagon_click'
  | 'together_finale';

export type TickleSceneKey =
  | 'playground_intro'
  | 'tickle_laugh'
  | 'tickle_more'
  | 'zoe_asks_stop'
  | 'noe_ignores'
  | 'zoe_red_stop'
  | 'noe_stops_looks'
  | 'noe_apologizes'
  | 'zoe_breathes_ball'
  | 'ball_together';

export type SamiSceneKey =
  | 'sami_arrives'
  | 'tom_points_laughs'
  | 'sami_embarrassed'
  | 'teacher_asks'
  | 'sami_explains'
  | 'sun_and_sky'
  | 'tom_dino_socks'
  | 'class_differences';

export type LouSceneKey =
  | 'lou_builds_tower'
  | 'leo_mean_words'
  | 'heavy_pebble'
  | 'lou_sits_sad'
  | 'nina_encourages'
  | 'gentle_feather'
  | 'nina_purple_cube'
  | 'tower_complete';

export type MilaHandsSceneKey =
  | 'dino_corner_intro'
  | 'jules_taps_paf'
  | 'mila_red_hand'
  | 'jules_uneasy_mila_sad'
  | 'teacher_gentle_hand'
  | 'jules_asks_politely'
  | 'mila_smiles_turn'
  | 'gentle_hands_finale';

export type ForestSceneKey =
  | 'forest_rocks'
  | 'lila_alone_tree'
  | 'gaspard_asks'
  | 'lila_not_fast'
  | 'gaspard_hide_seek'
  | 'yellow_bush_found'
  | 'lila_hides_slope'
  | 'friends_under_tree';

export type HedgehogSceneKey =
  | 'treasure_path_intro'
  | 'frog_ploc_surprise'
  | 'open_chest_crac'
  | 'crowns_joy'
  | 'crown_pride'
  | 'frog_hug_calm'
  | 'mud_crown_oops'
  | 'puddle_rinse_clean'
  | 'all_emotions_finale';

export type SlideBridgeSceneKey =
  | 'theo_heavy_crate'
  | 'boum_balls_grass'
  | 'noa_offers_help'
  | 'theo_says_yes'
  | 'noa_gathers_balls'
  | 'both_hold_crate'
  | 'lift_light_feather'
  | 'slide_balls_together';

export type RabbitSecretSceneKey =
  | 'rabbit_puzzle_dog'
  | 'rabbit_trembling_voice'
  | 'rabbit_remembers_teacher'
  | 'rabbit_trots_bench'
  | 'rabbit_asks_help'
  | 'teacher_kneels_smiles'
  | 'teacher_helps_puzzle'
  | 'rabbit_breathes_safe';

export type TalkingStickSceneKey =
  | 'circle_stars_rug'
  | 'everyone_talks_once'
  | 'lucas_lowers_head'
  | 'mole_talking_stick'
  | 'talking_stick_rule'
  | 'lucas_bike_dad'
  | 'anais_strawberry_ice'
  | 'everyone_has_turn';

export type CastleRepairSceneKey =
  | 'castle_blocks_crash'
  | 'gaston_blames_chloe'
  | 'chloe_blames_gaston'
  | 'both_angry_apart'
  | 'gaston_breathes_calm'
  | 'gaston_yellow_brick'
  | 'chloe_accepts_apology'
  | 'strong_castle_together';

export type SceneKey =
  | TrainSceneKey
  | TickleSceneKey
  | SamiSceneKey
  | LouSceneKey
  | MilaHandsSceneKey
  | ForestSceneKey
  | HedgehogSceneKey
  | SlideBridgeSceneKey
  | RabbitSecretSceneKey
  | TalkingStickSceneKey
  | CastleRepairSceneKey;

export interface StoryPageData {
  id: number;
  title: string;
  paragraphs: string[];
  dialogue?: string;
  touchCue: string;
  sceneKey: SceneKey;
  accentColor: string;
}

export interface BookMeta {
  id: BookId;
  title: string;
  subtitle: string;
  theme: string;
  ageRange: string;
  accentColor: string;
  pages: StoryPageData[];
  gamesLabel: string;
}

export interface UpcomingBook {
  id: string;
  title: string;
  theme: string;
  accentColor: string;
  motif: 'teddy' | 'boots';
}
